// @vitest-environment jsdom
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CollectionTag, matchesHouseFilters, type HouseFilters } from '../data/tags';
import { ActiveFilters } from './filters';
import { FindBrandsContent } from './find-brands';
import { SearchBox, matchingItems } from './listbox';
import { PanelContent, type Selection } from './panel';
import { ContextMenu } from './context-menu';
import { getHouse, GroupId, houses } from '../data';
import { StatisticsContent } from './statistics';
import { searchItems } from './search-items';
import { SuperlativesSection } from './stats-superlatives';

afterEach(cleanup);

describe('React interface interactions', () => {
  it('opens brand sections by default, toggles them independently, and expands a newly selected brand', async () => {
    const user = userEvent.setup();
    const view = render(<PanelContent selection={{ kind: 'house', id: 'dior' }} onSelect={() => {}} onTag={() => {}} />);
    for (const name of ['Description', /^Creative directors \(\d+\)$/, /Collaboration history/, 'Tags']) {
      const toggle = screen.getByRole('button', { name });
      const section = toggle.closest('fieldset')!;
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
      expect(within(section).queryAllByRole('table').length + within(section).queryAllByRole('paragraph').length + within(section).queryAllByRole('button').length).toBeGreaterThan(1);
      toggle.focus();
      await user.keyboard('{Enter}');
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(within(section).queryByRole('table')).toBeNull();
      expect(within(section).queryByRole('paragraph')).toBeNull();
      expect(within(section).getAllByRole('button')).toEqual([toggle]);
      await user.click(toggle);
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
      await user.click(toggle);
    }
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'chanel' }} onSelect={() => {}} onTag={() => {}} />);
    for (const name of ['Description', /^Creative directors \(\d+\)$/, /Collaboration history/, 'Tags']) {
      expect(screen.getByRole('button', { name }).getAttribute('aria-expanded')).toBe('true');
    }
  });
  it('shows a confirmed end or current pause beside the founding year and omits it for active brands', () => {
    const view = render(<PanelContent selection={{ kind: 'house', id: 'christopherKane' }} onSelect={() => {}} onTag={() => {}} />);
    const row = screen.getByRole('row', { name: /Founded:\s*2006\s*\|\s*Ended:\s*2023/ });
    expect(row.textContent).toMatch(/Founded:\s*2006\s*\|\s*Ended:\s*2023/);
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'astridAndersen' }} onSelect={() => {}} onTag={() => {}} />);
    expect(screen.getByRole('row', { name: /Founded:\s*2010\s*\|\s*Ended:\s*2021/ })).toBeTruthy();
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'crocs' }} onSelect={() => {}} onTag={() => {}} />);
    expect(screen.getByRole('row', { name: 'Founded: 2002' })).toBeTruthy();
    expect(screen.queryByText('Ended:')).toBeNull();
  });

  it('shows dated collaboration history and clickable partners without source links', async () => {
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'house', id: 'fragmentDesign' });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={() => {}} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    const history = screen.getByText(/^Collaboration history \(\d+ \| Unique: \d+\)$/).closest('fieldset')!;
    expect(within(history).queryByRole('link', { name: /Source/ })).toBeNull();
    expect(within(history).queryByRole('columnheader', { name: 'Collection' })).toBeNull();
    const nikeRow = within(history).getAllByRole('row').find((row) =>
      within(row).queryByRole('link', { name: 'Sacai' }) && within(row).queryByRole('link', { name: 'Nike' }) && within(row).getAllByRole('link').length === 3)!;
    expect(within(nikeRow).getByRole('cell', { name: '2021' })).toBeTruthy();
    const search = within(nikeRow).getByRole('link', { name: 'Search' });
    const url = new URL(search.getAttribute('href')!);
    expect(url.origin).toBe('https://www.google.com');
    expect(url.searchParams.get('q')).toBe(`${getHouse('fragmentDesign')!.name} x Nike x Sacai 2021`);
    expect(search.getAttribute('target')).toBe('_blank');
    expect(within(nikeRow).getByRole('link', { name: 'Nike' })).toBeTruthy();
    await user.click(within(nikeRow).getByRole('link', { name: 'Sacai' }));
    expect(screen.getByRole('heading', { name: 'Sacai' })).toBeTruthy();
  });

  it('shows a dated history of moves and ownership changes', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<PanelContent selection={{ kind: 'house', id: 'reebok' }} onSelect={onSelect} onTag={() => {}} />);
    const history = screen.getByRole('group', { name: /History/ });
    const rows = within(history).getAllByRole('row').slice(1).map((row) => row.textContent);
    expect(rows[0]).toBe('1958Founded in Bolton, UK');
    expect(rows).toContain('2016Moved to Boston, USA');
    expect(rows.indexOf('2016Moved to Boston, USA')).toBeLessThan(rows.findIndex((row) => row?.includes('2022')));
    expect(screen.getByRole('row', { name: 'Origin: Bolton, UK' })).toBeTruthy();
    await user.click(within(history).getByRole('link', { name: /Authentic/ }));
    expect(onSelect).toHaveBeenLastCalledWith({ kind: 'group', id: 'authenticBrands' }, true);
  });

  it('limits collaboration history to the selected year', () => {
    const view = render(<PanelContent selection={{ kind: 'house', id: 'fragmentDesign' }} year={2005} onSelect={() => {}} onTag={() => {}} />);
    expect(screen.getByText('No collaborations recorded through 2005.')).toBeTruthy();
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'fragmentDesign' }} year={2020} onSelect={() => {}} onTag={() => {}} />);
    const heading2020 = screen.getByText(/^Collaboration history \(\d+ \| Unique: \d+\)$/);
    const count2020 = Number(heading2020.textContent!.match(/\d+/)![0]);
    const history = heading2020.closest('fieldset')!;
    expect(within(history).getByRole('link', { name: 'Visvim' })).toBeTruthy();
    expect(within(history).getByRole('link', { name: 'Red Wing Shoes' })).toBeTruthy();
    expect(within(history).getByRole('link', { name: 'Carhartt WIP' })).toBeTruthy();
    expect(within(history).getByRole('link', { name: 'Kangol' })).toBeTruthy();
    expect(within(history).getAllByRole('link', { name: 'Off-White' }).length).toBeGreaterThan(0);
    // The 2021 sacai × Nike release stays hidden until its year.
    const sacaiNikeRow = (scope: HTMLElement) => within(scope).queryAllByRole('row').find((row) =>
      within(row).queryByRole('link', { name: 'Sacai' }) && within(row).queryByRole('link', { name: 'Nike' }) && within(row).queryAllByRole('link').length === 3);
    expect(sacaiNikeRow(history)).toBeUndefined();
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'fragmentDesign' }} year={2021} onSelect={() => {}} onTag={() => {}} />);
    const heading2021 = screen.getByText(/^Collaboration history \(\d+ \| Unique: \d+\)$/);
    expect(Number(heading2021.textContent!.match(/\d+/)![0])).toBeGreaterThan(count2020);
    expect(sacaiNikeRow(document.body)).toBeTruthy();
  });

  it('heads collaboration history with total releases and unique partnerships', () => {
    render(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} onSelect={() => {}} onTag={() => {}} />);
    const heading = screen.getByText(/^Collaboration history \(\d+ \| Unique: \d+\)$/);
    const [total, unique] = heading.textContent!.match(/\d+/g)!.map(Number);
    const history = heading.closest('fieldset')!;
    expect(unique).toBe(within(history).getAllByRole('row').length - 1);
    expect(total).toBeGreaterThan(unique!);
  });

  it('finds collaborations by brand or year', async () => {
    const user = userEvent.setup();
    render(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} onSelect={() => {}} onTag={() => {}} />);
    const history = within(screen.getByRole('group', { name: /Collaboration history/ }));
    const find = history.getByRole('textbox', { name: 'Find a collaboration' });
    await user.type(find, 'adidas');
    expect(history.getAllByRole('row')).toHaveLength(2);
    await user.clear(find);
    await user.type(find, '2019');
    for (const row of history.getAllByRole('row').slice(1)) expect(within(row).getAllByRole('cell')[0]!.textContent).toBe('2019');
    await user.clear(find);
    await user.type(find, 'zzzz');
    expect(history.getByText('No collaborations match.')).toBeTruthy();
  });

  it('charts collaborations per year and filters the list to a clicked year', async () => {
    const user = userEvent.setup();
    const view = render(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} year={2021} onSelect={() => {}} onTag={() => {}} />);
    const chart = within(screen.getByRole('group', { name: /^Human Made collaborations per year/ }));
    const columns = chart.getAllByRole('button').map((column) => column.getAttribute('aria-label')!);
    const total = Number(screen.getByText(/^Collaboration history/).textContent!.match(/\d+/)![0]);
    expect(columns.reduce((sum, label) => sum + Number(label.match(/: (\d+)/)![1]), 0)).toBe(total);
    const history = within(screen.getByRole('group', { name: /^Collaboration history/ }));
    const all = history.getAllByRole('row').length;
    const column = chart.getByRole('button', { name: /^2019:/ });
    await user.click(column);
    expect(column.getAttribute('aria-pressed')).toBe('true');
    expect(history.getByRole<HTMLInputElement>('textbox', { name: 'Find a collaboration' }).value).toBe('2019');
    for (const row of history.getAllByRole('row').slice(1)) expect(within(row).getAllByRole('cell')[0]!.textContent).toBe('2019');
    await user.click(column);
    expect(history.getAllByRole('row')).toHaveLength(all);
    view.unmount();
  });

  it('consolidates repeat partners and searches the chosen release year', async () => {
    const user = userEvent.setup();
    render(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} onSelect={() => {}} onTag={() => {}} />);
    const history = screen.getByRole('group', { name: /Collaboration history/ });
    expect(within(history).getAllByRole('link', { name: 'Adidas' })).toHaveLength(1);
    const row = within(history).getByRole('link', { name: 'Adidas' }).closest('tr')!;
    const years = within(row).getByRole('combobox');
    expect(years.textContent).toBe('2022');
    await user.click(years);
    await user.click(screen.getByRole('option', { name: '2019' }));
    const search = within(row).getByRole('link', { name: 'Search' });
    expect(new URL(search.getAttribute('href')!).searchParams.get('q')).toBe('Human Made x Adidas 2019');
  });

  it('removes future years from consolidated rows and resets an unavailable selected year', async () => {
    const user = userEvent.setup();
    const view = render(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} year={2021} onSelect={() => {}} onTag={() => {}} />);
    const history = screen.getByRole('group', { name: /Collaboration history/ });
    const row = within(history).getByRole('link', { name: 'Adidas' }).closest('tr')!;
    await user.click(within(row).getByRole('combobox'));
    await user.click(screen.getByRole('option', { name: '2021' }));
    view.rerender(<PanelContent selection={{ kind: 'house', id: 'humanMade' }} year={2020} onSelect={() => {}} onTag={() => {}} />);
    await user.click(within(row).getByRole('combobox'));
    expect(screen.queryByRole('option', { name: '2021' })).toBeNull();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).toBeNull();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(within(row).getByRole('combobox').textContent).toBe('2019');
    await user.keyboard('{Home}{Enter}');
    expect(new URL(within(row).getByRole('link', { name: 'Search' }).getAttribute('href')!).searchParams.get('q')).toBe('Human Made x Adidas 2020');
  });

  it('navigates from a parent house to its labels and back', async () => {
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'house', id: 'ralphLauren' });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={() => {}} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    const labels = screen.getByRole('group', { name: 'Labels (6)' });
    await user.click(within(labels).getByRole('link', { name: 'Polo Ralph Lauren' }));
    const parent = screen.getByRole('row', { name: 'Label of: Ralph Lauren' });
    await user.click(within(parent).getByRole('link', { name: 'Ralph Lauren' }));
    expect(screen.getByRole('group', { name: 'Labels (6)' })).toBeTruthy();
  });

  it('filters from Find Brands, shows option counts, removes individual chips and clears all', async () => {
    const user = userEvent.setup();
    function Harness() {
      const [value, setValue] = useState<HouseFilters>({});
      const visible = houses.filter((house) => matchesHouseFilters(house.tags, value));
      return <><FindBrandsContent filters={value} onFilters={setValue} year={2100} minYear={1800} maxYear={2100} onYear={() => {}} playing={false} onPlay={() => {}}
        visibleHouses={visible} showLines onShowLines={() => {}} showCollaborations onShowCollaborations={() => {}} connectionFilter="all" onConnectionFilter={() => {}}
        onSelect={() => {}} onShowOnMap={() => {}} onShowBrands={() => {}} onCopyLink={() => {}} />
        <ActiveFilters value={value} onChange={setValue} count={visible.length} total={houses.length} /></>;
    }
    render(<Harness />);
    expect(screen.queryByRole('group', { name: 'Selected Filters' })).toBeNull();
    const collections = screen.getByRole('group', { name: 'Collections' });
    const menswear = houses.filter((house) => house.tags.collections.includes(CollectionTag.Menswear)).length;
    expect(within(collections).getByText(`(${menswear.toLocaleString()})`)).toBeTruthy();
    await user.click(within(collections).getByLabelText(/^Menswear/));
    await user.click(within(collections).getByLabelText(/^Womenswear/));
    expect(within(collections).getByLabelText<HTMLInputElement>(/^Menswear/).checked).toBe(true);
    expect(screen.getByText('Collections (2)')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Tags (2)' })).toBeTruthy();
    // All of these: only unisex brands, both tags at once.
    await user.click(within(collections).getByLabelText('All of these'));
    const unisex = houses.filter((house) => house.tags.collections.includes(CollectionTag.Menswear) && house.tags.collections.includes(CollectionTag.Womenswear)).length;
    expect(screen.getAllByText(`${unisex.toLocaleString()} of ${houses.length.toLocaleString()} brands`).length).toBeGreaterThan(0);
    await user.click(within(screen.getByRole('group', { name: 'Product' })).getByLabelText(/^Bags/));
    await user.click(screen.getByRole('button', { name: 'Remove Menswear from Collections' }));
    expect(within(collections).getByLabelText<HTMLInputElement>(/^Menswear/).checked).toBe(false);
    expect(screen.getByRole('button', { name: 'Remove Womenswear from Collections' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Remove Bags from Product' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Clear All' }));
    expect(screen.queryByRole('group', { name: 'Selected Filters' })).toBeNull();
    expect(screen.getByRole<HTMLButtonElement>('button', { name: 'New Search' }).disabled).toBe(true);
  });

  it('preserves accent-insensitive search ordering and keyboard selection', async () => {
    const items = [
      { label: 'Maison Chloé', value: 'other', hint: 'house' },
      { label: 'Chloé', value: 'chloe', hint: 'house' },
      { label: 'Chanel', value: 'chanel', hint: 'house' },
    ];
    expect(matchingItems(items, 'chloe').map((item) => item.value)).toEqual(['other', 'chloe']);
    const onPick = vi.fn();
    function Harness() {
      const [query, setQuery] = useState('');
      return <SearchBox items={items} value={query} onChange={setQuery} onPick={onPick} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    await user.type(screen.getByRole('combobox'), 'chloe');
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onPick).toHaveBeenCalledWith(items[1]);
    expect(screen.getByRole<HTMLInputElement>('combobox').value).toBe('Chloé');
    expect(screen.getByRole('combobox').getAttribute('aria-expanded')).toBe('false');
  });

  it('ignores punctuation, whitespace and case across house, designer and group searches', () => {
    const items = [
      { label: 'G-STAR', aliases: ['G-Star RAW'], hint: 'house', value: 'gStar' },
      { label: 'H&M', hint: 'house', value: 'hm' },
      { label: '99%IS-', hint: 'house', value: '99is' },
      { label: 'Ryan O’Connor', hint: 'designer', value: 'ryan' },
      { label: 'LVMH Moët Hennessy–Louis Vuitton', hint: 'group', value: 'lvmh' },
      { label: 'Chanel', hint: 'house', value: 'chanel' },
    ];
    for (const query of ['gstar', 'G STAR', 'g-star raw', 'gstarraw', ' G . S_T/A—R\tR A W ']) {
      expect(matchingItems(items, query).map((item) => item.value), query).toEqual(['gStar']);
    }
    for (const punctuation of ['-', '–', '—', '.', ',', ':', ';', "'", '’', '“', '/', '\\', '_', '&', '%', '+', '!', '?', '(', ')', '[', ']', '{', '}', '@', '#', '$', '^', '*', '=', '|', '~', '`', '<', '>']) {
      expect(matchingItems(items, `G${punctuation}STAR`).map((item) => item.value), punctuation).toEqual(['gStar']);
    }
    expect(matchingItems(items, 'h m').map((item) => item.value)).toEqual(['hm', 'lvmh']);
    expect(matchingItems(items, '99is').map((item) => item.value)).toEqual(['99is']);
    expect(matchingItems(items, "RYAN O'CONNOR").map((item) => item.value)).toEqual(['ryan']);
    expect(matchingItems(items, 'moethennessylouisvuitton').map((item) => item.value)).toEqual(['lvmh']);
    expect(matchingItems(items, 'nothing like this')).toEqual([]);
    expect(matchingItems(items, '---', 2)).toEqual(items.slice(0, 2));
  });

  it('finds brands despite a typo, after every exact, prefix and contained match', () => {
    const first = (query: string) => matchingItems(searchItems, query)[0]?.value;
    expect(first('Balenciga')).toEqual({ kind: 'house', id: 'balenciaga' });
    expect(first('Givency')).toEqual({ kind: 'house', id: 'givenchy' });
    // The group and the house share this name.
    expect(matchingItems(searchItems, 'Comme des Garsons')[0]?.label).toBe('Comme des Garçons');
    expect(first('Margiella')).toEqual({ kind: 'house', id: 'maisonMargiela' });
    // A real match is never pushed down by a near miss, and short queries stay exact.
    const items = [{ label: 'Stussy', value: 'typo' }, { label: 'Stusy Club', value: 'real' }];
    expect(matchingItems(items, 'stusy').map((item) => item.value)).toEqual(['real', 'typo']);
    expect(matchingItems([{ label: 'Bape', value: 'x' }], 'bap e')).toEqual(matchingItems([{ label: 'Bape', value: 'x' }], 'bape'));
    expect(matchingItems([{ label: 'Dior', value: 'x' }], 'dirr')).toEqual([]);
  });

  it('navigates from each linked co-founder in the house identity to their profile', async () => {
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'house', id: 'clarks' });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={() => {}} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    const founderRow = screen.getByRole('row', { name: 'Founder: Cyrus Clark, James Clark' });
    expect(within(founderRow).getByRole('link', { name: 'Cyrus Clark' })).toBeTruthy();
    await user.click(within(founderRow).getByRole('link', { name: 'James Clark' }));
    expect(screen.getByRole('heading', { name: 'James Clark' })).toBeTruthy();
    await user.click(screen.getByRole('link', { name: 'Clarks' }));
    expect(screen.getByRole('heading', { name: 'Clarks' })).toBeTruthy();
  });

  it('navigates house → group → house through React links and dispatches clickable tags', async () => {
    const onTag = vi.fn();
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'house', id: 'moncler' });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={onTag} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole('link', { name: 'Moncler Group' }));
    expect(screen.getByRole('heading', { name: 'Moncler Group' })).toBeTruthy();
    await user.click(screen.getByRole('link', { name: 'Stone Island' }));
    expect(screen.getByRole('heading', { name: 'Stone Island' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Outerwear' }));
    expect(onTag).toHaveBeenCalledWith('product', 'outerwear');
    expect(document.querySelector(`[data-select="group:${GroupId.Moncler}"]`)).toBeTruthy();
  });

  it('shows sportswear executives in business leadership and opens their profiles', async () => {
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'house', id: 'nike' });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={() => {}} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    const business = screen.getByText('Business leadership', { selector: 'legend' }).closest('fieldset')!;
    expect(within(business).getByRole('columnheader', { name: 'Leader' })).toBeTruthy();
    expect(within(business).getByRole('link', { name: 'Mark Parker' })).toBeTruthy();
    const creative = screen.getByRole('button', { name: /^Creative directors \(\d+\)$/ }).closest('fieldset')!;
    expect(within(creative).queryByRole('link', { name: 'Elliott Hill' })).toBeNull();
    await user.click(within(business).getByRole('link', { name: 'Elliott Hill' }));
    expect(screen.getByRole('heading', { name: 'Elliott Hill' })).toBeTruthy();
    expect(screen.getByText('CEO (President and CEO)')).toBeTruthy();
  });

  it('separates owned brands from regional relationships and links both directions', async () => {
    function Harness() {
      const [selection, setSelection] = useState<Selection>({ kind: 'group', id: GroupId.TSI });
      return <PanelContent selection={selection} onSelect={setSelection} onTag={() => {}} />;
    }
    const user = userEvent.setup();
    render(<Harness />);
    const ownership = screen.getByText(/^Current Brands in This Map/).closest('fieldset')!;
    expect(within(ownership).getByRole('link', { name: 'Margaret Howell' })).toBeTruthy();
    expect(within(ownership).getByRole('link', { name: 'Sugar Cane' })).toBeTruthy();
    expect(within(ownership).queryByRole('link', { name: 'Alpha Industries' })).toBeNull();
    const regional = screen.getByText('Regional Relationships (6)').closest('fieldset')!;
    await user.click(within(regional).getByRole('link', { name: 'Alpha Industries' }));
    expect(screen.getByRole('heading', { name: 'Alpha Industries' })).toBeTruthy();
    expect(screen.getByText(/Japan · Licensing and distribution/)).toBeTruthy();
    expect(screen.queryByRole('columnheader', { name: 'Group:' })).toBeNull();
    await user.click(screen.getByRole('link', { name: 'TSI Holdings' }));
    expect(screen.getByRole('heading', { name: 'TSI Holdings' })).toBeTruthy();
  });

  it('uses React logo fallback when an image fails', () => {
    render(<PanelContent selection={{ kind: 'house', id: 'dior' }} onSelect={() => {}} onTag={() => {}} />);
    const logo = screen.getByRole<HTMLImageElement>('img');
    expect(logo.classList.contains('has-logo')).toBe(true);
    fireEvent.error(logo);
    expect(logo.classList.contains('has-logo')).toBe(false);
    expect(logo.style.cssText).toBe('');
  });

  it('supports context-menu keyboard actions, escape, and outside dismissal', async () => {
    const expand = vi.fn(), collapse = vi.fn(), close = vi.fn();
    const user = userEvent.setup();
    render(<ContextMenu x={20} y={30} onClose={close} actions={[{ label: 'Expand All', run: expand }, { label: 'Collapse All', run: collapse }]} />);
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Expand All' }));
    await user.keyboard('{ArrowDown}{Enter}');
    expect(collapse).toHaveBeenCalledOnce();
    expect(close).toHaveBeenCalledWith(true);
    await user.keyboard('{Escape}');
    expect(close).toHaveBeenCalledWith(true);
    fireEvent.pointerDown(document.body);
    expect(close).toHaveBeenCalledWith();
  });

  it('flips the Most collaborations sort to low to high on a second click', async () => {
    const user = userEvent.setup();
    render(<StatisticsContent visibleHouses={Object.values(houses)} year={Infinity} filtered={false} onSelect={() => {}} onOpenPlace={() => {}} />);
    await user.click(screen.getByRole('tab', { name: 'Collaborations' }));
    const table = () => screen.getByRole('table', { name: /^Brands by number of (collaborations|distinct partner brands)$/ });
    const column = (index: number) => within(table()).getAllByRole('row').slice(1)
      .map((row) => Number(within(row).getAllByRole('cell')[index]!.textContent!.replace(/,/g, '')));
    const sorted = (values: number[], ascending: boolean) => values.every((value, i) => i === 0 || (ascending ? values[i - 1]! <= value : values[i - 1]! >= value));
    for (const [name, index] of [['Releases', 2], ['Partners', 3]] as const) {
      const button = () => within(table()).getByRole('button', { name: new RegExp(`^${name}`) });
      if (name === 'Partners') await user.click(button());
      expect(button().closest('th')!.getAttribute('aria-sort')).toBe('descending');
      expect(sorted(column(index), false)).toBe(true);
      await user.click(button());
      expect(button().closest('th')!.getAttribute('aria-sort')).toBe('ascending');
      expect(sorted(column(index), true)).toBe(true);
      expect(column(index)[0]).toBeGreaterThan(0);
      await user.click(button());
      expect(button().closest('th')!.getAttribute('aria-sort')).toBe('descending');
    }
  });

  it('shows superlatives as cards with the winning place', () => {
    render(<SuperlativesSection houses={houses.filter((house) => !house.parentHouse)} onSelect={() => {}} onOpenPlace={() => {}} />);
    const cards = within(screen.getByRole('list', { name: 'Superlatives by city' })).getAllByRole('listitem');
    expect(cards.length).toBeGreaterThan(3);
    expect(cards.map((card) => card.textContent).some((text) => text!.startsWith('Most '))).toBe(true);
  });
});
