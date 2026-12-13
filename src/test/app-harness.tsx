/**
 * Shared set-up for the App integration tests (App*.test.tsx), split across
 * files so they run in parallel. Each file mocks the graph engine with
 *   vi.mock('./graph/graph', () => import('./test/app-harness').then((m) => m.graphModule));
 * and calls setupApp() once.
 */
import { afterEach, beforeAll, beforeEach, vi } from 'vitest';
import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import type userEvent from '@testing-library/user-event';
import type { GraphCallbacks } from '../graph/graph';
import { reloadBrandSets } from '../ui/brand-sets';
import { preloadWindows } from '../ui/lazy-window';

type Fn = ReturnType<typeof vi.fn>;
export const mocks = { instances: [] as {
  select: Fn; setHouseFilter: Fn; setCountryFocus: Fn; setYear: Fn; setShowMoves: Fn; setShowCollaborations: Fn; setConnectionFilter: Fn;
  setAllExpanded: Fn; fit: Fn; destroy: Fn; houseAt: Fn; showCities: Fn; setNight: Fn; setTextScale: Fn; setPulses: Fn;
  locationBox: Fn; restoreView: Fn;
}[] };

export const graphModule = {
  DesignerGraph: class {
    cy = { on: vi.fn(), off: vi.fn() };
    allExpanded = false;
    select = vi.fn();
    setHouseFilter = vi.fn();
    setCountryFocus = vi.fn();
    setYear = vi.fn();
    setShowMoves = vi.fn();
    setShowCollaborations = vi.fn();
    setConnectionFilter = vi.fn();
    setNight = vi.fn();
    setTextScale = vi.fn();
    setPulses = vi.fn();
    houseAt = vi.fn((): string | undefined => 'dior');
    fit = vi.fn();
    zoomBy = vi.fn();
    showBrands = vi.fn();
    picture = vi.fn(async () => new Blob(['png']));
    private open = new Set<string>();
    showCities = vi.fn((cities: string[]) => { for (const c of cities) this.open.add(c); this.callbacks.onExpandChange?.(this.open.size, 10, [...this.open]); });
    hideCities = vi.fn((cities: string[]) => { for (const c of cities) this.open.delete(c); this.callbacks.onExpandChange?.(this.open.size, 10, [...this.open]); });
    viewState = vi.fn(() => ({ zoom: 2, x: 100, y: 50, open: ['Paris'] }));
    restoreView = vi.fn();
    locationBox = vi.fn((): { left: number; top: number; right: number; bottom: number } | undefined => undefined);
    refreshStyle = vi.fn();
    destroy = vi.fn();
    setAllExpanded = vi.fn((open: boolean) => {
      this.allExpanded = open;
      this.callbacks.onExpandChange?.(open ? 10 : 0, 10, []);
    });
    constructor(_host: HTMLElement, private callbacks: GraphCallbacks) { mocks.instances.push(this); }
  },
};

type User = ReturnType<typeof userEvent.setup>;
export const openStart = (user: User) => user.click(screen.getByRole('button', { name: 'Start' }));
/** Settings' options are in tabs. */
export const settingsTab = (user: User, name: string) =>
  user.click(within(screen.getByRole('dialog', { name: 'Settings' })).getByRole('tab', { name }));
/** My Computer starts closed; the Start menu opens it. */
export const openComputer = async (user: User) => {
  await openStart(user);
  await user.click(within(screen.getByRole('dialog', { name: 'Start menu' })).getByRole('button', { name: 'My Computer' }));
};
/** The year slider lives in the taskbar clock's pop-up. */
export const openYear = () => {
  if (!screen.queryByRole('slider')) fireEvent.click(screen.getByRole('button', { name: /Year:/ }));
};

/** The hooks every App test file shares. */
export function setupApp() {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
    reloadBrandSets();
    // Share links write the view into the URL hash; start each test from a plain URL.
    history.replaceState(null, '', '/');
    mocks.instances.length = 0;
    vi.useRealTimers();
  });
  // Windows download separately; have them ready, as they are once the map is up.
  beforeAll(async () => { await preloadWindows(); });
  // Tip of the Day opens on a fresh visit; the tests start from a bare desktop (see 'Tip of the Day').
  beforeEach(() => { localStorage.setItem('designer-map:tips-at-startup', 'off'); });
}
