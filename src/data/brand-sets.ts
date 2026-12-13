import type { HouseId } from './houses';

/**
 * Built-in brand sets: hand-picked editorial groupings a user can apply as a map
 * filter (Find Brands ▸ Sets). They are not tags and say nothing about the brands
 * themselves. Users can edit or delete them in their browser and restore them later
 * (ui/brand-sets.ts); their own sets live only in localStorage.
 * List main houses rather than every diffusion label.
 */
export interface BrandSetData { readonly name: string; readonly houses: readonly HouseId[] }

export const defaultBrandSets = {
  archive: {
    name: 'Archive',
    houses: ['numberNine', 'helmutLang', 'yohjiYamamoto', 'rafSimonsLabel', 'undercover', 'commeDesGarcons', 'maisonMargiela',
      'isseyMiyake', 'jeanPaulGaultier', 'junyaWatanabe', 'carolChristianPoell', 'rickOwens', 'annDemeulemeester', 'hystericGlamour',
      'theSoloist', 'vivienneWestwood', 'jilSander', 'julius', 'kapital', 'prada'],
  },
  gorpcore: {
    name: 'Gorpcore',
    houses: ['arcteryx', 'arcteryxVeilance', 'salomon', 'acronym', 'theNorthFace', 'patagonia', 'hoka', 'snowPeak', 'andWander',
      'gramicci', 'montbell', 'goldwin', 'nanamica', 'roa', 'satisfy', 'klattermusen', 'mammut', 'hikingPatrol', 'cayl', 'norrona',
      'haglofs', 'merrell', 'whiteMountaineering', 'gr10k', 'postArchiveFaction', 'columbia', 'keen', 'teva', 'oakley'],
  },
  japaneseAvantGarde: {
    name: 'Japanese Avant-Garde',
    houses: ['commeDesGarcons', 'yohjiYamamoto', 'isseyMiyake', 'junyaWatanabe', 'undercover', 'sacai', 'kolor', 'numberNine',
      'theSoloist', 'kapital', 'visvim', 'needles'],
  },
  antwerpSchool: {
    name: 'Antwerp School',
    houses: ['annDemeulemeester', 'driesVanNoten', 'walterVanBeirendonck', 'dirkVanSaene', 'marinaYeeLabel', 'maisonMargiela'],
  },
  quietLuxury: {
    name: 'Quiet Luxury',
    houses: ['theRow', 'loroPiana', 'brunelloCucinelli', 'hermes', 'bottegaVeneta', 'khaite', 'toteme', 'zegna', 'lemaire',
      'phoebePhiloLabel', 'jilSander', 'auralee'],
  },
  streetwear: {
    name: 'Streetwear',
    houses: ['supreme', 'stussy', 'palace', 'bape', 'kith', 'fearOfGod', 'aimeLeonDore', 'noah', 'carharttWip', 'humanMade',
      'neighborhood', 'wtaps', 'fragmentDesign', 'cavEmpt', 'aColdWall'],
  },
  scandinavianMinimalism: {
    name: 'Scandinavian Minimalism',
    houses: ['acneStudios', 'ourLegacy', 'toteme', 'filippaK', 'cos', 'arket', 'norseProjects'],
  },
} as const satisfies Record<string, BrandSetData>;
