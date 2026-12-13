// @vitest-environment jsdom
// App integration: Start menu, desktop features, Notepad, Settings and Explorer. Shared mocks and hooks: src/test/app-harness.tsx.
import { StrictMode } from 'react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { GraphCallbacks } from './graph/graph';
vi.mock('./graph/graph', () => import('./test/app-harness').then((m) => m.graphModule));
import { mocks, openComputer, openStart, settingsTab, setupApp } from './test/app-harness';
import { App } from './App';

setupApp();

describe('Start menu commands', () => {
  const startMenu = () => within(screen.getByRole('dialog', { name: 'Start menu' }));
  const runCommand = async (user: ReturnType<typeof userEvent.setup>, text: string) => {
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Run…' }));
    const input = within(screen.getByRole('dialog', { name: 'Run' })).getByRole('combobox');
    await user.clear(input);
    await user.type(input, text);
    await user.keyboard('{Enter}');
  };

  it('Run… opens a brand by its exact name, a place or a year, and reports unknown names', async () => {
    const user = userEvent.setup();
    render(<App />);
    await runCommand(user, 'Dior');
    // Run stays open as an ordinary window, behind the brand it opened.
    const runWindow = screen.getByRole('dialog', { name: 'Run' });
    expect(within(runWindow).getByRole('combobox')).toHaveProperty('value', 'Dior');
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Run' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect(mocks.instances[0]!.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);

    await runCommand(user, 'Paris');
    expect(screen.getByRole('dialog', { name: 'Paris' })).toBeTruthy();

    await runCommand(user, '1990');
    expect(screen.getByText('Up to 1990')).toBeTruthy();

    await runCommand(user, 'zzqx');
    const dialog = screen.getByRole('dialog', { name: 'Run' });
    expect(within(dialog).getByRole('alert').textContent).toContain("Cannot find 'zzqx'");
    await user.click(within(dialog).getByRole('button', { name: 'Browse…' }));
    expect(screen.getByRole('dialog', { name: 'My Computer' })).toBeTruthy();
    // Opening Run again focuses the same window; Cancel closes it.
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Run…' }));
    expect(screen.getAllByRole('dialog', { name: 'Run' })).toHaveLength(1);
    await user.click(within(screen.getByRole('dialog', { name: 'Run' })).getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog', { name: 'Run' })).toBeNull();
  });

  it('the Run window minimizes and restores from the taskbar like other windows', async () => {
    const user = userEvent.setup();
    render(<App />);
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Run…' }));
    const runWindow = screen.getByRole('dialog', { name: 'Run' });
    await user.click(within(runWindow).getByRole('button', { name: 'Minimize Run' }));
    expect(screen.queryByRole('dialog', { name: 'Run' })).toBeNull();
    await user.click(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Run' }));
    expect(screen.getByRole('dialog', { name: 'Run' })).toBeTruthy();
  });

  it('Documents lists recently opened items, newest first, and reopens them', async () => {
    const user = userEvent.setup();
    render(<App />);
    await openStart(user);
    expect(startMenu().getByRole('group', { name: 'Documents' }).textContent).toContain('(Empty)');
    await user.keyboard('{Escape}');
    await runCommand(user, 'Dior');
    await runCommand(user, 'Paris');
    await openStart(user);
    const documents = startMenu().getByRole('group', { name: 'Documents' });
    expect(within(documents).getAllByRole('button').map((b) => b.querySelector('.start-label')?.textContent).filter(Boolean)).toEqual(['Paris', 'Dior']);
    expect(JSON.parse(localStorage.getItem('designer-map:recent')!)).toEqual([{ kind: 'city', id: 'Paris' }, { kind: 'house', id: 'dior' }]);
    await user.click(within(documents).getByRole('button', { name: /Dior/ }));
    expect(screen.queryByRole('dialog', { name: 'Start menu' })).toBeNull();
    expect(mocks.instances[0]!.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Clear Documents' }));
    expect(startMenu().getByRole('group', { name: 'Documents' }).textContent).toContain('(Empty)');
  });

  it('Help opens one Help window with the map legend', async () => {
    const user = userEvent.setup();
    render(<App />);
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Help' }));
    const help = screen.getByRole('dialog', { name: 'Help' });
    expect(within(help).getByText('Connection lines')).toBeTruthy();
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Help' })).toBeTruthy();
  });

  it('keeps windows, Explorer and the map view through a refresh', async () => {
    const user = userEvent.setup();
    render(<StrictMode><App /></StrictMode>);
    await openComputer(user);
    fireEvent.click(screen.getByRole('button', { name: 'Launch Notepad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Minimize Untitled - Notepad' }));
    fireEvent.click(within(document.querySelector<HTMLElement>('#map-window')!).getByRole('button', { name: 'Minimize' }));
    window.dispatchEvent(new Event('pagehide'));
    cleanup();
    mocks.instances.length = 0;
    render(<StrictMode><App /></StrictMode>);
    expect(screen.getByRole('dialog', { name: 'My Computer' })).toBeTruthy();
    expect(screen.queryByRole('dialog', { name: 'Untitled - Notepad' })).toBeNull();
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Untitled - Notepad' })).toBeTruthy();
    expect(document.querySelector('#map-window')!.getAttribute('aria-hidden')).toBe('true');
    expect(mocks.instances.at(-1)!.restoreView).toHaveBeenCalledWith({ zoom: 2, x: 100, y: 50, open: ['Paris'] });
  });

  it('reselects after a refresh without reopening a closed window, but opens a different link', () => {
    history.replaceState(null, '', '/#brand=dior');
    render(<StrictMode><App /></StrictMode>);
    fireEvent.click(screen.getByRole('button', { name: 'Minimize Dior' }));
    window.dispatchEvent(new Event('pagehide'));
    cleanup();
    expect(location.hash).toBe('#brand=dior');
    render(<StrictMode><App /></StrictMode>);
    expect(location.hash).toBe('#brand=dior');
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    window.dispatchEvent(new Event('pagehide'));
    cleanup();
    history.replaceState(null, '', '/#brand=chanel');
    render(<StrictMode><App /></StrictMode>);
    expect(screen.getByRole('dialog', { name: 'Chanel' })).toBeTruthy();
  });

  it('Reset View clears the selection, filters, year and windows, and shows the whole map', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await runCommand(user, 'Dior');
    await runCommand(user, '1990');
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Statistics' }));
    graph.setAllExpanded.mockClear();
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Reset View' }));
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    expect(screen.queryByRole('dialog', { name: 'Statistics' })).toBeNull();
    expect(screen.getByText('Showing all years')).toBeTruthy();
    expect(screen.getByText('Nothing selected')).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    expect(graph.setAllExpanded).toHaveBeenCalledWith(false);
    expect(graph.fit).toHaveBeenCalled();
    expect(document.getElementById('status-counts')!.textContent).toBe('View reset');
  });
});

describe('Windows features', () => {
  const startMenu = () => within(screen.getByRole('dialog', { name: 'Start menu' }));

  it('switches windows with Alt+Tab, closes the active one with Alt+F4 and opens Help with F1', async () => {
    const user = userEvent.setup();
    render(<App />);
    await openComputer(user);
    await openStart(user);
    await user.click(startMenu().getByRole('button', { name: 'Notepad' }));
    expect(screen.getByRole('dialog', { name: 'Untitled - Notepad' }).hasAttribute('data-active')).toBe(true);
    // Holding Alt, Tab steps through the windows (most recent first); releasing Alt switches.
    fireEvent.keyDown(window, { key: 'Tab', altKey: true });
    const switcher = screen.getByRole('dialog', { name: 'Switch windows' });
    expect(within(switcher).getAllByRole('option').map((option) => option.getAttribute('aria-label')))
      .toEqual(['Untitled - Notepad', 'My Computer', 'Explorer']);
    expect(within(switcher).getByRole('option', { selected: true }).getAttribute('aria-label')).toBe('My Computer');
    fireEvent.keyUp(window, { key: 'Alt' });
    expect(screen.queryByRole('dialog', { name: 'Switch windows' })).toBeNull();
    expect(screen.getByRole('dialog', { name: 'My Computer' }).hasAttribute('data-active')).toBe(true);
    // Escape cancels a switch.
    fireEvent.keyDown(window, { key: 'Tab', altKey: true });
    fireEvent.keyDown(window, { key: 'Escape', altKey: true });
    fireEvent.keyUp(window, { key: 'Alt' });
    expect(screen.getByRole('dialog', { name: 'My Computer' }).hasAttribute('data-active')).toBe(true);
    fireEvent.keyDown(window, { key: 'F4', altKey: true });
    expect(screen.queryByRole('dialog', { name: 'My Computer' })).toBeNull();
    fireEvent.keyDown(window, { key: 'F1' });
    expect(screen.getByRole('dialog', { name: 'Help' })).toBeTruthy();
    // Ctrl+Esc opens and closes the Start menu.
    fireEvent.keyDown(window, { key: 'Escape', ctrlKey: true });
    expect(screen.getByRole('dialog', { name: 'Start menu' })).toBeTruthy();
    fireEvent.keyDown(window, { key: 'Escape', ctrlKey: true });
    expect(screen.queryByRole('dialog', { name: 'Start menu' })).toBeNull();
  });

  it('offers Arrange Icons, Line Up, Refresh, New Text Document and Properties on the bare desktop', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:desktop-arrange');
    render(<App />);
    const labels = () => [...document.querySelectorAll('.desktop-icon-label')].map((label) => label.textContent);
    expect(labels()).toEqual(['My Computer', 'Explorer', 'Recycle Bin', 'Statistics', 'Spreadsheet', 'Settings', 'Notepad', 'Find Brands', 'Trivia']);
    const desktop = () => fireEvent.contextMenu(document.querySelector('.desktop-area')!, { clientX: 300, clientY: 300 });
    desktop();
    const menu = screen.getByRole('menu', { name: 'Desktop' });
    expect([...menu.querySelectorAll('button')].map((item) => item.textContent))
      .toEqual(['Arrange Icons by Name', '✓Arrange Icons by Type', 'Line Up Icons', 'Refresh', 'New Text Document', 'Properties']);
    await user.click(within(menu).getByRole('menuitemcheckbox', { name: 'Arrange Icons by Name' }));
    expect(labels()).toEqual(['Explorer', 'Find Brands', 'My Computer', 'Notepad', 'Recycle Bin', 'Settings', 'Spreadsheet', 'Statistics', 'Trivia']);
    expect(localStorage.getItem('designer-map:desktop-arrange')).toBe('name');
    desktop();
    await user.click(screen.getByRole('menuitem', { name: 'New Text Document' }));
    expect(screen.getByRole('dialog', { name: 'Untitled - Notepad' })).toBeTruthy();
    desktop();
    await user.click(screen.getByRole('menuitem', { name: 'Properties' }));
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeTruthy();
    localStorage.removeItem('designer-map:desktop-arrange');
  });

  it('browses brands, groups and designers as My Computer folders', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:computer-path');
    render(<App />);
    await user.click(screen.getByTitle('Open My Computer (drag to move)'));
    const computer = within(screen.getByRole('dialog', { name: 'My Computer' }));
    const address = () => computer.getByRole('status', { name: 'Address' }).textContent;
    expect(address()).toBe('My Computer');
    await user.click(computer.getByRole('button', { name: 'Locations (C:)' }));
    await user.click(computer.getByRole('button', { name: 'Europe' }));
    await user.click(computer.getByRole('button', { name: 'France' }));
    await user.click(computer.getByRole('button', { name: 'Paris' }));
    expect(address()).toBe('C:\\Europe\\France\\Paris');
    await user.click(computer.getByRole('button', { name: 'Dior' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect(mocks.instances[0]!.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    // Up, Back and Forward move through the folders; the path is remembered.
    await user.click(computer.getByRole('button', { name: 'Up' }));
    expect(address()).toBe('C:\\Europe\\France');
    await user.click(computer.getByRole('button', { name: 'Back' }));
    expect(address()).toBe('C:\\Europe\\France\\Paris');
    await user.click(computer.getByRole('button', { name: 'Forward' }));
    expect(address()).toBe('C:\\Europe\\France');
    expect(JSON.parse(localStorage.getItem('designer-map:computer-path')!)).toEqual(['C', 'Europe', 'FR']);
    // Each part of the Address bar jumps to its folder; the icon goes back to My Computer.
    const crumbs = within(computer.getByRole('status', { name: 'Address' }));
    await user.click(crumbs.getByRole('button', { name: 'Europe' }));
    expect(address()).toBe('C:\\Europe');
    await user.click(crumbs.getByRole('button', { name: 'C:' }));
    expect(address()).toBe('C:\\');
    await user.click(crumbs.getByRole('button', { name: 'Go to My Computer' }));
    expect(address()).toBe('My Computer');
    await user.click(computer.getByRole('button', { name: 'Back' }));
    await user.click(computer.getByRole('button', { name: 'Back' }));
    await user.click(computer.getByRole('button', { name: 'Back' }));
    expect(address()).toBe('C:\\Europe\\France');
    // A city folder's menu opens its city window.
    fireEvent.contextMenu(computer.getByRole('button', { name: 'Paris' }));
    await user.click(screen.getByRole('menuitem', { name: 'Open City Window' }));
    expect(screen.getByRole('dialog', { name: 'Paris' })).toBeTruthy();
    localStorage.removeItem('designer-map:computer-path');
  });

  it('plays a ten-question Fashion Trivia round from its desktop icon, explaining every answer', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByTitle('Open Trivia (drag to move)'));
    const trivia = within(screen.getByRole('dialog', { name: 'Fashion Trivia' }));
    for (let n = 1; n <= 10; n++) {
      expect(await trivia.findByText(`Question ${n} of 10`)).toBeTruthy();
      const choices = within(trivia.getByRole('group'));
      expect(choices.getAllByRole('button')).toHaveLength(4);
      expect(trivia.getByRole('button', { name: n < 10 ? 'Next Question' : 'See Score' }).hasAttribute('disabled')).toBe(true);
      await user.keyboard('a');
      expect(trivia.getByText(/^(Correct!|Wrong\. The answer is)/)).toBeTruthy();
      expect(choices.getAllByRole('button').filter((button) => !button.hasAttribute('disabled'))).not.toHaveLength(0);
      await user.keyboard('{Enter}');
    }
    expect(trivia.getByText('Round complete')).toBeTruthy();
    expect(trivia.getByText(/You scored/).textContent).toMatch(/You scored \d+ out of 10\./);
    await user.click(trivia.getByRole('button', { name: 'Play Again' }));
    expect(trivia.getByText('Question 1 of 10')).toBeTruthy();
  });

  it('keeps Notepad text in this browser and inserts the time and date with F5', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:notepad');
    render(<App />);
    await user.click(screen.getByTitle('Open Notepad (drag to move)'));
    const text = screen.getByRole('textbox', { name: 'Notepad text' });
    await user.type(text, 'Margiela ');
    fireEvent.keyDown(text, { key: 'F5' });
    expect((text as HTMLTextAreaElement).value).toMatch(/^Margiela \d{1,2}:\d{2}/);
    expect(localStorage.getItem('designer-map:notepad')).toBe((text as HTMLTextAreaElement).value);
    // File ▸ Save As… asks for a name; the .txt extension stays fixed.
    const downloads: string[] = [];
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:note');
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { downloads.push(this.download); });
    try {
      await user.click(within(screen.getByRole('menubar', { name: 'Notepad menu' })).getByRole('menuitem', { name: 'File' }));
      await user.click(screen.getByRole('menuitem', { name: 'Save As…' }));
      const save = within(screen.getByRole('dialog', { name: 'Save As' }));
      const name = save.getByRole('textbox', { name: 'File name:' });
      expect((name as HTMLInputElement).value).toBe('Untitled');
      expect(save.getByLabelText('Extension').textContent).toBe('.txt');
      await user.clear(name);
      expect((save.getByRole('button', { name: 'Save' }) as HTMLButtonElement).disabled).toBe(true);
      await user.type(name, 'Moodboard.txt');
      await user.click(save.getByRole('button', { name: 'Save' }));
      expect(downloads).toEqual(['Moodboard.txt']);
      expect(screen.queryByRole('dialog', { name: 'Save As' })).toBeNull();
    } finally { create.mockRestore(); click.mockRestore(); }
    // File ▸ New asks before discarding the text; No clears it.
    await user.click(within(screen.getByRole('menubar', { name: 'Notepad menu' })).getByRole('menuitem', { name: 'File' }));
    await user.click(screen.getByRole('menuitem', { name: 'New' }));
    const confirm = within(screen.getByRole('alertdialog', { name: 'Notepad' }));
    expect(confirm.getByText(/Moodboard file has changed/)).toBeTruthy();
    await user.click(confirm.getByRole('button', { name: 'No' }));
    expect((text as HTMLTextAreaElement).value).toBe('');
    await user.click(within(screen.getByRole('menubar', { name: 'Notepad menu' })).getByRole('menuitem', { name: 'File' }));
    await user.click(screen.getByRole('menuitem', { name: 'Exit' }));
    expect(screen.queryByRole('dialog', { name: 'Untitled - Notepad' })).toBeNull();
    localStorage.removeItem('designer-map:notepad');
  });
});

