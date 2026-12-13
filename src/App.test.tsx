// @vitest-environment jsdom
// App integration: Tip of the Day and the map, toolbar and Statistics wiring. Shared mocks and hooks: src/test/app-harness.tsx.
import { StrictMode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
vi.mock('./graph/graph', () => import('./test/app-harness').then((m) => m.graphModule));
import { mocks, openStart, openYear, settingsTab, setupApp } from './test/app-harness';
import { App } from './App';
import { GroupId } from './data/groups';

setupApp();

describe('Tip of the Day', () => {
  it('opens on a fresh visit until its startup box is cleared, and steps through tips', async () => {
    localStorage.removeItem('designer-map:tips-at-startup');
    const user = userEvent.setup();
    render(<App />);
    const tips = screen.getByRole('dialog', { name: 'Tip of the Day' });
    expect(within(tips).getByText('Did you know...')).toBeTruthy();
    const text = () => tips.querySelector('.tips-text p:last-child')!.textContent;
    const first = text();
    await user.click(within(tips).getByRole('button', { name: 'Next Tip' }));
    expect(text()).not.toBe(first);
    // All Tips lists every tip, and the Brand box narrows it.
    await user.click(within(tips).getByRole('button', { name: 'All Tips' }));
    const list = () => within(tips).getAllByRole('listitem');
    const all = list().length;
    expect(all).toBeGreaterThan(30);
    await user.type(within(tips).getByRole('searchbox', { name: 'Brand:' }), 'Puma');
    expect(list().length).toBeLessThan(all);
    expect(list().every((item) => /Puma/.test(item.textContent ?? ''))).toBe(true);
    // Matches keep their number in the full list.
    expect(list().some((item) => (item as HTMLLIElement).value > list().length)).toBe(true);
    await user.click(within(tips).getByRole('button', { name: 'One at a Time' }));
    expect(within(tips).getByText('Did you know...')).toBeTruthy();
    await user.click(within(tips).getByRole('checkbox', { name: 'Show tips at startup' }));
    expect(localStorage.getItem('designer-map:tips-at-startup')).toBe('off');
    await user.click(within(tips).getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog', { name: 'Tip of the Day' })).toBeNull();
    cleanup();
    render(<App />);
    expect(screen.queryByRole('dialog', { name: 'Tip of the Day' })).toBeNull();
    // The Start menu still opens it.
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Tip of the Day' }));
    expect(screen.getByRole('dialog', { name: 'Tip of the Day' })).toBeTruthy();
  });
});

describe('React app graph integration', () => {
  it('persists the collaboration toggle independently from career lines', async () => {
    localStorage.setItem('designer-map:show-collaborations', 'off');
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await openStart(user);
    expect(screen.getByRole<HTMLInputElement>('checkbox', { name: 'Show collaboration lines' }).checked).toBe(false);
    expect(graph.setShowCollaborations).toHaveBeenLastCalledWith(false);
    await user.click(screen.getByRole('checkbox', { name: 'Show collaboration lines' }));
    expect(graph.setShowCollaborations).toHaveBeenLastCalledWith(true);
    expect(localStorage.getItem('designer-map:show-collaborations')).toBe('on');
    expect(screen.getByRole<HTMLInputElement>('checkbox', { name: 'Show move lines' }).checked).toBe(true);
    expect(mocks.instances).toHaveLength(1);
  });

  it('finds business leaders and reveals their career houses', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await user.type(screen.getByRole('combobox', { name: 'Find:' }), 'elliott.hill');
    await user.click(screen.getByRole('option', { name: 'Elliott Hill leader' }));
    expect(screen.getByRole('heading', { name: 'Elliott Hill' })).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'designer', id: 'elliottHill' }, true);
  });

  it('finds a brand by its normalized historical name and reveals its founder profile', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await user.type(screen.getByRole('combobox', { name: 'Find:' }), ' g.STAR / raw ');
    await user.click(screen.getByRole('option', { name: 'G-STAR house' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'gStar' }, true);
    const founder = document.querySelector('.identity [data-select="designer:josVanTilburg"]');
    expect(founder).toBeTruthy();
    await user.click(founder!);
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'designer', id: 'josVanTilburg' }, true);
    expect(screen.getByRole('heading', { name: 'Jos van Tilburg' })).toBeTruthy();
  });

  it('reveals group brands when opening a group from search or a brand profile', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await user.type(screen.getByRole('combobox', { name: 'Find:' }), 'WHP Global');
    await user.click(screen.getByRole('option', { name: 'WHP Global group' }));
    expect(screen.getByRole('heading', { name: 'WHP Global' })).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'group', id: GroupId.WHPGlobal }, true);
    await user.click(within(screen.getByRole('dialog', { name: 'WHP Global' })).getByRole('link', { name: 'Marc Jacobs' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'marcJacobs' }, true);
    await user.click(within(screen.getByRole('dialog', { name: 'Marc Jacobs' })).getByRole('link', { name: 'WHP Global' }));
    expect(screen.getByRole('heading', { name: 'WHP Global' })).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'group', id: GroupId.WHPGlobal }, true);
  });

  it('preserves search, tag filters, year filtering, and the graph instance across UI updates', async () => {
    const user = userEvent.setup();
    const view = render(<StrictMode><App /></StrictMode>);
    expect(mocks.instances).toHaveLength(2);
    expect(mocks.instances[0]!.destroy).toHaveBeenCalledOnce();
    const graph = mocks.instances[1]!;
    await user.type(screen.getByRole('combobox', { name: 'Find:' }), 'dior');
    await user.click(screen.getByRole('option', { name: 'Dior house' }));
    expect(screen.getByRole('heading', { name: 'Dior' })).toBeTruthy();
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    await user.click(screen.getByRole('button', { name: 'Bags' }));
    expect(screen.getByRole('button', { name: 'Remove Bags from Product' })).toBeTruthy();
    const ids = graph.setHouseFilter.mock.lastCall?.[0] as Set<string>;
    expect(ids.has('dior')).toBe(true);
    expect(ids.has('rimowa')).toBe(false);
    openYear();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '1940' } });
    expect(screen.queryByRole('dialog', { name: 'Dior' })).toBeNull();
    expect(graph.setYear).toHaveBeenLastCalledWith(1940);
    expect(graph.select).toHaveBeenLastCalledWith(null, false);
    await user.click(screen.getByRole('button', { name: 'Clear All' }));
    openYear();
    expect(screen.getByRole<HTMLInputElement>('slider').value).toBe('1940');
    expect(graph.setHouseFilter).toHaveBeenLastCalledWith(undefined);
    expect(mocks.instances).toHaveLength(2);
    view.unmount();
    expect(graph.destroy).toHaveBeenCalledOnce();
  });

  it('preserves move-line persistence and map expansion through both toolbar and context menu', async () => {
    localStorage.setItem('designer-map:show-lines', 'off');
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await openStart(user);
    expect(screen.getByRole<HTMLInputElement>('checkbox', { name: 'Show move lines' }).checked).toBe(false);
    expect(graph.setShowMoves).toHaveBeenLastCalledWith(false);
    await user.click(screen.getByRole('checkbox', { name: 'Show move lines' }));
    expect(graph.setShowMoves).toHaveBeenLastCalledWith(true);
    expect(localStorage.getItem('designer-map:show-lines')).toBe('on');
    await user.click(screen.getByRole('button', { name: 'Expand all' }));
    expect(graph.setAllExpanded).toHaveBeenLastCalledWith(true);
    expect(screen.queryByRole('dialog', { name: 'Start menu' })).toBeNull();
    await openStart(user);
    expect(screen.getByRole('button', { name: 'Collapse all' }).getAttribute('aria-pressed')).toBe('true');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Start menu' })).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Start' }));
    fireEvent.contextMenu(document.getElementById('graph')!, { clientX: 100, clientY: 100 });
    await user.click(screen.getByRole('menuitem', { name: 'Collapse All' }));
    expect(graph.setAllExpanded).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.keyDown(document.getElementById('graph')!, { key: 'F10', shiftKey: true });
    expect(screen.getByRole('menu')).toBeTruthy();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(document.getElementById('graph'));
  });

  it('searches from the taskbar, suggesting only once the user types, and sets the year from the clock', async () => {
    const user = userEvent.setup();
    render(<App />);
    const taskbar = within(document.querySelector<HTMLElement>('.taskbar')!);
    const find = taskbar.getByRole('combobox');
    await user.click(find);
    expect(find.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('option')).toBeNull();
    await user.type(find, 'dio');
    expect(find.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('option', { name: 'Dior house' })).toBeTruthy();
    await user.clear(find);
    expect(screen.queryByRole('option')).toBeNull();
    // The clock opens the year slider; a set year shows beside the time.
    expect(screen.queryByRole('slider')).toBeNull();
    await user.click(taskbar.getByRole('button', { name: /Year: all years/ }));
    fireEvent.change(within(screen.getByRole('dialog', { name: 'Year' })).getByRole('slider'), { target: { value: '1990' } });
    expect(taskbar.getByRole('button', { name: /Year: 1990/ }).textContent).toContain('1990');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Year' })).toBeNull();
  });

  it('opens brands from the Explorer address bar with Go, Enter or its drop-down', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    const bar = within(screen.getByRole('search'));
    const address = bar.getByRole('combobox', { name: 'Find on map' });
    // Go opens the best match, exact names first.
    await user.type(address, 'dior');
    await user.keyboard('{Escape}');
    await user.click(bar.getByRole('button', { name: 'Go' }));
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect((address as HTMLInputElement).value).toBe('Dior');
    // The arrow lists every item, even with text in the box; picking one opens it.
    await user.click(bar.getByRole('button', { name: 'Show all' }));
    expect(address.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getAllByRole('option').length).toBeGreaterThan(10);
    await user.click(bar.getByRole('button', { name: 'Show all' }));
    expect(address.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens the Spreadsheet, whose filters leave the map alone', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Spreadsheet' }));
    const sheet = screen.getByRole('dialog', { name: 'Spreadsheet - Designer Map.xls' });
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Spreadsheet - Designer Map.xls' })).toBeTruthy();
    const filterCalls = graph.setHouseFilter.mock.calls.length;
    await user.click(within(sheet).getByRole('button', { name: 'Filter Market' }));
    await user.click(screen.getByRole('option', { name: 'High Luxury' }));
    expect(within(sheet).getByRole('status').textContent).toMatch(/records found/);
    expect(graph.setHouseFilter.mock.calls.length).toBe(filterCalls);
    expect(screen.queryByRole('group', { name: 'Selected Filters' })).toBeNull();
    // Maximize (or View ▸ Full Screen) fills the map area; Restore puts it back.
    await user.click(within(sheet).getByRole('button', { name: 'Maximize Spreadsheet - Designer Map.xls' }));
    expect(sheet.className).toContain('maximized');
    await user.click(within(sheet).getByRole('menuitem', { name: 'View' }));
    expect(screen.getByRole('menuitemcheckbox', { name: 'Full Screen' }).getAttribute('aria-checked')).toBe('true');
    await user.keyboard('{Escape}');
    await user.click(within(sheet).getByRole('button', { name: 'Restore Spreadsheet - Designer Map.xls' }));
    expect(sheet.className).not.toContain('maximized');
    localStorage.clear();
  });

  it('puts the map in its own window that minimizes, maximizes, closes and reopens', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:map-window');
    render(<App />);
    const map = document.getElementById('map-window')!;
    const taskbar = document.querySelector<HTMLElement>('.taskbar')!;
    const task = () => within(taskbar).queryByRole('button', { name: 'Explorer' });
    expect(within(map).getByText('Explorer')).toBeTruthy();
    // Minimize: hidden, and the taskbar button restores it.
    await user.click(within(map).getByRole('button', { name: 'Minimize' }));
    expect(map.getAttribute('aria-hidden')).toBe('true');
    await user.click(task()!);
    expect(map.hasAttribute('aria-hidden')).toBe(false);
    // Maximize fills the desktop and is remembered; the button becomes Restore.
    await user.click(within(map).getByRole('button', { name: 'Maximize' }));
    expect(document.querySelector('.desktop')!.classList.contains('map-maximized')).toBe(true);
    expect(localStorage.getItem('designer-map:map-window')).toBe('maximized');
    await user.click(within(map).getByRole('button', { name: 'Restore' }));
    expect(document.querySelector('.desktop')!.classList.contains('map-maximized')).toBe(false);
    // Close removes the taskbar button; the desktop icon reopens it.
    await user.click(within(map).getByRole('button', { name: 'Close' }));
    expect(task()).toBeNull();
    await user.click(screen.getByTitle('Open Explorer (drag to move)'));
    expect(map.hasAttribute('aria-hidden')).toBe(false);
    // Windows live on the desktop beside the map: opening one leaves a minimized map minimized.
    await user.click(within(map).getByRole('button', { name: 'Minimize' }));
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Statistics' }));
    const stats = screen.getByRole('dialog', { name: 'Statistics' });
    expect(map.getAttribute('aria-hidden')).toBe('true');
    expect(stats.parentElement).toBe(map.parentElement);
    expect(map.contains(stats)).toBe(false);
    // Quick Launch, between Start and Search, opens the same shortcuts as the desktop icons.
    const quickLaunch = within(within(taskbar).getByRole('toolbar', { name: 'Quick Launch' }));
    expect(quickLaunch.getAllByRole('button').map((button) => button.getAttribute('aria-label')))
      .toEqual(['Launch My Computer', 'Launch Explorer', 'Launch Recycle Bin', 'Launch Statistics', 'Launch Spreadsheet', 'Launch Settings', 'Launch Notepad', 'Launch Find Brands', 'Launch Trivia']);
    await user.click(quickLaunch.getByRole('button', { name: 'Launch Explorer' }));
    expect(map.hasAttribute('aria-hidden')).toBe(false);
    await user.click(quickLaunch.getByRole('button', { name: 'Launch Recycle Bin' }));
    expect(screen.getByRole('dialog', { name: 'Recycle Bin' })).toBeTruthy();
    localStorage.removeItem('designer-map:map-window');
  });

  it('moves and resizes the map window on the desktop, remembering its rect', async () => {
    localStorage.removeItem('designer-map:map-window-rect');
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1000);
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(600);
    try {
      render(<App />);
      const map = document.getElementById('map-window')!;
      const rect = () => [map.style.left, map.style.top, map.style.width, map.style.height];
      // By default it sits right of the desktop icon column.
      expect(rect()).toEqual(['96px', '12px', '892px', '576px']);
      const titleBar = screen.getByLabelText('Move Explorer window');
      fireEvent.pointerDown(titleBar, { button: 0, clientX: 500, clientY: 20, pointerId: 1 });
      fireEvent.pointerMove(titleBar, { clientX: 400, clientY: 20, pointerId: 1 });
      fireEvent.pointerUp(titleBar, { pointerId: 1 });
      expect(rect()).toEqual(['0px', '12px', '892px', '576px']);
      const grip = screen.getByRole('separator', { name: 'Resize Explorer' });
      fireEvent.pointerDown(grip, { button: 0, clientX: 890, clientY: 580, pointerId: 1 });
      fireEvent.pointerMove(grip, { clientX: 490, clientY: 280, pointerId: 1 });
      fireEvent.pointerUp(grip, { pointerId: 1 });
      expect(rect()).toEqual(['0px', '12px', '492px', '276px']);
      expect(JSON.parse(localStorage.getItem('designer-map:map-window-rect')!)).toEqual({ x: 0, y: 12, width: 492, height: 276 });
      // Maximized fills the desktop area, without a grip.
      await userEvent.setup().click(within(map).getByRole('button', { name: 'Maximize' }));
      expect(rect()).toEqual(['0px', '0px', '1000px', '600px']);
      expect(within(map).queryByRole('separator')).toBeNull();
      await userEvent.setup().click(within(map).getByRole('button', { name: 'Restore' }));
      expect(rect()).toEqual(['0px', '12px', '492px', '276px']);
    } finally {
      width.mockRestore(); height.mockRestore();
      localStorage.removeItem('designer-map:map-window-rect');
      localStorage.removeItem('designer-map:map-window');
    }
  });

  it('gives desktop icons a Win98 right-click menu with selection', async () => {
    const user = userEvent.setup();
    render(<App />);
    const icon = screen.getByTitle('Open Settings (drag to move)');
    await user.pointer({ keys: '[MouseRight]', target: icon });
    const menu = screen.getByRole('menu', { name: 'Icon Actions' });
    expect(icon.classList.contains('selected')).toBe(true);
    await user.click(within(menu).getByRole('menuitem', { name: 'Select All' }));
    expect(screen.getByTitle('Open Recycle Bin (drag to move)').classList.contains('selected')).toBe(true);
    await user.pointer({ keys: '[MouseRight]', target: icon });
    await user.click(within(screen.getByRole('menu', { name: 'Icon Actions' })).getByRole('menuitem', { name: 'Open' }));
    // Open on a multiple selection opens every selected icon, as in Win98.
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: 'Statistics' })).toBeTruthy();
  });

  it('switches the map to night colours from Settings, and remembers it', async () => {
    const user = userEvent.setup();
    localStorage.removeItem('designer-map:map-theme');
    const { unmount } = render(<App />);
    const graph = mocks.instances.at(-1)!;
    expect(graph.setNight).toHaveBeenLastCalledWith(false);
    await user.click(screen.getByTitle('Open Settings (drag to move)'));
    const settings = screen.getByRole('dialog', { name: 'Settings' });
    await settingsTab(user, 'Appearance');
    await user.click(within(settings).getByRole('radio', { name: 'Night' }));
    expect(graph.setNight).toHaveBeenLastCalledWith(true);
    expect(localStorage.getItem('designer-map:map-theme')).toBe('night');
    // Text size scales the map labels and, through --text-zoom, the window contents.
    await settingsTab(user, 'Accessibility');
    await user.selectOptions(within(settings).getByRole('combobox', { name: 'Font size:' }), 'large');
    expect(graph.setTextScale).toHaveBeenLastCalledWith(1.25);
    expect(document.documentElement.style.getPropertyValue('--text-zoom')).toBe('1.25');
    expect(localStorage.getItem('designer-map:text-size')).toBe('large');
    await user.selectOptions(within(settings).getByRole('combobox', { name: 'Font size:' }), 'normal');
    // The Settings checkboxes drive the same options as the Start menu.
    await settingsTab(user, 'Connections');
    await user.click(within(settings).getByRole('checkbox', { name: 'Show move lines' }));
    expect(graph.setShowMoves).toHaveBeenLastCalledWith(false);
    await user.click(within(settings).getByRole('checkbox', { name: 'Show move lines' }));
    await settingsTab(user, 'Appearance');
    await user.click(within(settings).getByRole('radio', { name: 'Day' }));
    expect(graph.setNight).toHaveBeenLastCalledWith(false);
    await user.click(within(settings).getByRole('radio', { name: 'Night' }));
    // Display preferences live only in Settings, not the Start menu.
    await openStart(user);
    const start = screen.getByRole('dialog', { name: 'Start menu' });
    for (const name of ['Night', 'Origin', 'On map']) expect(within(start).queryByRole('radio', { name })).toBeNull();
    unmount();
    render(<App />);
    expect(mocks.instances.at(-1)!.setNight).toHaveBeenLastCalledWith(true);
    localStorage.removeItem('designer-map:map-theme');
  });

  it('opens one Statistics window from the Start menu, following the filters', async () => {
    const user = userEvent.setup();
    render(<App />);
    const graph = mocks.instances[0]!;
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Statistics' }));
    const stats = screen.getByRole('dialog', { name: 'Statistics' });
    expect(within(stats).getByRole('table', { name: 'Brands by market positioning' })).toBeTruthy();
    expect(within(stats).getByText('For every brand on the map.')).toBeTruthy();
    expect(within(document.querySelector<HTMLElement>('.taskbar')!).getByRole('button', { name: 'Statistics' })).toBeTruthy();
    // Opening it again focuses the same window; names in it open their windows.
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Statistics' }));
    expect(screen.getAllByRole('dialog', { name: 'Statistics' })).toHaveLength(1);
    await user.click(screen.getByTitle('Open Statistics (drag to move)'));
    expect(screen.getAllByRole('dialog', { name: 'Statistics' })).toHaveLength(1);
    await user.click(within(stats).getByRole('tab', { name: 'Brands & places' }));
    const countries = within(stats).getByRole('table', { name: 'Main brands by country' });
    await user.click(within(countries).getAllByRole('link')[0]!);
    expect(screen.getAllByRole('dialog').length).toBeGreaterThan(1);
    await user.click(within(stats).getByRole('tab', { name: 'People' }));
    const directors = within(screen.getByRole('dialog', { name: 'Statistics' })).getByRole('table', { name: 'Brands by number of creative directors' });
    await user.click(within(directors).getAllByRole('link')[0]!);
    expect(graph.select).toHaveBeenLastCalledWith(expect.objectContaining({ kind: 'house' }), true);
    openYear();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '1900' } });
    expect(within(screen.getByRole('dialog', { name: 'Statistics' })).getByText('For brands founded by 1900.')).toBeTruthy();
  });

  it('leaves retailer collaborations out of the collaboration and pairing tables when unchecked, and remembers it', async () => {
    const user = userEvent.setup();
    const { collaborations, houses } = await import('./data');
    const { BrandCategory } = await import('./data/tags');
    const retailers = new Set(Object.values(houses).filter((house) => house.tags.brandCategory.includes(BrandCategory.Retailer)).map((house) => house.name));
    expect(retailers.size).toBeGreaterThan(0);
    render(<App />);
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Statistics' }));
    const stats = screen.getByRole('dialog', { name: 'Statistics' });
    const table = (name: string) => within(stats).getByRole('table', { name });
    const releaseTotal = () => within(table('Brands by number of collaborations')).getAllByRole('row').slice(1)
      .reduce((sum, row) => sum + Number((row as HTMLTableRowElement).cells[2]!.textContent!.replace(/,/g, '')), 0);
    const pairBrands = () => within(table('Brand pairs with the most collaborations')).getAllByRole('link').map((link) => link.textContent!);
    const tab = (name: string) => user.click(within(stats).getByRole('tab', { name }));
    await tab('Connections');
    const pairsBefore = table('Brand pairs with the most collaborations').textContent;
    await tab('Collaborations');
    const before = releaseTotal();
    const toggle = (id: string) => stats.querySelector<HTMLInputElement>(`#stats-retailer-${id}`)!;
    expect(toggle('collabs').checked && toggle('pairs').checked).toBe(true);
    await user.click(toggle('collabs'));
    // The overview total and the pairings table keep every release; the ranking drops retailer releases.
    expect(releaseTotal()).toBeLessThan(before);
    expect(localStorage.getItem('designer-map:stats-retailer-collabs')).toBe('off');
    await tab('Overview');
    expect(within(stats).getByText(collaborations.length.toLocaleString())).toBeTruthy();
    await tab('Connections');
    expect(table('Brand pairs with the most collaborations').textContent).toBe(pairsBefore);
    await user.click(toggle('pairs'));
    expect(pairBrands().some((name) => retailers.has(name))).toBe(false);
    expect(localStorage.getItem('designer-map:stats-retailer-pairs')).toBe('off');
  });

  it('ranks diverse collaborators, with adjustable measures and a partner breakdown', async () => {
    const user = userEvent.setup();
    render(<App />);
    await openStart(user);
    await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'Statistics' }));
    const stats = within(screen.getByRole('dialog', { name: 'Statistics' }));
    await user.click(stats.getByRole('tab', { name: 'Collaborations' }));
    const table = () => within(stats.getByRole('table', { name: 'Brands with the most diverse collaborations' }));
    const before = table().getAllByRole('link').map((link) => link.textContent);
    expect(before).toHaveLength(10);
    await user.click(stats.getByRole('checkbox', { name: 'Categories' }));
    await user.click(stats.getByRole('checkbox', { name: 'Market positions' }));
    // The last measure can't be unticked.
    expect((stats.getByRole('checkbox', { name: 'Countries' }) as HTMLInputElement).disabled).toBe(true);
    expect(localStorage.getItem('designer-map:stats-diverse-include')).toBe('country');
    await user.click(stats.getByRole('radio', { name: 'Number reached' }));
    expect(localStorage.getItem('designer-map:stats-diverse-mode')).toBe('reach');
    expect(table().getAllByRole('link').map((link) => link.textContent)).not.toEqual(before);
    const arrow = table().getAllByRole('button', { name: /^Partner breakdown/ })[0]!;
    await user.click(arrow);
    expect(arrow.getAttribute('aria-expanded')).toBe('true');
    expect(table().getByText('Market positions')).toBeTruthy();
  });

  it('opens a shared link\'s brand and year, and keeps the address bar in step', () => {
    history.replaceState(null, '', '/#brand=dior&year=1990');
    render(<App />);
    const graph = mocks.instances[0]!;
    expect(graph.select).toHaveBeenLastCalledWith({ kind: 'house', id: 'dior' }, true);
    expect(graph.setYear).toHaveBeenLastCalledWith(1990);
    expect(screen.getByRole('dialog', { name: 'Dior' })).toBeTruthy();
    expect(location.hash).toBe('#brand=dior&year=1990');
    openYear();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '2000' } });
    expect(location.hash).toBe('#brand=dior&year=2000');
  });

  it('opens the Recycle Bin of ended brands from its desktop icon, and the What\'s Missing report in development', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByTitle('Open Recycle Bin (drag to move)'));
    const bin = screen.getByRole('dialog', { name: 'Recycle Bin' });
    // A Win98 folder: the ended brands are file icons, newest deletion first.
    const files = within(within(bin).getByRole('list', { name: 'Ended brands' })).getAllByRole('button');
    expect(files.length).toBeGreaterThan(5);
    expect(within(bin).getByText(`${files.length.toLocaleString()} objects`)).toBeTruthy();
    // Details has Win98's Name / Original Location / Date Deleted columns, in the same order.
    await user.click(within(bin).getByRole('combobox', { name: 'View' }));
    await user.click(screen.getByRole('option', { name: 'Details' }));
    const table = within(bin).getByRole('table', { name: 'Ended brands' });
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['Name', 'Original Location', 'Date Deleted ▼']);
    const ended = within(table).getAllByRole('row').slice(1);
    expect(ended.map((row) => within(row).getAllByRole('cell')[0]!.textContent)).toEqual(files.map((file) => file.textContent));
    const years = ended.map((row) => Number(row.lastElementChild!.textContent));
    expect(years).toEqual([...years].sort((a, b) => b - a));
    await user.click(within(table).getByRole('button', { name: 'Name' }));
    const names = within(table).getAllByRole('row').slice(1).map((row) => within(row).getAllByRole('cell')[0]!.textContent!);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })));
    await user.click(within(bin).getByRole('combobox', { name: 'View' }));
    await user.click(screen.getByRole('option', { name: 'Large Icons' }));
    await openStart(user);
    await user.click(screen.getByRole('button', { name: "What's Missing" }));
    expect(within(screen.getByRole('dialog', { name: "What's Missing" })).getByRole('button', { name: /^No founder \(\d+\)$/ })).toBeTruthy();
  });

  it('plays and stops the timeline and cleans up playback and clock timers on unmount', () => {
    vi.useFakeTimers();
    const view = render(<StrictMode><App /></StrictMode>);
    openYear();
    const slider = screen.getByRole<HTMLInputElement>('slider');
    fireEvent.click(screen.getByRole('button', { name: '▶ Play' }));
    act(() => { vi.advanceTimersByTime(150); });
    expect(slider.value).toBe(slider.min);
    fireEvent.click(screen.getByRole('button', { name: '■ Stop' }));
    const stopped = slider.value;
    act(() => { vi.advanceTimersByTime(450); });
    expect(slider.value).toBe(stopped);
    fireEvent.click(screen.getByRole('button', { name: '▶ Play' }));
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
    expect(mocks.instances.every((graph) => graph.destroy.mock.calls.length === 1)).toBe(true);
  });
});


it('changes the map connection filter without rebuilding the graph', async () => {
  const user = userEvent.setup();
  render(<App />);
  const graph = mocks.instances[0]!;
  await openStart(user);
  await user.click(screen.getByRole('radio', { name: 'Collaborations only' }));
  expect(graph.setConnectionFilter).toHaveBeenLastCalledWith('collaborations');
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Collaborations only' }).checked).toBe(true);
  await user.click(screen.getByRole('radio', { name: 'Designers only' }));
  expect(graph.setConnectionFilter).toHaveBeenLastCalledWith('designers');
  expect(mocks.instances).toHaveLength(1);
});
