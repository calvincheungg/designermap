// @vitest-environment jsdom
// App integration: Properties, map context menu and city/place windows. Shared mocks and hooks: src/test/app-harness.tsx.
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { GraphCallbacks } from './graph/graph';
vi.mock('./graph/graph', () => import('./test/app-harness').then((m) => m.graphModule));
import { mocks, openComputer, openYear, settingsTab, setupApp } from './test/app-harness';
import { App } from './App';
import { cityWindowSize } from './ui/city-window';
import { clampRect, defaultRect } from './ui/side-panel';

setupApp();

describe('Properties window layout', () => {
  it('starts closed, opens from the Start menu, minimizes to the taskbar and restores', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.queryByRole('dialog', { name: 'My Computer' })).toBeNull();
    await openComputer(user);
    const panel = screen.getByRole('dialog', { name: 'My Computer' });
    const task = screen.getByRole('button', { name: 'My Computer', pressed: true });
    await user.click(screen.getByRole('button', { name: 'Minimize My Computer' }));
    expect(panel.hidden).toBe(true);
    expect(task.getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByRole('separator', { name: 'Resize My Computer' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'My Computer', pressed: false }));
    expect(panel.hidden).toBe(false);
  });

  const withArea = (run: () => Promise<void> | void) => async () => {
    // jsdom has no layout: give the map area a size so the window can be placed.
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1000);
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(600);
    try { await run(); } finally { width.mockRestore(); height.mockRestore(); }
  };
  const box = (panel: HTMLElement) => [panel.style.left, panel.style.top, panel.style.width, panel.style.height];

  it('cascades from the left, moves by its title bar, stays inside the area and maximizes on double-click', withArea(async () => {
    render(<App />);
    await openComputer(userEvent.setup());
    const panel = screen.getByRole('dialog', { name: 'My Computer' });
    expect(box(panel)).toEqual(['12px', '40px', '520px', '440px']);
    const titleBar = screen.getByLabelText('Move My Computer window');
    fireEvent.pointerDown(titleBar, { button: 0, clientX: 100, clientY: 50, pointerId: 1 });
    fireEvent.pointerMove(titleBar, { clientX: 400, clientY: 130, pointerId: 1 });
    fireEvent.pointerUp(titleBar, { pointerId: 1 });
    expect([panel.style.left, panel.style.top]).toEqual(['312px', '120px']);
    fireEvent.pointerDown(titleBar, { button: 0, clientX: 400, clientY: 130, pointerId: 1 });
    fireEvent.pointerMove(titleBar, { clientX: -900, clientY: 900, pointerId: 1 });
    expect([panel.style.left, panel.style.top]).toEqual(['0px', '160px']);
    fireEvent.pointerUp(titleBar, { pointerId: 1 });
    // Double-clicking the title bar maximizes the window; again restores it where it was.
    fireEvent.doubleClick(titleBar);
    expect(box(panel)).toEqual(['0px', '0px', '1000px', '600px']);
    expect(screen.queryByRole('separator', { name: 'Resize My Computer' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Restore My Computer' }));
    expect(box(panel)).toEqual(['0px', '160px', '520px', '440px']);
    fireEvent.click(screen.getByRole('button', { name: 'Maximize My Computer' }));
    expect(box(panel)).toEqual(['0px', '0px', '1000px', '600px']);
  }));

  it('resizes from the grip with pointer and keyboard, within minimum sizes', withArea(async () => {
    const user = userEvent.setup();
    render(<App />);
    await openComputer(user);
    const panel = screen.getByRole('dialog', { name: 'My Computer' });
    const grip = screen.getByRole('separator', { name: 'Resize My Computer' });
    fireEvent.pointerDown(grip, { button: 0, clientX: 530, clientY: 480, pointerId: 1 });
    fireEvent.pointerMove(grip, { clientX: 130, clientY: 0, pointerId: 1 });
    fireEvent.pointerUp(grip, { pointerId: 1 });
    expect([panel.style.width, panel.style.height]).toEqual(['260px', '180px']);
    grip.focus();
    await user.keyboard('{ArrowRight}{ArrowDown}');
    expect([panel.style.width, panel.style.height]).toEqual(['270px', '190px']);
    screen.getByLabelText('Move My Computer window').focus();
    await user.keyboard('{ArrowLeft}');
    expect(panel.style.left).toBe('2px');
  }));
});

describe('Map context menu', () => {
  it('opens a brand in Properties from Show More, restoring a minimized window', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    fireEvent.contextMenu(document.getElementById('graph')!, { clientX: 40, clientY: 50 });
    expect(graph.houseAt).toHaveBeenCalledWith(40, 50);
    await user.click(screen.getByRole('menuitem', { name: 'Show More' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    // A minimized Dior window is restored by Show More too.
    await user.click(screen.getByRole('button', { name: 'Minimize Dior' }));
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    fireEvent.contextMenu(document.getElementById('graph')!, { clientX: 40, clientY: 50 });
    await user.click(screen.getByRole('menuitem', { name: 'Show More' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(screen.getByRole('heading', { name: 'Dior' })).toBeTruthy();
  });

  it('offers only map actions away from a brand', () => {
    render(<App />);
    mocks.instances[0]!.houseAt.mockReturnValue(undefined);
    fireEvent.contextMenu(document.getElementById('graph')!, { clientX: 40, clientY: 50 });
    expect(screen.queryByRole('menuitem', { name: 'Show More' })).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'Expand All' })).toBeTruthy();
  });
});

describe('Multiple Properties windows', () => {
  const pick = async (user: ReturnType<typeof userEvent.setup>, text: string, option: string) => {
    const find = within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('combobox');
    await user.clear(find);
    await user.type(find, text);
    await user.click(screen.getByRole('option', { name: option }));
  };
  const titles = () => screen.getAllByRole('dialog').map((dialog) => dialog.getAttribute('aria-labelledby'))
    .map((id) => document.getElementById(id!)!.textContent);

  it('opens designers as their own window type, never reusing a brand window', async () => {
    const user = userEvent.setup();
    render(<App />);
    await pick(user, 'dior', 'Dior house');
    await pick(user, 'chanel', 'Chanel house');
    await pick(user, 'prada', 'Prada house');
    const find = within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('combobox');
    await user.clear(find);
    await user.type(find, 'maria grazia chiuri');
    await user.click(screen.getByRole('option', { name: /^Maria Grazia Chiuri/ }));
    expect(titles()).toEqual(['Dior', 'Chanel', 'Prada', 'Maria Grazia Chiuri']);
    const taskbar = within(document.querySelector<HTMLElement>('.taskbar')!);
    expect(taskbar.getByRole('button', { name: 'Brands, 3 windows' })).toBeTruthy();
    expect(taskbar.getByRole('button', { name: 'Maria Grazia Chiuri' })).toBeTruthy();
  });

  it('offers Win98 window commands when right-clicking taskbar buttons', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    const taskbar = within(document.querySelector<HTMLElement>('.taskbar')!);
    await pick(user, 'dior', 'Dior house');
    // A single window: Restore is greyed out until it is minimized.
    fireEvent.contextMenu(taskbar.getByRole('button', { name: 'Dior' }));
    let menu = screen.getByRole('menu', { name: 'Dior window' });
    expect(within(menu).getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Restore', 'Minimize', 'Maximize', 'Show on Map', 'Close']);
    expect((within(menu).getByRole('menuitem', { name: 'Restore' }) as HTMLButtonElement).disabled).toBe(true);
    await user.click(within(menu).getByRole('menuitem', { name: 'Minimize' }));
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    fireEvent.contextMenu(taskbar.getByRole('button', { name: 'Dior' }));
    await user.click(within(screen.getByRole('menu', { name: 'Dior window' })).getByRole('menuitem', { name: 'Restore' }));
    expect(screen.getByRole('dialog', { name: 'Dior' }).hasAttribute('data-active')).toBe(true);
    // Two brands collapse into a group: minimize, restore and close them together.
    await pick(user, 'chanel', 'Chanel house');
    const group = taskbar.getByRole('button', { name: 'Brands, 2 windows' });
    fireEvent.contextMenu(group);
    menu = screen.getByRole('menu', { name: 'Brands group' });
    expect(within(menu).getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Restore All', 'Minimize All', 'Close All']);
    await user.click(within(menu).getByRole('menuitem', { name: 'Minimize All' }));
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    expect(screen.queryByRole('dialog', { name: 'Chanel' })).toBeNull();
    fireEvent.contextMenu(group);
    await user.click(within(screen.getByRole('menu', { name: 'Brands group' })).getByRole('menuitem', { name: 'Restore All' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: 'Chanel' }).hasAttribute('data-active')).toBe(true);
    // Rows in the group list have their own window menu and an X that closes that window.
    await pick(user, 'prada', 'Prada house');
    const brands = taskbar.getByRole('button', { name: 'Brands, 3 windows' });
    await user.click(brands);
    fireEvent.contextMenu(within(taskbar.getByRole('menu', { name: 'Brands windows' })).getByRole('menuitem', { name: 'Dior' }));
    await user.click(within(screen.getByRole('menu', { name: 'Dior window' })).getByRole('menuitem', { name: 'Minimize' }));
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    await user.click(brands);
    await user.click(taskbar.getByRole('button', { name: 'Close Chanel window' }));
    expect(screen.queryByRole('dialog', { name: 'Chanel' })).toBeNull();
    expect(within(taskbar.getByRole('menu', { name: 'Brands windows' })).getAllByRole('menuitem').map((item) => item.textContent))
      .toEqual(['(minimized) Dior', 'Prada']);
    fireEvent.contextMenu(taskbar.getByRole('button', { name: 'Brands, 2 windows' }));
    await user.click(within(screen.getByRole('menu', { name: 'Brands group' })).getByRole('menuitem', { name: 'Close All' }));
    expect(screen.queryAllByRole('dialog')).toHaveLength(0);
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
  });

  it('opens item windows beside their city, focusing an open item instead of repeating it', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await pick(user, 'dior', 'Dior house');
    await pick(user, 'chanel', 'Chanel house');
    await pick(user, 'prada', 'Prada house');
    expect(titles()).toEqual(['Dior', 'Chanel', 'Prada']);
    // Each new brand window asks the map where its city is, to open beside it.
    expect(graph.locationBox.mock.calls.map(([id]) => id)).toEqual(['dior', 'chanel', 'prada']);
    // Picking an open item focuses its window instead of opening another, and leaves it where it is.
    await pick(user, 'dior', 'Dior house');
    expect(graph.locationBox).toHaveBeenCalledTimes(3);
    expect(screen.getAllByRole('dialog')).toHaveLength(3);
    expect(screen.getByRole('dialog', { name: 'Dior' }).hasAttribute('data-active')).toBe(true);
    // The taskbar collapses them into one button whose menu lists each window.
    const taskbar = within(document.querySelector<HTMLElement>('.taskbar')!);
    expect(taskbar.queryByRole('button', { name: 'Dior' })).toBeNull();
    await user.click(taskbar.getByRole('button', { name: 'Brands, 3 windows' }));
    const menu = taskbar.getByRole('menu', { name: 'Brands windows' });
    expect(within(menu).getAllByRole('menuitem').map((item) => item.textContent))
      .toEqual(['Dior', 'Chanel', 'Prada']);
    await user.click(screen.getByRole('button', { name: 'Minimize Dior' }));
    await user.click(taskbar.getByRole('button', { name: 'Brands, 3 windows' }));
    await user.click(within(taskbar.getByRole('menu')).getByRole('menuitem', { name: /Dior/ }));
    expect(taskbar.queryByRole('menu')).toBeNull();
    expect((screen.getByRole('dialog', { name: 'Dior' }) as HTMLElement).hidden).toBe(false);
    expect(screen.getByRole('dialog', { name: 'Dior' }).hasAttribute('data-active')).toBe(true);
    // Clicking a window brings it forward and highlights its brand on the map.
    fireEvent.pointerDown(screen.getByRole('dialog', { name: 'Prada' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'prada' }, false);
    expect(screen.getByRole('dialog', { name: 'Prada' }).hasAttribute('data-active')).toBe(true);
  });

  it('closes windows with the X, moving the map selection to the next window', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await pick(user, 'dior', 'Dior house');
    await pick(user, 'chanel', 'Chanel house');
    await user.click(screen.getByRole('button', { name: 'Close Chanel' }));
    expect(screen.queryByRole('dialog', { name: 'Chanel' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Chanel' })).toBeNull();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, false);
    await user.click(screen.getByRole('button', { name: 'Close Dior' }));
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    expect(document.getElementById('status-selection')!.textContent).toBe('Nothing selected');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('City windows', () => {
  const openCity = (city: string) => act(() => {
    (mocks.instances.at(-1) as unknown as { callbacks: GraphCallbacks }).callbacks.onOpenCity!(city);
  });

  it('opens a city pin as a window of brand icons that opens brands and closes', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    openCity('Paris');
    const paris = screen.getByRole('dialog', { name: 'Paris' });
    const grid = within(paris).getByRole('list', { name: 'Brands in Paris' });
    expect(within(grid).getAllByRole('button').length).toBeGreaterThan(20);
    expect(within(paris).getByRole('button', { name: 'Minimize Paris' })).toBeTruthy();
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Paris' })).toBeTruthy();
    // City windows leave the map selection alone.
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    await user.click(within(grid).getByRole('button', { name: 'Dior' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    await user.click(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: 'Close Paris' }));
    expect(screen.queryByRole('dialog', { name: 'Paris' })).toBeNull();
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
  });

  it('frames logos and finds brands in a city from its search dropdown', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    openCity('Paris');
    const paris = screen.getByRole('dialog', { name: 'Paris' });
    const grid = within(paris).getByRole('list', { name: 'Brands in Paris' });
    expect(grid.querySelectorAll('.city-icon-frame').length).toBe(within(grid).getAllByRole('button').length);
    const find = within(paris).getByRole('combobox', { name: 'Find:' });
    await user.click(find);
    // The dropdown lists every brand here, not just the first page.
    const options = within(within(paris).getByRole('listbox')).getAllByRole('option');
    expect(options.length).toBe(within(grid).getAllByRole('button').length);
    expect(options.length).toBeGreaterThan(60);
    await user.type(find, 'louis v');
    expect(within(grid).getAllByRole('button').map((button) => button.textContent)).toEqual(['Louis Vuitton']);
    expect(within(paris).getByText(/^1 of \d+ brands$/)).toBeTruthy();
    await user.click(within(paris).getByRole('option', { name: 'Louis Vuitton' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'louisVuitton' }, true);
    expect((find as HTMLInputElement).value).toBe('');
    expect(within(screen.getByRole('list', { name: 'Brands in Paris' })).getAllByRole('button').length).toBeGreaterThan(60);
  });

  it('opens city windows four icons wide, just tall enough for their brands up to four rows', () => {
    const one = cityWindowSize(1);
    const four = cityWindowSize(4);
    const eight = cityWindowSize(8);
    const sixteen = cityWindowSize(16);
    const twenty = cityWindowSize(20);
    expect(one).toEqual(four);
    expect(eight.width).toBe(one.width);
    expect(eight.height).toBeGreaterThan(one.height);
    expect(sixteen.height).toBe(twenty.height);
    // There is always room for a scrollbar, so scrolling windows keep the same width.
    expect(twenty.width).toBe(sixteen.width);
    expect(cityWindowSize(200)).toEqual(sixteen);
    // A one-brand window isn't widened to the Properties window minimum.
    const area = { width: 1400, height: 900 };
    const small = clampRect(defaultRect(area, 0, 'left', one, one), area, one);
    expect([small.width, small.height]).toEqual([one.width, one.height]);
    expect(one.height).toBeLessThan(cityWindowSize(16).height);
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1400);
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(900);
    try {
      render(<App />);
      openCity('Paris');
      const paris = screen.getByRole('dialog', { name: 'Paris' });
      // Paris has a "Known for" row, so its window is that much taller.
      const tall = cityWindowSize(16, true);
      expect(tall.width).toBe(sixteen.width);
      expect(tall.height).toBeGreaterThan(sixteen.height);
      expect([paris.style.width, paris.style.height]).toEqual([`${tall.width}px`, `${tall.height}px`]);
    } finally { width.mockRestore(); height.mockRestore(); }
  });

  it('says what a place with ten or more brands is known for, and narrows to a tag\'s brands', async () => {
    const user = userEvent.setup();
    render(<App />);
    openCity('Paris');
    const paris = screen.getByRole('dialog', { name: 'Paris' });
    const grid = () => within(paris).getByRole('list', { name: 'Brands in Paris' });
    const all = within(grid()).getAllByRole('button').length;
    const tags = within(within(paris).getByRole('group', { name: 'Paris is known for' })).getAllByRole('button');
    expect(tags.length).toBeGreaterThan(0);
    expect(tags.length).toBeLessThanOrEqual(3);
    await user.click(tags[0]!);
    expect(tags[0]!.getAttribute('aria-pressed')).toBe('true');
    const shown = within(grid()).getAllByRole('button').length;
    expect(shown).toBeGreaterThan(1);
    expect(shown).toBeLessThan(all);
    expect(within(paris).getByText(new RegExp(`^${shown} of \\d+ brands`))).toBeTruthy();
    await user.click(tags[0]!);
    expect(tags[0]!.getAttribute('aria-pressed')).toBe('false');
    expect(within(grid()).getAllByRole('button').length).toBe(all);
    // Smaller places have no row.
    openCity('Mogliano Veneto');
    expect(within(screen.getByRole('dialog', { name: 'Mogliano Veneto' })).queryByRole('group', { name: /known for/ })).toBeNull();
  });

  it('opens a brand\'s origin city, listing brands founded there that moved away', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('combobox'), 'duvetica');
    await user.click(screen.getByRole('option', { name: 'Duvetica house' }));
    await user.click(within(screen.getByRole('dialog', { name: 'Duvetica' })).getByRole('link', { name: 'Mogliano Veneto' }));
    const origin = screen.getByRole('dialog', { name: 'Mogliano Veneto' });
    expect(within(origin).getByText('Founded here, now based elsewhere')).toBeTruthy();
    expect(within(within(origin).getByRole('list', { name: 'Brands in Mogliano Veneto' })).getByRole('button', { name: 'Duvetica' })).toBeTruthy();
    expect(within(origin).getByText(/1 founded here/)).toBeTruthy();
  });

  it('opens city and country windows from the location in a brand\'s Properties', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await user.type(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('combobox'), 'dior');
    await user.click(screen.getByRole('option', { name: 'Dior house' }));
    const dior = screen.getByRole('dialog', { name: 'Dior' });
    await user.click(within(dior).getByRole('link', { name: 'Paris' }));
    expect(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('list', { name: 'Brands in Paris' })).toBeTruthy();
    await user.click(within(screen.getByRole('dialog', { name: 'Dior' })).getByRole('link', { name: 'France' }));
    const france = screen.getByRole('dialog', { name: 'France' });
    // The focused country window narrows the map to France; focusing another window clears it.
    expect(graph.setCountryFocus).toHaveBeenLastCalledWith('FR');
    const names = within(within(france).getByRole('list', { name: 'Brands in France' })).getAllByRole('button').map((button) => button.textContent);
    expect(names).toContain('Chanel');
    expect(names).toContain('Dior');
    // Place windows don't change the map selection.
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    await user.click(within(france).getByRole('button', { name: 'Chanel' }));
    expect(screen.getByRole('dialog', { name: 'Chanel' })).toBeTruthy();
    expect(graph.setCountryFocus).toHaveBeenLastCalledWith(undefined);
  });

  it('switches a place window to a Details table, sorts it and remembers both choices', async () => {
    const user = userEvent.setup();
    render(<App />);
    openCity('Paris');
    const paris = screen.getByRole('dialog', { name: 'Paris' });
    await user.click(within(paris).getByRole('combobox', { name: 'Sort by' }));
    await user.click(screen.getByRole('option', { name: 'By Founded' }));
    const icons = within(within(paris).getByRole('list', { name: 'Brands in Paris' })).getAllByRole('button').map((b) => b.textContent);
    await user.click(within(paris).getByRole('combobox', { name: 'View' }));
    await user.click(screen.getByRole('option', { name: 'Details' }));
    const table = within(paris).getByRole('table', { name: 'Brands in Paris' });
    const rows = within(table).getAllByRole('row').filter((row) => within(row).queryAllByRole('cell').length);
    expect(rows.map((row) => within(row).getAllByRole('cell')[0]!.textContent)).toEqual(icons);
    // Each section sorts on its own; check the brands based here (before the "Founded here" divider).
    const based = within(table).getAllByRole('row').slice(1);
    const divider = based.findIndex((row) => !within(row).queryAllByRole('cell').length);
    const years = (divider < 0 ? based : based.slice(0, divider)).map((row) => Number(within(row).getAllByRole('cell')[1]!.textContent)).filter(Number.isFinite);
    expect(years).toEqual([...years].sort((a, b) => a - b));
    // Column headers sort too: Tier runs from High Luxury down.
    await user.click(within(table).getByRole('button', { name: 'Tier' }));
    const tiers = within(table).getAllByRole('row').filter((row) => within(row).queryAllByRole('cell').length).map((row) => within(row).getAllByRole('cell')[2]!.textContent);
    expect(tiers[0]).toBe('High Luxury');
    await user.click(within(table).getByRole('button', { name: 'Dior' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect([localStorage.getItem('designer-map:place-view'), localStorage.getItem('designer-map:place-sort')]).toEqual(['details', 'tier']);
  });

  it('right-clicks a brand in a place window to open it, show it on the map or open its location', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    openCity('Paris');
    const grid = () => within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('list', { name: 'Brands in Paris' });
    fireEvent.contextMenu(within(grid()).getByRole('button', { name: 'Dior' }), { clientX: 50, clientY: 50 });
    let menu = screen.getByRole('menu', { name: 'Dior actions' });
    expect(within(menu).getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Open', 'Show on Map', 'Add to Favorites', 'Open France']);
    await user.click(within(menu).getByRole('menuitem', { name: 'Show on Map' }));
    // Selected and revealed on the map, without a Properties window.
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    fireEvent.contextMenu(within(grid()).getByRole('button', { name: 'Dior' }), { clientX: 50, clientY: 50 });
    menu = screen.getByRole('menu', { name: 'Dior actions' });
    await user.click(within(menu).getByRole('menuitem', { name: 'Open France' }));
    expect(screen.getByRole('dialog', { name: 'France' })).toBeTruthy();
    const france = within(screen.getByRole('dialog', { name: 'France' })).getByRole('list', { name: 'Brands in France' });
    fireEvent.contextMenu(within(france).getByRole('button', { name: 'Dior' }), { clientX: 50, clientY: 50 });
    expect(within(screen.getByRole('menu', { name: 'Dior actions' })).getAllByRole('menuitem').map((item) => item.textContent))
      .toEqual(['Open', 'Show on Map', 'Add to Favorites', 'Open Paris']);
    await user.click(within(screen.getByRole('menu', { name: 'Dior actions' })).getByRole('menuitem', { name: 'Open' }));
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
  });

  it('shows a place\'s brands on the map from its window', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    openCity('Paris');
    await user.click(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: 'Show on Map' }));
    expect(graph.showCities).toHaveBeenLastCalledWith(['Paris']);
    const toggle = () => within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: /^(Hide|Show on Map)$/ });
    await user.click(toggle());
    expect(toggle().textContent).toBe('Show on Map');
    await user.click(toggle());
    expect(toggle().textContent).toBe('Hide');
    await user.click(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: 'Dior' }));
    await user.click(within(screen.getByRole('dialog', { name: 'Dior' })).getByRole('link', { name: 'France' }));
    await user.click(within(screen.getByRole('dialog', { name: 'France' })).getByRole('button', { name: 'Show on Map' }));
    const cities = graph.showCities.mock.lastCall![0] as string[];
    expect(cities).toContain('Paris');
    expect(new Set(cities).size).toBe(cities.length);
  });

  it('turns Show on Map into Hide while a brand is selected on the map', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    openCity('Paris');
    await user.click(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: 'Dior' }));
    const toggle = () => within(screen.getByRole('dialog', { name: 'Dior' })).getByRole('button', { name: /^(Hide|Show on Map)$/ });
    await user.click(toggle());
    expect(graph.select.mock.lastCall![0]).toBeNull();
    expect(toggle().textContent).toBe('Show on Map');
    await user.click(toggle());
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(toggle().textContent).toBe('Hide');
    // A background window's button does what it said when pressed, though the press focuses the window and selects its item.
    await user.click(within(screen.getByRole('dialog', { name: 'Paris' })).getByRole('button', { name: 'Chanel' }));
    expect(toggle().textContent).toBe('Show on Map');
    await user.click(toggle());
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(toggle().textContent).toBe('Hide');
  });

  it('opens each city once, focusing an open city instead of repeating it', () => {
    render(<App />);
    for (const city of ['Paris', 'Milan', 'London']) openCity(city);
    const titles = screen.getAllByRole('dialog').map((dialog) => document.getElementById(dialog.getAttribute('aria-labelledby')!)!.textContent);
    expect(titles).toEqual(['Paris', 'Milan', 'London']);
    // Re-opening an open city focuses it rather than adding another.
    openCity('Milan');
    expect(screen.getAllByRole('dialog')).toHaveLength(3);
    expect(screen.getByRole('dialog', { name: 'Milan' }).hasAttribute('data-active')).toBe(true);
  });

  it('can expand cities on the map instead, remembering the choice without rebuilding the graph', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    const graph = mocks.instances[0]! as typeof mocks.instances[0] & { toggleCity: ReturnType<typeof vi.fn> };
    graph.toggleCity = vi.fn();
    await user.click(screen.getByTitle('Open Settings (drag to move)'));
    await settingsTab(user, 'Map');
    await user.click(within(screen.getByRole('dialog', { name: 'Settings' })).getByRole('radio', { name: 'On map' }));
    openCity('Paris');
    expect(graph.toggleCity).toHaveBeenCalledWith('Paris');
    expect(screen.queryByRole('dialog', { name: 'Paris' })).toBeNull();
    expect(mocks.instances).toHaveLength(1);
    expect(localStorage.getItem('designer-map:city-view')).toBe('map');
    unmount();
    render(<App />);
    await user.click(screen.getByTitle('Open Settings (drag to move)'));
    const settings = screen.getByRole('dialog', { name: 'Settings' });
    expect(within(settings).getByRole<HTMLInputElement>('radio', { name: 'On map' }).checked).toBe(true);
    await user.click(within(settings).getByRole('radio', { name: 'In windows' }));
    openCity('Paris');
    expect(screen.getByRole('dialog', { name: 'Paris' })).toBeTruthy();
  });

  it('only lists main brands that match the year and tag filters', () => {
    render(<App />);
    openYear();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '1900' } });
    openCity('Paris');
    const names = within(screen.getByRole('list', { name: 'Brands in Paris' })).getAllByRole('button').map((button) => button.textContent);
    expect(names).toContain('Louis Vuitton');
    expect(names).not.toContain('Dior');
  });
});