describe('Notepad font size', () => {
  it('starts at 16px and is set from Edit ▸ Set Font… or Settings, kept for next time', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:notepad-font-size');
    render(<App />);
    await user.click(screen.getByTitle('Open Notepad (drag to move)'));
    const text = () => screen.getByRole('textbox', { name: 'Notepad text' });
    expect(text().style.fontSize).toBe('16px');
    await user.click(within(screen.getByRole('menubar', { name: 'Notepad menu' })).getByRole('menuitem', { name: 'Edit' }));
    await user.click(screen.getByRole('menuitem', { name: 'Set Font…' }));
    const font = within(screen.getByRole('dialog', { name: 'Font' }));
    await user.selectOptions(font.getByRole('listbox', { name: 'Size:' }), '24');
    await user.click(font.getByRole('button', { name: 'OK' }));
    expect(text().style.fontSize).toBe('24px');
    expect(localStorage.getItem('designer-map:notepad-font-size')).toBe('24');
    // Settings ▸ Notepad edits the same size.
    await user.click(screen.getByTitle('Open Settings (drag to move)'));
    await settingsTab(user, 'General');
    const notepadSize = screen.getByRole('combobox', { name: 'Notepad font size:' }) as HTMLSelectElement;
    expect(notepadSize.value).toBe('24');
    await user.selectOptions(notepadSize, '12');
    expect(text().style.fontSize).toBe('12px');
    localStorage.removeItem('designer-map:notepad-font-size');
  });
});

