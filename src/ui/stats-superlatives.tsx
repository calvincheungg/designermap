import { Fragment, useMemo } from 'react';
import { countryNames, type CountryCode } from '../data';
import type { House } from '../types';
import { mapLocationForCity } from '../graph/locations';
import { EntityLink, PlaceLink, ProfileSection, type Actions } from './panel';
import { tagLabel } from './labels';
import { Choice, useRememberedChoice } from './stats-shared';
import { superlatives, type Superlative } from './stats-data';
import { liftText as times, type TraitGroup } from './place-traits';

const PLACES = ['city', 'country'] as const;
const PLACE_NAMES = { city: 'City', country: 'Country' } as const;
/** Example brands named on a card. */
const EXAMPLES = 3;

const percent = (share: number) => `${Math.round(share * 100)}%`;

/** The multiplier the lift bar fills at; higher lifts (and "only here") fill it completely. */
const LIFT_SCALE_MAX = 20;
/** Gridlines on the lift bar's log scale. */
const LIFT_TICKS = [2, 5, 10] as const;
const liftPosition = (lift: number) => Math.min(1, Math.max(0, Math.log(lift) / Math.log(LIFT_SCALE_MAX)));

/**
 * How many times as common a tag is here as elsewhere, on a fixed ×1–×20 log scale with ticks at ×2, ×5 and ×10.
 * Past the tag's ceiling (`1 ÷` its share elsewhere) the track is hatched: no place could reach there, so a common
 * tag's short bar can still be near its limit.
 */
function LiftBar({ lift, ceiling }: { lift: number; ceiling: number }) {
  const cap = ceiling < LIFT_SCALE_MAX ? liftPosition(ceiling) : undefined;
  return <span className={`stats-lift-bar${lift >= LIFT_SCALE_MAX ? ' over' : ''}`} role="img"
    aria-label={`${times(lift)} as common as elsewhere${cap === undefined ? '' : `, of at most ${times(ceiling)}`}`}>
    {cap !== undefined && <span className="stats-lift-cap" style={{ left: `${cap * 100}%` }} />}
    <span className="stats-lift-fill" style={{ width: `${liftPosition(lift) * 100}%` }} />
    {LIFT_TICKS.map((tick) => <span key={tick} className="stats-lift-tick" style={{ left: `${liftPosition(tick) * 100}%` }} />)}
  </span>;
}

const SUPERLATIVE_KINDS = ['aesthetic', 'brandCategory', 'product'] as const;
type SuperlativeKind = typeof SUPERLATIVE_KINDS[number];
const SUPERLATIVE_NAMES: Record<SuperlativeKind, string> = { aesthetic: 'Aesthetic', brandCategory: 'Category', product: 'Product' };
/** Groups each choice covers: Collections (Couture) joins Category. */
const SUPERLATIVE_GROUPS: Record<SuperlativeKind, readonly TraitGroup[]> = { aesthetic: ['aesthetic'], brandCategory: ['brandCategory', 'collections'], product: ['product'] };
/** Fewest main brands a place needs to win; small places otherwise sweep on 100% of five brands. */
const SUPERLATIVE_MIN = [5, 10, 20, 50] as const;

/** "Most Romantic city" for an aesthetic; "Top Couture city" for anything else. */
const superlativeTitle = (row: Superlative, by: 'city' | 'country') =>
  row.group === 'aesthetic' ? `Most ${tagLabel(row.value)} ${by}` : `Top ${tagLabel(row.value)} ${by}`;

/** Fun superlatives: for each tag, the place where it is most common (by a confident share, so small places need a real lead). */
export function SuperlativesSection({ houses, onOpenPlace, onSelect }: { houses: readonly House[] } & Partial<Pick<Actions, 'onOpenPlace' | 'onSelect'>>) {
  const [by, setBy] = useRememberedChoice<'city' | 'country'>('designer-map:stats-superlatives-by', PLACES, 'city');
  const [kind, setKind] = useRememberedChoice<SuperlativeKind>('designer-map:stats-superlatives-kind', SUPERLATIVE_KINDS, 'aesthetic');
  const [min, setMin] = useRememberedChoice<number>('designer-map:stats-superlatives-min', SUPERLATIVE_MIN, 10);
  const rows = useMemo(() => SUPERLATIVE_GROUPS[kind].flatMap((group) => superlatives(houses, by, min, group))
    .sort((a, b) => b.lift - a.lift || a.value.localeCompare(b.value)), [houses, by, kind, min]);
  const placeName = (place: string) => by === 'country' ? countryNames[place as CountryCode] : place;
  const placeLink = (place: string) => <PlaceLink place={by === 'country' ? { kind: 'country', id: place as CountryCode } : { kind: 'city', id: mapLocationForCity(place) }}
    onOpenPlace={onOpenPlace}>{placeName(place)}</PlaceLink>;
  return <ProfileSection title="Superlatives">
    <div className="field-row stats-limit">
      <Choice text="By" label="Crown each" values={PLACES} value={by} onChange={setBy} names={PLACE_NAMES} />
      <Choice text="Tags" label="Superlatives for" values={SUPERLATIVE_KINDS} value={kind} onChange={setKind} names={SUPERLATIVE_NAMES} />
      <Choice text="Min. brands" label="Fewest main brands a place needs to win" values={SUPERLATIVE_MIN} value={min} onChange={setMin} />
    </div>
    <p className="hint">For each tag, the {by} with at least {min} brands where it is most common, counting how sure that share is, so a small {by} needs a clear lead. Strongest first.</p>
    {rows.length ? <ul className="stats-superlatives" aria-label={`Superlatives by ${by}`}>{rows.map((row) => <li key={`${row.group}:${row.value}`} className="stats-superlative">
      <span className="stats-superlative-title">{superlativeTitle(row, by)}</span>
      <span className="stats-superlative-place">{placeLink(row.place)}</span>
      <span className="stats-superlative-lift" title={`${row.houses.length} of ${row.n} brands (${percent(row.share)})`}>
        <LiftBar lift={row.lift} ceiling={row.ceiling} /><b>{times(row.lift)}</b></span>
      <span className="stats-superlative-detail">{percent(row.share)} of {row.n} brands{row.runnerUp && <>, then {placeLink(row.runnerUp.place)} ({percent(row.runnerUp.share)})</>}</span>
      <span className="stats-superlative-brands">{row.houses.slice(0, EXAMPLES).map((house, i) => <Fragment key={house.id}>{i > 0 && ', '}
        {onSelect ? <EntityLink kind="house" id={house.id} onSelect={onSelect}>{house.name}</EntityLink> : house.name}</Fragment>)}{row.houses.length > EXAMPLES && '…'}</span>
    </li>)}</ul> : <p className="hint">No {by} has a clear lead in any tag with these settings.</p>}
  </ProfileSection>;
}