describe('Settings tabs', () => {
  const open = async (tab: string) => {
    const user = userEvent.setup();
    const view = render(<App />);
    await user.click(screen.getByTitle('Open Settings (drag to move)'));
    await settingsTab(user, tab);
    return { user, view, settings: within(screen.getByRole('dialog', { name: 'Settings' })), graph: mocks.instances.at(-1)! };
  };
  afterEach(() => vi.unstubAllGlobals());

  it('remembers its tab and restores defaults after confirming, keeping the note', async () => {
    localStorage.setItem('designer-map:notepad', 'hello');
    const { user, settings } = await open('Appearance');
    expect(localStorage.getItem('designer-map:settings-tab')).toBe('appearance');
    await user.selectOptions(settings.getByRole('combobox', { name: 'Wallpaper:' }), 'houndstooth');
    await user.selectOptions(settings.getByRole('combobox', { name: 'Colour:' }), 'navy');
    expect(document.documentElement.dataset).toMatchObject({ wallpaper: 'houndstooth', desktopColor: 'navy' });
    await user.click(settings.getByRole('button', { name: 'Restore Defaults…' }));
    await user.click(settings.getByRole('button', { name: 'Cancel' }));
    expect(document.documentElement.dataset.wallpaper).toBe('houndstooth');
    await user.click(settings.getByRole('button', { name: 'Restore Defaults…' }));
    await user.click(settings.getByRole('button', { name: 'Restore' }));
    expect(document.documentElement.dataset).toMatchObject({ wallpaper: 'none', desktopColor: 'teal' });
    expect(localStorage.getItem('designer-map:notepad')).toBe('hello');
  });

  it('follows the system theme when automatic', async () => {
    let dark = true;
    const listeners = new Set<() => void>();
    vi.stubGlobal('matchMedia', (query: string) => ({
      get matches() { return query.includes('dark') && dark; },
      addEventListener: (_: string, f: () => void) => listeners.add(f), removeEventListener: (_: string, f: () => void) => listeners.delete(f),
    }));
    const { user, settings, graph } = await open('Appearance');
    expect(graph.setNight).toHaveBeenLastCalledWith(false);
    await user.click(settings.getByRole('radio', { name: 'Automatic (follow system)' }));
    expect(graph.setNight).toHaveBeenLastCalledWith(true);
    dark = false;
    act(() => listeners.forEach((f) => f()));
    expect(graph.setNight).toHaveBeenLastCalledWith(false);
  });

  it('turns animations and pulses off separately', async () => {
    const { user, settings, graph } = await open('Accessibility');
    await user.click(settings.getByRole('radio', { name: 'Always off' }));
    expect(document.documentElement.dataset.motion).toBe('reduced');
    await user.click(settings.getByRole('radio', { name: 'Always on' }));
    expect(document.documentElement.dataset.motion).toBeUndefined();
    expect(graph.setPulses).toHaveBeenLastCalledWith(true);
    await settingsTab(user, 'Connections');
    await user.click(settings.getByRole('checkbox', { name: 'Show moving blocks along lines' }));
    expect(graph.setPulses).toHaveBeenLastCalledWith(false);
    expect(mocks.instances).toHaveLength(1);
  });

  it('sets the clock to 24-hour time', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 0, 2, 15, 5) });
    const { user, settings } = await open('General');
    await user.selectOptions(settings.getByRole('combobox', { name: 'Time format:' }), '24');
    expect(document.getElementById('clock')!.textContent).toBe('15:05');
    await user.selectOptions(settings.getByRole('combobox', { name: 'Time format:' }), '12');
    expect(document.getElementById('clock')!.textContent).toMatch(/^3:05/);
  });

  it('opens folders in the chosen view, without overwriting the last used one', async () => {
    const { user, settings } = await open('General');
    await user.click(screen.getByTitle('Open Recycle Bin (drag to move)'));
    const bin = () => screen.getByRole('dialog', { name: 'Recycle Bin' });
    expect(within(bin()).queryByRole('table')).toBeNull();
    await user.selectOptions(settings.getByRole('combobox', { name: 'Open folders as:' }), 'details');
    expect(within(bin()).getByRole('table')).toBeTruthy();
    expect(localStorage.getItem('designer-map:recycle-view')).toBe('icons');
  });

  it('clears the note, documents and positions', async () => {
    localStorage.setItem('designer-map:notepad', 'hello');
    localStorage.setItem('designer-map:desktop-icon:settings', '{"x":200,"y":90}');
    localStorage.setItem('designer-map:recent', '[{"kind":"house","id":"dior"}]');
    const { user, settings } = await open('General');
    await user.click(screen.getByTitle('Open Notepad (drag to move)'));
    const text = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Notepad text' });
    await user.click(settings.getByRole('button', { name: 'Clear Notepad…' }));
    expect(text.value).toBe('hello');
    await user.click(settings.getByRole('button', { name: 'Clear' }));
    expect(text.value).toBe('');
    await user.click(settings.getByRole('button', { name: 'Reset Window and Icon Positions' }));
    expect(localStorage.getItem('designer-map:desktop-icon:settings')).toBeNull();
    expect(screen.getByTitle('Open Settings (drag to move)').style.left).toBe('');
    await user.click(settings.getByRole('button', { name: 'Clear Documents' }));
    expect(localStorage.getItem('designer-map:recent')).toBe('[]');
  });

  it('opens where the last visit left off only when asked', async () => {
    const { user, settings, view } = await open('General');
    await user.click(settings.getByRole('radio', { name: 'Open where I left off' }));
    view.unmount();
    sessionStorage.clear();
    const again = render(<App />);
    const restored = screen.getByRole('dialog', { name: 'Settings' });
    await user.click(within(restored).getByRole('radio', { name: 'Start fresh' }));
    expect(localStorage.getItem('designer-map:last-session')).toBeNull();
    again.unmount();
    sessionStorage.clear();
    render(<App />);
    expect(screen.queryByRole('dialog', { name: 'Settings' })).toBeNull();
  });
});

describe('Explorer menu bar', () => {
  it('goes back and forward, keeps favorites and toggles its bars', async () => {
    const user = userEvent.setup();
    const view = render(<App />);
    const graph = mocks.instances.at(-1)! as typeof mocks.instances[0] & { zoomBy: ReturnType<typeof vi.fn> };
    const choose = async (menu: string, item: string) => {
      await user.click(within(screen.getByRole('menubar', { name: 'Explorer menu' })).getByRole('menuitem', { name: menu }));
      await user.click(within(screen.getByRole('menu', { name: `${menu} menu` })).getByText(item));
    };
    const pick = async (text: string, option: string) => {
      const box = screen.getByRole('combobox', { name: 'Find on map' });
      await user.clear(box);
      await user.type(box, text);
      await user.click(screen.getByRole('option', { name: option }));
    };
    await pick('dior', 'Dior house');
    await choose('Favorites', 'Add to Favorites');
    await pick('lemaire', 'Lemaire house');
    await choose('Go', 'Back');
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    await choose('Go', 'Forward');
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'lemaire' }, true);
    await choose('Edit', 'Clear Selection');
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    await choose('View', 'Zoom In');
    expect(graph.zoomBy).toHaveBeenCalledWith(1.5);
    await choose('View', 'Status Bar');
    expect(document.getElementById('status-counts')).toBeNull();
    await choose('View', 'Address Bar');
    expect(screen.queryByRole('combobox', { name: 'Find on map' })).toBeNull();
    view.unmount();
    render(<App />);
    await choose('Favorites', 'Dior');
    expect(mocks.instances.at(-1)!.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    await choose('Favorites', 'Organize Favorites…');
    await user.click(screen.getByRole('button', { name: 'Remove Dior' }));
    expect(localStorage.getItem('designer-map:favorites')).toBe('[]');
    await user.click(screen.getByRole('button', { name: 'Close Organize Favorites' }));
    await choose('Edit', 'Find…');
    expect(screen.getByRole('combobox', { name: 'Find on map' })).toBeTruthy();
  });
});

describe('Explorer and window extras', () => {
  type Extra = typeof mocks.instances[0] & { showBrands: ReturnType<typeof vi.fn>; picture: ReturnType<typeof vi.fn>; callbacks: GraphCallbacks; zoomBy: ReturnType<typeof vi.fn> };
  const start = () => { const user = userEvent.setup(); render(<App />); return { user, graph: mocks.instances.at(-1)! as Extra }; };
  const choose = async (user: ReturnType<typeof userEvent.setup>, menu: string, item: string) => {
    await user.click(within(screen.getByRole('menubar', { name: 'Explorer menu' })).getByRole('menuitem', { name: menu }));
    await user.click(within(screen.getByRole('menu', { name: `${menu} menu` })).getByText(item));
  };

  it('filters brands from Find Brands, opened from View, F3 or the toolbar count', async () => {
    const { user, graph } = start();
    await user.click(within(screen.getByRole('menubar', { name: 'Explorer menu' })).getByRole('menuitem', { name: 'View' }));
    await user.click(within(screen.getByRole('menu', { name: 'View menu' })).getByRole('menuitem', { name: /^Find Brands…/ }));
    const finder = within(screen.getByRole('dialog', { name: 'Find Brands' }));
    await user.click(finder.getByRole('checkbox', { name: /^Budget/ }));
    expect(graph.setHouseFilter.mock.lastCall![0]).toBeInstanceOf(Set);
    // Modeless: the map's toolbar stays usable while it's open.
    expect(screen.getByRole('button', { name: 'Remove Budget from Market' })).toBeTruthy();
    await user.click(finder.getByRole('button', { name: 'New Search' }));
    expect(graph.setHouseFilter).toHaveBeenLastCalledWith(undefined);
    await user.click(screen.getByRole('button', { name: 'Close Find Brands' }));
    expect(screen.queryByRole('dialog', { name: 'Find Brands' })).toBeNull();
    fireEvent.keyDown(window, { key: 'F3' });
    expect(await screen.findByRole('dialog', { name: 'Find Brands' })).toBeTruthy();
  });

  it('applies, creates and fills brand sets', async () => {
    const { user, graph } = start();
    fireEvent.keyDown(window, { key: 'F3' });
    const finder = within(await screen.findByRole('dialog', { name: 'Find Brands' }));
    await user.click(finder.getByRole('tab', { name: 'Sets' }));
    await user.click(finder.getByRole('radio', { name: /^Archive/ }));
    expect([...graph.setHouseFilter.mock.lastCall![0] as Set<string>]).toEqual(expect.arrayContaining(['numberNine', 'helmutLang']));
    expect((graph.setHouseFilter.mock.lastCall![0] as Set<string>).has('dior')).toBe(false);
    expect(location.hash).toBe('#set=archive');
    await user.click(screen.getByRole('button', { name: 'Remove the Archive set' }));
    expect(graph.setHouseFilter).toHaveBeenLastCalledWith(undefined);

    await user.click(finder.getByRole('button', { name: 'New Set…' }));
    const editor = within(screen.getByRole('dialog', { name: 'New Brand Set' }));
    await user.type(editor.getByRole('textbox', { name: 'Set name:' }), 'Paris couture');
    await user.type(editor.getByRole('combobox', { name: 'Add brand:' }), 'Dior');
    await user.keyboard('{Enter}');
    expect(editor.getByText('1 brand')).toBeTruthy();
    await user.click(editor.getByRole('button', { name: 'Save' }));
    expect([...graph.setHouseFilter.mock.lastCall![0] as Set<string>]).toEqual(['dior']);
    expect(screen.getByRole('button', { name: 'Remove the Paris couture set' })).toBeTruthy();

    // A brand window's Sets… menu adds it to a set.
    await user.click(finder.getByRole('button', { name: 'Dior' }));
    const dior = within(screen.getByRole('dialog', { name: 'Dior' }));
    await user.click(dior.getByRole('button', { name: 'Sets (1)…' }));
    await user.click(within(screen.getByRole('menu', { name: 'Brand sets' })).getByRole('menuitemcheckbox', { name: 'Archive' }));
    expect(dior.getByRole('button', { name: 'Sets (2)…' })).toBeTruthy();
    await choose(user, 'Favorites', 'Set: Archive');
    expect((graph.setHouseFilter.mock.lastCall![0] as Set<string>).has('dior')).toBe(true);
  });

  it('saves the map as a picture', async () => {
    const { user, graph } = start();
    await choose(user, 'File', 'Save Map as Picture…');
    await user.click(within(screen.getByRole('dialog', { name: 'Save As' })).getByRole('button', { name: 'Save' }));
    expect(graph.picture).toHaveBeenCalled();
    expect(await screen.findByText('Picture saved')).toBeTruthy();
  });

  it('favorites brands from their window and the map, and shows them all', async () => {
    const { user, graph } = start();
    act(() => graph.callbacks.onSelect({ kind: 'house', id: 'dior' }));
    const bar = within(screen.getByRole('dialog', { name: 'Dior' })).getByRole('toolbar', { name: 'Commands' });
    await user.click(within(bar).getByRole('button', { name: 'Favorite' }));
    expect(within(bar).getByRole('button', { name: 'Favorite' }).getAttribute('aria-pressed')).toBe('true');
    await user.click(within(bar).getByRole('button', { name: 'Copy Link' }));
    expect(await navigator.clipboard.readText()).toContain('#brand=dior');
    await choose(user, 'Favorites', 'Show All on Map');
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    expect(graph.showBrands).toHaveBeenLastCalledWith(['dior']);
    fireEvent.contextMenu(document.getElementById('graph')!, { clientX: 5, clientY: 5 });
    await user.click(screen.getByRole('menuitem', { name: 'Remove from Favorites' }));
    expect(localStorage.getItem('designer-map:favorites')).toBe('[]');
  });

  it('zooms from the map corner and shows tooltips after a pause', () => {
    vi.useFakeTimers();
    render(<App />);
    const graph = mocks.instances.at(-1)! as Extra;
    fireEvent.click(screen.getByRole('button', { name: 'Zoom Out' }));
    expect(graph.zoomBy).toHaveBeenCalledWith(1 / 1.5);
    act(() => graph.callbacks.onHover!({ lines: ['Dior', 'Paris, France'], x: 10, y: 10 }));
    expect(screen.queryByRole('tooltip')).toBeNull();
    act(() => { vi.advanceTimersByTime(500); });
    expect(screen.getByRole('tooltip').textContent).toBe('DiorParis, France');
    act(() => graph.callbacks.onHover!(null));
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('selects several brands in a place window and follows its path', async () => {
    const { user, graph } = start();
    act(() => graph.callbacks.onOpenCity!('Paris'));
    const paris = () => within(screen.getByRole('dialog', { name: 'Paris' }));
    const tiles = within(paris().getByRole('list', { name: 'Brands in Paris' })).getAllByRole('button');
    fireEvent.click(tiles[0]!, { ctrlKey: true });
    fireEvent.click(tiles[2]!, { shiftKey: true });
    expect(paris().getByText(/3 selected/)).toBeTruthy();
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    fireEvent.contextMenu(tiles[1]!, { clientX: 5, clientY: 5 });
    await user.click(screen.getByRole('menuitem', { name: 'Show on Map' }));
    expect(graph.showBrands.mock.lastCall![0]).toHaveLength(3);
    fireEvent.contextMenu(tiles[1]!, { clientX: 5, clientY: 5 });
    await user.click(screen.getByRole('menuitem', { name: 'Open 3 Brands' }));
    expect(screen.getAllByRole('dialog')).toHaveLength(4);
    await user.click(paris().getByRole('button', { name: 'Cities in France' }));
    expect(within(screen.getByRole('menu', { name: 'Cities in France' })).getByRole('menuitem', { name: 'Paris' })).toBeTruthy();
    await user.keyboard('{Escape}');
    await user.click(paris().getByRole('button', { name: 'France' }));
    expect(screen.getByRole('dialog', { name: 'France' })).toBeTruthy();
  });
});