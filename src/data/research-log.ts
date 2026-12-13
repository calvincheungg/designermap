import type { HouseId } from './houses';

/**
 * Research bookkeeping only: which brands have had a full collaboration search
 * (see "Collaboration-only lookups" in docs/brand-research.md). It tells
 * later searches where they can stop. The site reads it in one place: Statistics'
 * Rising and cooling lists only fully searched brands (ui/stats-data.ts).
 *
 * Hypebeast archives list newest first, so a repeat search only needs to crawl
 * back to `date`, then run the cheap neutral and reverse-lookup searches again.
 */
export interface CollabSearch {
  /** Day the search finished, YYYY-MM-DD. */
  date: string;
  /** False when the archive crawl stopped before its last page. */
  complete: boolean;
  /** Last Hypebeast archive page read, when recorded (the resume point if incomplete). */
  lastPage?: number;
  /** Oldest article year the crawl reached, when recorded. */
  oldestYear?: number;
  /** The brand has no Hypebeast archive; only web searches were run. */
  noArchive?: true;
}

// Entries without lastPage/oldestYear were backfilled from git history.
export const collabSearches = {
  // No /brands/ archive; crawled /tags/aape.
  aape: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2012 },
  aarikka: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/aaron-esh.
  aaronEshLabel: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/a-a-spectrum.
  aaSpectrum: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/abercrombie-fitch.
  abercrombieFitch: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/above-the-clouds.
  aboveTheClouds: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2020 },
  abuJaniSandeepKhosla: { date: '2026-12-07', complete: true, noArchive: true },
  acmeDeLaVie: { date: '2026-12-02', complete: true, noArchive: true },
  acneStudios: { date: '2026-11-26', complete: true, lastPage: 27, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/a-cold-wall.
  aColdWall: { date: '2026-11-24', complete: true, lastPage: 30, oldestYear: 2015 },
  acronym: { date: '2026-11-26', complete: true, lastPage: 20, oldestYear: 2007 },
  actN1: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/adam-et-rope.
  adamEtRope: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/adapture.
  adapture: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  aderError: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2017 },
  aDiciannoveventitre: { date: '2026-12-02', complete: true, noArchive: true },
  adidas: { date: '2026-11-19', complete: true, lastPage: 815, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/adidem-asterisks.
  adidemAsterisks: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  // /brands/ pages don't paginate; crawled /tags/adieu, plus the brand's own news page.
  adieu: { date: '2026-11-20', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/adish.
  adish: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  adolfoDominguez: { date: '2026-12-08', complete: true, noArchive: true },
  adrianaDegreas: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/adsum.
  adsum: { date: '2026-11-26', complete: true, lastPage: 4, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/advisory-board-crystals.
  advisoryBoardCrystals: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/aeropostale.
  aeropostale: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  // /brands/ pages don't paginate; crawled /tags/afew.
  afew: { date: '2026-11-19', complete: true, lastPage: 5, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/affliction.
  affliction: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  // No /brands/ archive; crawled /tags/affxwrks.
  affxwrks: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/afield-out.
  afieldOut: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2019 },
  aftur: { date: '2026-12-12', complete: true, noArchive: true },
  afVandevorst: { date: '2026-11-25', complete: true, noArchive: true },
  agathaRuizDeLaPrada: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/agent-provocateur.
  agentProvocateur: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/agi-and-sam.
  agiAndSam: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/ag-jeans.
  agJeans: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2022 },
  agnesB: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2008 },
  agnona: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/agolde.
  agolde: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  agris: { date: '2026-12-02', complete: true, noArchive: true },
  aguaBendita: { date: '2026-12-07', complete: true, noArchive: true },
  aguaDeCoco: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ahluwalia.
  ahluwalia: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2019 },
  aigle: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2014 },
  aimeLeonDore: { date: '2026-11-24', complete: true, lastPage: 18, oldestYear: 2014 },
  airwalk: { date: '2026-11-19', complete: true, lastPage: 3, oldestYear: 2009 },
  aje: { date: '2026-12-08', complete: true, noArchive: true },
  akikoaoki: { date: '2026-12-02', complete: true, noArchive: true },
  aKindOfGuise: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2011 },
  akris: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/a-la-garconne.
  aLaGarconne: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/alaia.
  alaia: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2024 },
  alainpaul: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/alan-crocetti.
  alanCrocetti: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/a-lange-sohne.
  aLangeSohne: { date: '2026-12-07', complete: true, lastPage: 5, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/alanui.
  alanui: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  albertaFerretti: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/alden.
  alden: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/aldo.
  aldo: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  alexanderMcQueen: { date: '2026-12-01', complete: true, lastPage: 21, oldestYear: 2007 },
  alexanderWang: { date: '2026-11-26', complete: true, lastPage: 19, oldestYear: 2009 },
  alexandraMoura: { date: '2026-12-08', complete: true, noArchive: true },
  alexandreBirman: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/alexandre-herchcovitch.
  alexandreHerchcovitch: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2012 },
  alexandreVauthier: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/alexis-mabille.
  alexisMabille: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/alice-hollywood.
  aliceHollywood: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2026 },
  aliceOlivia: { date: '2026-12-08', complete: true, noArchive: true },
  alife: { date: '2026-11-18', complete: true, lastPage: 20, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/allbirds.
  allbirds: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/all-blues.
  allBlues: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/allen-edmonds.
  allenEdmonds: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  allSaints: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/alltimers.
  alltimers: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2015 },
  almostGods: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/aloha-army.
  alohaArmy: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/alo-yoga.
  aloYoga: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  alpha60: { date: '2026-12-02', complete: true, noArchive: true },
  alphaIndustries: { date: '2026-11-18', complete: true, lastPage: 15, oldestYear: 2008 },
  // /brands/ pages don't paginate; crawled /tags/alpinestars.
  alpinestars: { date: '2026-11-22', complete: true, lastPage: 2, oldestYear: 2009 },
  altitudeSports: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/altra.
  altra: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  altuzarra: { date: '2026-12-08', complete: true, noArchive: true },
  alyx: { date: '2026-11-24', complete: true, lastPage: 13, oldestYear: 2016 },
  // /brands/ pages redirect; crawled /tags/a-ma-maniere.
  aMaManiere: { date: '2026-11-20', complete: true, lastPage: 13, oldestYear: 2014 },
  amandaWakeley: { date: '2026-12-02', complete: true, noArchive: true },
  ambush: { date: '2026-11-24', complete: true, lastPage: 27, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/american-apparel.
  americanApparel: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/american-eagle.
  americanEagle: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  americanGiant: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ami.
  amiParis: { date: '2026-11-29', complete: true, lastPage: 8, oldestYear: 2011 },
  amiri: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2017 },
  amirSlama: { date: '2026-12-08', complete: true, noArchive: true },
  amitAggarwal: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/amomento.
  amomento: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  anamikaKhanna: { date: '2026-12-07', complete: true, noArchive: true },
  anatomica: { date: '2026-12-01', complete: true, noArchive: true },
  and1: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2015 },
  andersenAndersen: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/andersson-bell.
  anderssonBell: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2020 },
  andiata: { date: '2026-12-12', complete: true, noArchive: true },
  andreadamo: { date: '2026-12-02', complete: true, noArchive: true },
  andreaIyamah: { date: '2026-12-08', complete: true, noArchive: true },
  andWander: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/angel-chen.
  angelChen: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  animale: { date: '2026-12-07', complete: true, noArchive: true },
  anineBing: { date: '2026-12-08', complete: true, noArchive: true },
  anitaDongre: { date: '2026-12-07', complete: true, noArchive: true },
  annaSui: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2010 },
  annDemeulemeester: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2009 },
  anneBarge: { date: '2026-12-08', complete: true, noArchive: true },
  anneFontaine: { date: '2026-12-02', complete: true, noArchive: true },
  anneKlein: { date: '2026-12-08', complete: true, noArchive: true },
  annms: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/anonymous-club.
  anonymousClub: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/another-aspect.
  anotherAspect: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/anrealage.
  anrealage: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  anta: { date: '2026-12-08', complete: true, lastPage: 6, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/anthony-vaccarello.
  anthonyVaccarelloLabel: { date: '2026-12-02', complete: true, lastPage: 8, oldestYear: 2016 },
  anthropologie: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/antihero.
  antiHero: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2014 },
  antiSocialSocialClub: { date: '2026-11-24', complete: true, lastPage: 18, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/antonia.
  antonia: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/antonio-berardi.
  antonioBerardi: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2022 },
  antonioBernardo: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/antonioli.
  antonioli: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/antonio-marras.
  antonioMarrasLabel: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2011 },
  antonyPrice: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/anya-hindmarch.
  anyaHindmarch: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  apc: { date: '2026-11-18', complete: true, lastPage: 33, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/a-poc-able-issey-miyake.
  apocAble: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  aPresse: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/aquascutum.
  aquascutum: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2016 },
  arcteryx: { date: '2026-11-25', complete: true, lastPage: 15, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/arcteryx-veilance.
  arcteryxVeilance: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2010 },
  ardene: { date: '2026-12-02', complete: true, noArchive: true },
  arela: { date: '2026-12-12', complete: true, noArchive: true },
  arezzo: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/aries.
  aries: { date: '2026-11-24', complete: true, lastPage: 9, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/aritzia.
  aritzia: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/arket.
  arket: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2017 },
  armani: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/armani-exchange.
  armaniExchange: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/armedangels.
  armedangels: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/armor-lux.
  armorLux: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2010 },
  // Crawled /tags/arte-antwerp.
  arteAntwerp: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2016 },
  // Crawled /tags/artful-dodger.
  artfulDodger: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2008 },
  arthurArbesser: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/artist-proof.
  artistProof: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2008 },
  arturoCalle: { date: '2026-12-08', complete: true, noArchive: true },
  asai: { date: '2026-12-02', complete: true, noArchive: true },
  ashiStudio: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ashya.
  ashya: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  asics: { date: '2026-11-18', complete: true, lastPage: 161, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/a-society.
  aSociety: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2022 },
  asos: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/aspesi.
  aspesi: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  // /brands/ pages redirect; crawled /tags/asphaltgold.
  asphaltgold: { date: '2026-11-20', complete: true, lastPage: 1, oldestYear: 2014 },
  astridAndersen: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2014 },
  atelierB: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/atelier-new-regime.
  atelierNewRegime: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  atelierNewYork: { date: '2026-12-02', complete: true, noArchive: true },
  atelierRougePekin: { date: '2026-12-02', complete: true, noArchive: true },
  atmos: { date: '2026-11-18', complete: true, lastPage: 45, oldestYear: 2007 },
  aton: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/attachment.
  attachment: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2012 },
  attisession: { date: '2026-12-02', complete: true, noArchive: true },
  audemarsPiguet: { date: '2026-12-07', complete: true, lastPage: 21, oldestYear: 2009 },
  // Crawled /tags/aupen.
  aupen: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2024 },
  auralee: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/avavav.
  avavav: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  avirex: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/avnier.
  avnier: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  avVattev: { date: '2026-12-02', complete: true, noArchive: true },
  awakeNy: { date: '2026-11-18', complete: true, lastPage: 18, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/away.
  away: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2018 },
  axelArigato: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2014 },
  ayres: { date: '2026-12-08', complete: true, noArchive: true },
  azzaro: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/babylon-la.
  babylonLa: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/baby-milo.
  babyMilo: { date: '2026-12-02', complete: true, lastPage: 12, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/bagjack.
  bagjack: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2007 },
  bait: { date: '2026-11-18', complete: true, lastPage: 17, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/baklava.
  baklava: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  balenciaga: { date: '2026-11-25', complete: true, lastPage: 79, oldestYear: 2009 },
  bally: { date: '2026-12-02', complete: true, noArchive: true },
  balmain: { date: '2026-11-30', complete: true, lastPage: 16, oldestYear: 2009 },
  bamfordWatchDepartment: { date: '2026-12-08', complete: true, lastPage: 10, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/banana-republic.
  bananaRepublic: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/bandit-running.
  banditRunning: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  bandOfOutsiders: { date: '2026-11-25', complete: true, lastPage: 11, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/bao-bao-issey-miyake.
  baoBao: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  bape: { date: '2026-11-22', complete: true, lastPage: 221, oldestYear: 2007 },
  baracuta: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  barbaraBui: { date: '2026-12-02', complete: true, noArchive: true },
  barbour: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/barena-venezia.
  barenaVenezia: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  // /brands/ pages don't paginate; crawled /tags/barneys-new-york.
  barneysNewYork: { date: '2026-11-19', complete: true, lastPage: 7, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/barragan.
  barragan: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2017 },
  barrie: { date: '2026-12-11', complete: true, noArchive: true },
  baSh: { date: '2026-12-01', complete: true, noArchive: true },
  bather: { date: '2026-12-02', complete: true, noArchive: true },
  bathu: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/batoner.
  batoner: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/battenwear.
  battenwear: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/baum-und-pferdgarten.
  baumUndPferdgarten: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  beams: { date: '2026-11-23', complete: true, lastPage: 61, oldestYear: 2007 },
  // Crawled /tags/beams-boy.
  beamsBoy: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/beams-couture.
  beamsCouture: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  beamsF: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/beams-future-archive.
  beamsFutureArchive: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/beams-golf.
  beamsGolf: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  beamsHeart: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/beams-japan.
  beamsJapan: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/beams-lights.
  beamsLights: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // Crawled /tags/beams-plus.
  beamsPlus: { date: '2026-11-24', complete: true, lastPage: 9, oldestYear: 2009 },
  // /brands/ page redirects; crawled /tags/beams-t.
  beamsT: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2008 },
  beaufille: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/beautiful-people.
  beautifulPeople: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  beautifulShoes: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/beauty-youth, plus three related tags and /tags/monkey-time.
  beautyAndYouth: { date: '2026-11-24', complete: true, lastPage: 16, oldestYear: 2008 },
  bebe: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bed-j-w-ford.
  bedJwFord: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  bedwinTheHeartbreakers: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2008 },
  beenTrill: { date: '2026-11-19', complete: true, lastPage: 5, oldestYear: 2012 },
  bellaFreud: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bell-ross.
  bellAndRoss: { date: '2026-12-07', complete: true, lastPage: 9, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/bellerose.
  bellerose: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/belstaff.
  belstaff: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2014 },
  benDeLisi: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/benetton.
  benetton: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  benitoFernandez: { date: '2026-12-08', complete: true, noArchive: true },
  benitoSantos: { date: '2026-12-07', complete: true, noArchive: true },
  bennyGoldLabel: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2007 },
  benSherman: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/bergdorf-goodman.
  bergdorfGoodman: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/berghaus.
  berghaus: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  berluti: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2012 },
  bershka: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bethany-williams.
  bethanyWilliams: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/better-gift-shop.
  betterGiftShop: { date: '2026-11-26', complete: true, lastPage: 4, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/bettter.
  bettter: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  bettyJackson: { date: '2026-12-02', complete: true, noArchive: true },
  bevza: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/beyond-closet.
  beyondCloset: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2010 },
  beyondTheVines: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bianca-chandon.
  biancaChandon: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/bianca-saunders.
  biancaSaundersLabel: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2018 },
  biba: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/dirk-bikkembergs.
  bikkembergs: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2017 },
  billabong: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2008 },
  billionaireBoysClub: { date: '2026-11-24', complete: true, lastPage: 40, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/billy-reid.
  billyReid: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/birds-of-condor.
  birdsOfCondor: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/birdwell.
  birdwell: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  birkenstock: { date: '2026-11-19', complete: true, lastPage: 14, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/bjorn-borg.
  bjornBorg: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/black-comme-des-garcons.
  blackCommeDesGarcons: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/black-diamond.
  blackDiamond: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/blackeyepatch.
  blackEyePatch: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2016 },
  blackmeans: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/black-scale.
  blackScale: { date: '2026-11-25', complete: true, lastPage: 16, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/black-scandal-yohji-yamamoto.
  blackScandalYohjiYamamoto: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/blackstock-weber.
  blackstockWeber: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2020 },
  blackyak: { date: '2026-12-02', complete: true, noArchive: true },
  blaest: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/blancpain.
  blancpain: { date: '2026-12-07', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/blankof.
  blankof: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  blends: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2009 },
  bless: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/blindness.
  blindness: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/bloomingdales.
  bloomingdales: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2014 },
  blueElephant: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bluemarble.
  bluemarble: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  bluenotes: { date: '2026-12-06', complete: true, noArchive: true },
  blumarine: { date: '2026-11-19', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/blundstone.
  blundstone: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  bluorng: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/blurhms.
  blurhms: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  bluScarpa: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bming-by-beams.
  bmingByBeams: { date: '2026-11-29', complete: true, lastPage: 1, oldestYear: 2018 },
  bode: { date: '2026-11-30', complete: true, lastPage: 7, oldestYear: 2018 },
  bodega: { date: '2026-11-24', complete: true, lastPage: 24, oldestYear: 2007 },
  bodice: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/body-of-work.
  bodyOfWork: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/bogey-boys.
  bogeyBoys: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  boggiMilano: { date: '2026-12-02', complete: true, noArchive: true },
  bogner: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bogs.
  bogs: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  bongo: { date: '2026-11-24', complete: true, noArchive: true },
  boodles: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/boohoo.
  boohoo: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  borisBidjanSaberi: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/born-x-raised.
  bornXRaised: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/bosideng.
  bosideng: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2014 },
  boss: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/both, plus the brand's own collaboration pages.
  bothParis: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2016 },
  bottegaVeneta: { date: '2026-12-01', complete: true, lastPage: 19, oldestYear: 2009 },
  botter: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/bouchra-jarrar.
  bouchraJarrar: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2017 },
  // /brands/ page redirects; crawled /tags/bounty-hunter.
  bountyHunter: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2007 },
  boyLondon: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/bpr-beams.
  bprBeams: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2025 },
  brainDead: { date: '2026-11-24', complete: true, lastPage: 28, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/brandy-melville.
  brandyMelville: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/breguet.
  breguet: { date: '2026-12-07', complete: true, lastPage: 3, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/breitling.
  breitling: { date: '2026-12-07', complete: true, lastPage: 10, oldestYear: 2007 },
  briefing: { date: '2026-11-24', complete: true, noArchive: true },
  brigitteTanaka: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/brioni.
  brioni: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/brixton.
  brixton: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/bronze56k.
  bronze56k: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2013 },
  brooks: { date: '2026-11-18', complete: true },
  // Also read the Fashion Press collab list.
  brooksBrothers: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/brother-vellies.
  brotherVellies: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/browns.
  browns: { date: '2026-12-02', complete: true, lastPage: 19, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/brunello-cucinelli.
  brunelloCucinelli: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  brunoMagli: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/brut.
  brut: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  // /brands/ pages don't paginate; crawled /tags/bstn, plus web searches.
  bstn: { date: '2026-11-19', complete: true, lastPage: 2, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/bstroy.
  bstroy: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/buccellati.
  buccellati: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  buckMason: { date: '2026-11-30', complete: true, noArchive: true },
  buffalo: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  bulgari: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/bulova.
  bulova: { date: '2026-12-12', complete: true, lastPage: 2, oldestYear: 2015 },
  burberry: { date: '2026-11-18', complete: true },
  burton: { date: '2026-11-23', complete: true, lastPage: 14, oldestYear: 2007 },
  buscemi: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/butter-goods.
  butterGoods: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/buzz-ricksons.
  buzzRicksons: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2017 },
  byblos: { date: '2026-12-08', complete: true, noArchive: true },
  byborre: { date: '2026-11-26', complete: true, lastPage: 4, oldestYear: 2014 },
  byWalid: { date: '2026-12-02', complete: true, noArchive: true },
  c2h4: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/cacharel.
  cacharel: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2013 },
  // /brands/ page redirects; crawled /tags/cactus-jack.
  cactusJack: { date: '2026-11-24', complete: true, lastPage: 18, oldestYear: 2018 },
  // Crawled /tags/cactus-plant-flea-market and /tags/cpfm (3 pages).
  cactusPlantFleaMarket: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2016 },
  cafeCostume: { date: '2026-12-12', complete: true, noArchive: true },
  calcaterra: { date: '2026-12-02', complete: true, noArchive: true },
  californiaArts: { date: '2026-12-02', complete: true, noArchive: true },
  callaghan: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/call-me-917.
  callMe917: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2015 },
  calvinKlein: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/camiel-fortgens.
  camielFortgens: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  camper: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/camperlab.
  camperlab: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2016 },
  // Crawled /tags/camp-high.
  campHigh: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2018 },
  canadaGoose: { date: '2026-11-18', complete: true, lastPage: 10, oldestYear: 2008 },
  canali: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/canoe-club.
  canoeClub: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // Crawled /tags/capsule; the generic tag is mostly unrelated capsule collections.
  capsule: { date: '2026-11-20', complete: true, lastPage: 4, oldestYear: 2009 },
  cardon: { date: '2026-12-08', complete: true, noArchive: true },
  carhartt: { date: '2026-11-26', complete: true, lastPage: 28, oldestYear: 2007 },
  carharttWip: { date: '2026-11-24', complete: true, lastPage: 39, oldestYear: 2011 },
  carlaFernandez: { date: '2026-12-07', complete: true, noArchive: true },
  carmenSteffens: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/carol-christian-poell.
  carolChristianPoell: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  carolinaHerrera: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/caroline-hu.
  carolineHu: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/carpet-company.
  carpetCompany: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  carrots: { date: '2026-11-18', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/carter-young.
  carterYoung: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  cartier: { date: '2026-12-01', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/caruso.
  caruso: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/carven.
  carven: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/casablanca.
  casablanca: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/casadei.
  casadei: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/casely-hayford.
  caselyHayford: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  caseyCasey: { date: '2026-12-01', complete: true, noArchive: true },
  casio: { date: '2026-12-07', complete: true, lastPage: 48, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/castaner.
  castaner: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2009 },
  catherineWalker: { date: '2026-12-02', complete: true, noArchive: true },
  cavalera: { date: '2026-12-08', complete: true, noArchive: true },
  cavEmpt: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/cayl.
  cayl: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/cdg.
  cdg: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2012 },
  // Crawled /tags/Comme-des-Garcons-Comme-des-Garcons.
  cdgCommeDesGarcons: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/comme-des-garcons-girl.
  cdgGirl: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/comme-des-garcons-homme.
  cdgHomme: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/comme-des-garcons-homme-deux.
  cdgHommeDeux: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/comme-des-garcons-homme-plus.
  cdgHommePlus: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/comme-des-garcons-parfums.
  cdgParfums: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/play-comme-des-garcons.
  cdgPlay: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2021 },
  cdgShirt: { date: '2026-11-19', complete: true, lastPage: 11, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/cecilie-bahnsen.
  cecilieBahnsen: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2022 },
  cedricCharlier: { date: '2026-12-01', complete: true, noArchive: true },
  // Crawled /tags/Celine.
  celine: { date: '2026-12-01', complete: true, lastPage: 13, oldestYear: 2008 },
  cerruti: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/cfcl.
  cfcl: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  champion: { date: '2026-11-18', complete: true },
  chanel: { date: '2026-11-30', complete: true, lastPage: 27, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/charles-de-vilmorin.
  charlesDeVilmorin: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/charles-jeffrey-loverboy.
  charlesJeffreyLoverboy: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2017 },
  charlesJourdan: { date: '2026-12-11', complete: true, noArchive: true },
  // Crawled /tags/charles-keith.
  charlesKeith: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/charlie-constantinou.
  charlieConstantinou: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  charlotteOlympia: { date: '2026-12-02', complete: true, noArchive: true },
  cheapMonday: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/chenpeng.
  chenPeng: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/cherry-los-angeles.
  cherryLosAngeles: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/chet-lo.
  chetLo: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  chicaca: { date: '2026-12-02', complete: true, noArchive: true },
  childrenOfTheDiscordance: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2019 },
  chippewa: { date: '2026-12-01', complete: true, noArchive: true },
  chloe: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/chopard.
  chopard: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/chopova-lowena.
  chopovaLowena: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  chowTaiFook: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/christian-cowan.
  christianCowan: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/christian-dada.
  christianDada: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/christian-lacroix.
  christianLacroix: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  christianLouboutin: { date: '2026-12-01', complete: true, lastPage: 10, oldestYear: 2010 },
  christianSiriano: { date: '2026-12-08', complete: true, noArchive: true },
  christianStone: { date: '2026-12-01', complete: true, noArchive: true },
  // Crawled /tags/christian-wijnants.
  christianWijnants: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2022 },
  christieBrown: { date: '2026-12-02', complete: true, noArchive: true },
  christopheCoppens: { date: '2026-12-12', complete: true, noArchive: true },
  christopherEsberLabel: { date: '2026-12-02', complete: true, noArchive: true },
  christopherKane: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  christopherShannon: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/chrome-hearts.
  chromeHearts: { date: '2026-12-01', complete: true, lastPage: 15, oldestYear: 2007 },
  // Crawled /tags/chrome and /tags/chrome-industries.
  chromeIndustries: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/churchs.
  churchs: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2012 },
  chylak: { date: '2026-12-02', complete: true, noArchive: true },
  ciaMaritima: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ciele-athletics.
  cieleAthletics: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2022 },
  cintamani: { date: '2026-12-12', complete: true, noArchive: true },
  citen: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/citizen.
  citizen: { date: '2026-12-07', complete: true, lastPage: 6, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/citizens-of-humanity.
  citizensOfHumanity: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2022 },
  clarks: { date: '2026-11-24', complete: true, lastPage: 22, oldestYear: 2007 },
  clementsRibeiro: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/closed.
  closedDenim: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2010 },
  clot: { date: '2026-11-24', complete: true, lastPage: 56, oldestYear: 2007 },
  clownz: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/club-21.
  club21: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2014 },
  clubMonaco: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/cmmawear.
  cmmawear: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2021 },
  coach: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/colcci.
  colcci: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2012 },
  coldCulture: { date: '2026-11-24', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/cole-buxton.
  coleBuxton: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  coleHaan: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2009 },
  colette: { date: '2026-11-18', complete: true, lastPage: 37, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/collina-strada.
  collinaStrada: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2020 },
  columbia: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2008 },
  commeDesGarcons: { date: '2026-11-24', complete: true, lastPage: 78, oldestYear: 2007 },
  commonProjects: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/comoli.
  comoli: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  concepts: { date: '2026-11-19', complete: true, lastPage: 26, oldestYear: 2007 },
  congTri: { date: '2026-12-06', complete: true, noArchive: true },
  connerIves: { date: '2026-12-02', complete: true, noArchive: true },
  conte: { date: '2026-12-06', complete: true, noArchive: true },
  // Pages 154+ were read through the all-caps /tags/CONVERSE/ archive (pages 152–171 and 192–198).
  converse: { date: '2026-11-19', complete: true, lastPage: 198, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/coogi.
  coogi: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2014 },
  copenhagenStudios: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/coperni.
  coperni: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/corteiz.
  corteiz: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2022 },
  cos: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2009 },
  costumeNational: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/cote-et-ciel.
  coteEtCiel: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2010 },
  cottonOn: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2016 },
  cottweiler: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2013 },
  countryRoad: { date: '2026-12-06', complete: true, noArchive: true },
  countyOfMilan: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/courreges.
  courreges: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/covernat.
  covernat: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2011 },
  cpCompany: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2009 },
  // Crawled /tags/craig-green.
  craigGreen: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2012 },
  crisBarros: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/crockett-jones.
  crockettJones: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  crocs: { date: '2026-11-24', complete: true, lastPage: 34, oldestYear: 2017 },
  crooksAndCastles: { date: '2026-11-26', complete: true, lastPage: 7, oldestYear: 2007 },
  cropp: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/cutler-and-gross.
  cutlerAndGross: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  cuyana: { date: '2026-12-06', complete: true, noArchive: true },
  dailyPaper: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/dairiku.
  dairiku: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/daiwa-pier39.
  daiwaPier39: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/dale-of-norway.
  daleOfNorway: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/damiani.
  damiani: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2023 },
  damirDoma: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2009 },
  danielWellington: { date: '2026-12-12', complete: true, noArchive: true },
  danner: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/david-koma.
  davidKoma: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2024 },
  davidYurman: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2013 },
  // Crawled /tags/dc-shoes and /tags/dc (9 pages).
  dcShoes: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/dehen.
  dehen1920: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  delCore: { date: '2026-12-06', complete: true, noArchive: true },
  delpozo: { date: '2026-12-11', complete: true, noArchive: true },
  deluxe: { date: '2026-11-26', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/delvaux.
  delvaux: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2009 },
  demiLuxeBeams: { date: '2026-12-02', complete: true, noArchive: true },
  denham: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2010 },
  // Crawled /tags/denim-tears.
  denimTears: { date: '2026-11-24', complete: true, lastPage: 13, oldestYear: 2016 },
  depression: { date: '2026-12-06', complete: true, noArchive: true },
  descente: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2008 },
  desigual: { date: '2026-11-24', complete: true, noArchive: true },
  // Crawled /tags/devilock and /jp/tags/devilock.
  devilock: { date: '2026-11-22', complete: true, lastPage: 5, oldestYear: 2007 },
  devold: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/dgk.
  dgk: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/d-gnak.
  dgnak: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/dhruv-kapoor.
  dhruvKapoor: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2023 },
  // Crawled /tags/diadora.
  diadora: { date: '2026-11-24', complete: true, lastPage: 19, oldestYear: 2008 },
  diamondSupplyCo: { date: '2026-12-01', complete: true, lastPage: 13, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/diaspora-skateboards.
  diasporaSkateboards: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2014 },
  dickies: { date: '2026-11-24', complete: true, lastPage: 23, oldestYear: 2007 },
  // /brands/ pages don't paginate; crawled /tags/diemme, plus the brand's own collaborations list.
  diemme: { date: '2026-11-23', complete: true, lastPage: 9, oldestYear: 2009 },
  diesel: { date: '2026-12-01', complete: true, lastPage: 16, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/digawel.
  digawel: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/dilara-findikoglu.
  dilaraFindikoglu: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  // /brands/ pages redirect; crawled /tags/dime and /tags/dime-mtl (3 pages).
  dime: { date: '2026-11-23', complete: true, lastPage: 11, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/dingyun-zhang.
  dingyunZhang: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/dinh-van.
  dinhVan: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2010 },
  dinnyHall: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/dion-lee.
  dionLee: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2022 },
  dior: { date: '2026-11-18', complete: true, lastPage: 53, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/diotima.
  diotima: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/dirk-van-saene.
  dirkVanSaene: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2026 },
  // No /brands/ archive; crawled /tags/discord-yohji-yamamoto.
  discordYohjiYamamoto: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/district-united-arrows.
  districtUnitedArrows: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/district-vision.
  districtVision: { date: '2026-11-26', complete: true, lastPage: 3, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/division.
  division: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  dkny: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/document.
  documentSeoul: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2014 },
  doite: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/dolce-gabbana.
  dolceGabbana: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2012 },
  dominnico: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/donna-karan.
  donnaKaran: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  doublet: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2013 },
  doverStreetMarket: { date: '2026-11-24', complete: true, lastPage: 54, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/drakes.
  drakes: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/drawer.
  drawer: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2010 },
  dresscamp: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/drew-house.
  drewHouse: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  driesVanNoten: { date: '2026-11-25', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/drkshdw.
  drkshdw: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  drMartens: { date: '2026-11-18', complete: true, lastPage: 36, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/drole-de-monsieur.
  droleDeMonsieur: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2016 },
  // Crawled /tags/dsptch.
  dsptch: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/dsquared2.
  dsquared2: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2014 },
  dudalina: { date: '2026-12-08', complete: true, noArchive: true },
  duer: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/peter-dundas.
  dundas: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2015 },
  dunhill: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2009 },
  dunst: { date: '2026-11-23', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/duran-lantink.
  duranLantinkLabel: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2019 },
  duroOlowu: { date: '2026-11-23', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/duvetica.
  duvetica: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  dynamite: { date: '2026-11-23', complete: true, noArchive: true },
  dzhus: { date: '2026-11-23', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ea7.
  ea7: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2010 },
  eastpak: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2007 },
  // /brands/ page redirects; crawled /tags/eat-dust, plus the brand's own journal.
  eatDust: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2015 },
  // Crawled /tags/ebbets-field-flannels, /tags/ebbets-field (2 pages) and /tags/ebbets (1 page).
  ebbetsFieldFlannels: { date: '2026-11-23', complete: true, lastPage: 6, oldestYear: 2011 },
  ecco: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2017 },
  eckhausLatta: { date: '2026-11-18', complete: true },
  // /brands/ page redirects; crawled /tags/ecko-unltd, /tags/ecko and /tags/marc-ecko.
  eckoUnltd: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2008 },
  // Crawled /tags/ecole-de-pensee.
  ecoleDePensee: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2017 },
  eddieBauer: { date: '2026-11-29', complete: true, lastPage: 1, oldestYear: 2011 },
  // Crawled /tags/Ed-Hardy.
  edHardy: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2015 },
  edwardGreen: { date: '2026-11-24', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/egonlab.
  egonlab: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/18-east.
  eighteenEast: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/8five2.
  eightFive2: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/element.
  element: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2010 },
  elevenBbs: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2012 },
  eleventy: { date: '2026-12-02', complete: true, noArchive: true },
  elieSaab: { date: '2026-12-01', complete: true, noArchive: true },
  elisabettaFranchi: { date: '2026-11-23', complete: true, noArchive: true },
  elizabethAndJames: { date: '2026-11-23', complete: true, noArchive: true },
  ellesse: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2010 },
  ellus: { date: '2026-12-08', complete: true, noArchive: true },
  elspethGibson: { date: '2026-12-06', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/elwood.
  elwood: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2008 },
  emanueleBicocchi: { date: '2026-12-07', complete: true, noArchive: true },
  emilioPucci: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  emmelRefines: { date: '2026-11-23', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/emmi, plus the Fashion Press collab list.
  emmi: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/emotionally-unavailable and /tags/kb-lee.
  emotionallyUnavailable: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2015 },
  emporioArmani: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2010 },
  // Crawled /tags/end-clothing.
  endClothing: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2008 },
  enfantsRichesDeprimes: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2016 },
  // /brands/ page redirects; crawled /tags/enfin-leve.
  enfinLeve: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2014 },
  engineeredGarments: { date: '2026-11-24', complete: true, lastPage: 20, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/entire-studios.
  entireStudios: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/erdem.
  erdem: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  erdos: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/eric-emanuel.
  ericEmanuel: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/erl.
  erl: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2019 },
  ermannoScervino: { date: '2026-12-11', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/ernest-w-baker.
  ernestWBaker: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2023 },
  escada: { date: '2026-12-06', complete: true, noArchive: true },
  escvdo: { date: '2026-12-08', complete: true, noArchive: true },
  esprit: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/fear-of-god-essentials.
  essentials: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2018 },
  essentielAntwerp: { date: '2026-11-25', complete: true, noArchive: true },
  esterManas: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/estudio-niksen.
  estudioNiksen: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  eTautz: { date: '2026-12-06', complete: true, lastPage: 2, oldestYear: 2011 },
  etnies: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  etro: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/etudes.
  etudesStudio: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/evan-kinori.
  evanKinori: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2019 },
  everlane: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/everlast.
  everlast: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2008 },
  evisu: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2008 },
  ewingAthletics: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2012 },
  exceptionDeMixmind: { date: '2026-12-08', complete: true, noArchive: true },
  extraButter: { date: '2026-11-19', complete: true, lastPage: 9, oldestYear: 2008 },
  extremeCashmere: { date: '2026-12-06', complete: true, noArchive: true },
  // Crawled /tags/eye-junya-watanabe-man.
  eyeJunyaWatanabeMan: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2008 },
  eytys: { date: '2026-12-02', complete: true, lastPage: 6, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/faberge.
  faberge: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2021 },
  fabindia: { date: '2026-12-07', complete: true, noArchive: true },
  facetasm: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2010 },
  faherty: { date: '2026-11-19', complete: true, noArchive: true },
  faithConnexion: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2016 },
  falguniShanePeacock: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/falke.
  falke: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2011 },
  fanciClub: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/farah.
  farah: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  farfetch: { date: '2026-12-02', complete: true, lastPage: 7, oldestYear: 2012 },
  farmersMarket: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/farm-rio.
  farmRio: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/fashion-nova.
  fashionNova: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/fausto-puglisi.
  faustoPuglisi: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/f-ce.
  fce: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2017 },
  // Crawled /brands/f-c-real-bristol (5 pages), /tags/fc-real-bristol (3) and /tags/fcrb (8), plus the Fashion Press collab list.
  fcRealBristol: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/fdmtl.
  fdmtl: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2015 },
  fearOfGod: { date: '2026-11-24', complete: true, lastPage: 36, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/feiyue.
  feiyue: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/felipe-oliveira-baptista.
  felipeOliveiraBaptista: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2008 },
  fendi: { date: '2026-11-25', complete: true, lastPage: 21, oldestYear: 2008 },
  fengChenWang: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/fennica.
  fennica: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/fenty.
  fenty: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2016 },
  ferragamo: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2009 },
  fetico: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/fffpostalservice.
  fffpostalservice: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2022 },
  fila: { date: '2026-11-18', complete: true },
  filippaK: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2008 },
  fillingPieces: { date: '2026-11-20', complete: true, lastPage: 9, oldestYear: 2011 },
  filson: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/fingercroxx.
  fingercroxx: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  fiorentiniBaker: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/fiorucci.
  fiorucci: { date: '2026-12-11', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/firmament.
  firmament: { date: '2026-12-02', complete: true, lastPage: 5, oldestYear: 2007 },
  // /brands/ pages redirect; crawled /tags/fitted-hawaii and /tags/fitted.
  fittedHawaii: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2008 },
  fjallraven: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/f-lagstuf-f.
  fLagstufF: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/flannels.
  flannels: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2014 },
  flexi: { date: '2026-12-07', complete: true, noArchive: true },
  florentinaLeitnerLabel: { date: '2026-11-25', complete: true, noArchive: true },
  floyd: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/fluevog.
  fluevog: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/fostex-garments.
  fmcd: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/folk.
  folk: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2008 },
  footLocker: { date: '2026-12-02', complete: true, lastPage: 13, oldestYear: 2010 },
  // Crawled /tags/footpatrol.
  footpatrol: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/foot-the-coacher.
  footTheCoacher: { date: '2026-11-29', complete: true, lastPage: 2, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/foret.
  foret: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2022 },
  // Crawled /tags/Forever-21.
  forever21: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/45r.
  fortyFiveR: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/40oz-ny.
  fortyOzNyc: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  // /brands/ pages redirect; crawled /tags/47 and /tags/47-brand, plus the Japanese /jp/tags/47 (2 pages).
  fortySeven: { date: '2026-11-23', complete: true, lastPage: 4, oldestYear: 2015 },
  forum: { date: '2026-12-08', complete: true, noArchive: true },
  fossil: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2015 },
  fourF: { date: '2026-12-08', complete: true, noArchive: true },
  fourOhFourStudio: { date: '2026-12-02', complete: true, noArchive: true },
  fourTwoFour: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/fox-brothers.
  foxBrothers: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/foxfire.
  foxfire: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2026 },
  // /brands/ pages don't paginate; crawled /tags/fox-racing.
  foxRacing: { date: '2026-11-22', complete: true, lastPage: 2, oldestYear: 2018 },
  fpMovement: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/fr2.
  fr2: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2015 },
  fragmentDesign: { date: '2026-11-18', complete: true },
  // Crawled /tags/frame (one page); /tags/frame-denim doesn't exist. Also read the brand's own collection list.
  frame: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/franck-muller.
  franckMuller: { date: '2026-12-12', complete: true, lastPage: 2, oldestYear: 2011 },
  francoise: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/frank-oak.
  frankAndOak: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/freaks-store.
  freaksStore: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/fred.
  fred: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2020 },
  fredPerry: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/fred-segal.
  fredSegal: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/free-people.
  freePeople: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/free-the-youth.
  freeTheYouth: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  freitag: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  frenchConnection: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/freshservice.
  freshService: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/frizmworks.
  frizmworks: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2021 },
  fruitOfTheLoom: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  ftc: { date: '2026-11-20', complete: true, lastPage: 7, oldestYear: 2007 },
  ftp: { date: '2026-11-18', complete: true, lastPage: 2, oldestYear: 2014 },
  fubu: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/fucking-awesome.
  fuckingAwesome: { date: '2026-11-25', complete: true, lastPage: 10, oldestYear: 2008 },
  fuct: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/fugazi.
  fugazi: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2011 },
  fumieTanaka: { date: '2026-12-06', complete: true, noArchive: true },
  fumitoGanryu: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  furla: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/fusalp.
  fusalp: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/fwrd.
  fwrd: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/gabriela-hearst.
  gabrielaHearstLabel: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  gagavogue: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/galeries-lafayette.
  galeriesLafayette: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/gallery-dept.
  galleryDept: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/ganni.
  ganni: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/gant.
  gant: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2008 },
  // Also read the Fashion Press collab list.
  gap: { date: '2026-11-24', complete: true, lastPage: 16, oldestYear: 2007 },
  garage: { date: '2026-12-06', complete: true, noArchive: true },
  garbstore: { date: '2026-12-02', complete: true, lastPage: 11, oldestYear: 2008 },
  // Crawled /tags/gareth-pugh.
  garethPughLabel: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/gaurav-gupta.
  gauravGupta: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2026 },
  // Crawled /tags/GCDS.
  gcds: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/general-research.
  generalResearch: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  genny: { date: '2026-12-06', complete: true, noArchive: true },
  gentleMonster: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/geoffrey-b-small.
  geoffreyBSmall: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2012 },
  georgeCox: { date: '2026-11-18', complete: true },
  georgesHobeika: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/geox.
  geox: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/get-fresh-company.
  getFreshCompany: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2017 },
  geysir: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/g-h-bass.
  ghBass: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2020 },
  giambattistaValli: { date: '2026-12-06', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/gianfranco-ferre.
  gianfrancoFerre: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2022 },
  giaStudios: { date: '2026-12-06', complete: true, noArchive: true },
  gievesHawkes: { date: '2026-12-11', complete: true, noArchive: true },
  giglio: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/giles-deacon.
  giles: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2013 },
  gimaguas: { date: '2026-12-02', complete: true, noArchive: true },
  giordano: { date: '2026-12-08', complete: true, noArchive: true },
  girlsDontCry: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2018 },
  gitmanBros: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2012 },
  giuseppeZanotti: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2011 },
  givenchy: { date: '2026-11-20', complete: true, lastPage: 36, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/globe-trotter.
  globeTrotter: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2008 },
  gloriaCoelho: { date: '2026-12-07', complete: true, noArchive: true },
  gloverall: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/gmbh.
  gmbh: { date: '2026-11-29', complete: true, lastPage: 5, oldestYear: 2017 },
  // Crawled /tags/god-selection-xxx and /jp/tags/god-selection-xxx.
  godSelectionXxx: { date: '2026-11-22', complete: true, lastPage: 3, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/golden-bear.
  goldenBear: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2010 },
  goldenGoose: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  goldwin: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/golf-le-fleur.
  golfLeFleur: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2017 },
  golfWang: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2011 },
  goodenough: { date: '2026-11-22', complete: true, lastPage: 5, oldestYear: 2007 },
  // /brands/ pages redirect; crawled /tags/goodhood and /tags/the-goodhood-store (3 pages).
  goodhood: { date: '2026-11-23', complete: true, lastPage: 12, oldestYear: 2008 },
  goodNeighbour: { date: '2026-12-02', complete: true, noArchive: true },
  goros: { date: '2026-12-07', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/gosha-rubchinskiy.
  goshaRubchinskiy: { date: '2026-11-24', complete: true, lastPage: 21, oldestYear: 2013 },
  goyard: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/gr10k.
  gr10k: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  gramicci: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/grand-seiko.
  grandSeiko: { date: '2026-12-07', complete: true, lastPage: 8, oldestYear: 2012 },
  graphpaper: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  gravitypope: { date: '2026-12-02', complete: true, noArchive: true },
  greedilous: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/green-label-relaxing.
  greenLabelRelaxing: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2008 },
  gregLauren: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  gregory: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/grenson.
  grenson: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/ground-y.
  groundY: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2018 },
  // Also crawled /brands/casio (48 pages) and the G-Central collaboration tag (2015+).
  gShock: { date: '2026-11-24', complete: true, lastPage: 53, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/g-star-raw.
  gStar: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/gu.
  gu: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2018 },
  gucci: { date: '2026-11-24', complete: true, lastPage: 86, oldestYear: 2008 },
  guess: { date: '2026-11-22', complete: true, lastPage: 7, oldestYear: 2012 },
  guidi: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/guo-pei.
  // No /brands/ archive; crawled /tags/guo-pei.
  guoPei: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/gx1000.
  gx1000: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2018 },
  // /brands/ pages redirect; crawled /tags/habitat and /tags/habitat-skateboards.
  habitat: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/hackett.
  hackett: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2010 },
  haglofs: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2015 },
  haiderAckermannLabel: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/halston.
  // No /brands/ archive; crawled /tags/halston.
  halston: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2021 },
  halti: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/hamilton.
  hamilton: { date: '2026-12-07', complete: true, lastPage: 5, oldestYear: 2009 },
  handred: { date: '2026-12-08', complete: true, noArchive: true },
  hanes: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2010 },
  hanKjobenhavn: { date: '2026-11-29', complete: true, lastPage: 5, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/hanon.
  hanon: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/harley-davidson.
  harleyDavidson: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2009 },
  // Crawled /tags/harris-reed.
  harrisReedLabel: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2022 },
  harrisTweed: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/harrods.
  harrods: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/harry-rosen.
  harryRosen: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  harunobumurata: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/harvey-nichols.
  harveyNichols: { date: '2026-12-02', complete: true, lastPage: 5, oldestYear: 2008 },
  hattonLabs: { date: '2026-12-07', complete: true, lastPage: 2, oldestYear: 2019 },
  havaianas: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2012 },
  haven: { date: '2026-11-24', complete: true, lastPage: 18, oldestYear: 2008 },
  // /brands/ pages redirect; crawled /tags/hbx.
  hbx: { date: '2026-11-20', complete: true, lastPage: 97, oldestYear: 2015 },
  headPorter: { date: '2026-11-24', complete: true, lastPage: 26, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/heaven-by-marc-jacobs.
  heavenMarcJacobs: { date: '2026-11-29', complete: true, lastPage: 3, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/hed-mayner.
  hedMayner: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  helinox: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2015 },
  heliotEmil: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2017 },
  hellstar: { date: '2026-11-18', complete: true, lastPage: 1, oldestYear: 2026 },
  hellyHansen: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/helmstedt.
  helmstedt: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  helmutLang: { date: '2026-11-30', complete: true, lastPage: 14, oldestYear: 2012 },
  henderScheme: { date: '2026-12-01', complete: true, lastPage: 12, oldestYear: 2013 },
  henrikVibskov: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/henry-poole.
  henryPoole: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/herill.
  herill: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  hering: { date: '2026-12-07', complete: true, noArchive: true },
  hermes: { date: '2026-11-30', complete: true, lastPage: 25, oldestYear: 2008 },
  hernanZajar: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/herno.
  herno: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/heron-preston.
  heronPreston: { date: '2026-11-24', complete: true, lastPage: 21, oldestYear: 2008 },
  herschelSupply: { date: '2026-11-18', complete: true },
  hestra: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/hidden-ny.
  hiddenNy: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2020 },
  highsAndLows: { date: '2026-11-19', complete: true, lastPage: 3, oldestYear: 2010 },
  // Crawled /tags/hiking-patrol, plus the brand's own collection list.
  hikingPatrol: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2022 },
  hildurYeomanLabel: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/hi-tec.
  hiTec: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/h-lorenzo.
  hLorenzo: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2011 },
  hm: { date: '2026-11-18', complete: true, lastPage: 20, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/hobo.
  hobo: { date: '2026-11-25', complete: true, lastPage: 11, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/hoka.
  hoka: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2019 },
  hollister: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/holt-renfrew.
  holtRenfrew: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  // /brands/ pages don't paginate; crawled /tags/holzweiler (2 pages) plus the brand's own collaborations page.
  holzweiler: { date: '2026-11-19', complete: true, lastPage: 2, oldestYear: 2017 },
  // /brands/ pages redirect; crawled /tags/hombre-nino and /jp/tags/hombre-nino (2 pages).
  hombreNino: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2012 },
  homeroOrtega: { date: '2026-12-08', complete: true, noArchive: true },
  hommePlisse: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/honor-the-gift.
  honorTheGift: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2017 },
  hoodByAir: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2009 },
  hope: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/horween.
  horween: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/house-of-holland.
  houseOfHolland: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/howlin and /tags/howlin-by-morrison.
  howlin: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2011 },
  hStern: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/hublot.
  hublot: { date: '2026-12-07', complete: true, lastPage: 16, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/huckberry.
  huckberry: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/hudsons-bay.
  hudsonsBay: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2010 },
  huf: { date: '2026-11-24', complete: true, lastPage: 50, oldestYear: 2006 },
  // No /brands/ archive; crawled /tags/huffer.
  huffer: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/hugo.
  hugo: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2010 },
  hugoBoss: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2013 },
  // Also read the Fashion Press collab list.
  humanMade: { date: '2026-11-24', complete: true, lastPage: 33, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/hummel.
  hummel: { date: '2026-11-26', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/hunter.
  hunter: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2015 },
  // Crawled /tags/huntsman.
  huntsman: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2023 },
  hurley: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2008 },
  // Crawled /tags/Hussein-Chalayan.
  husseinChalayan: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  hyke: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/hypegolf.
  hypegolf: { date: '2026-11-30', complete: true, lastPage: 80, oldestYear: 2016 },
  // /brands/ pages don't paginate; crawled /tags/hysteric-glamour plus the Fashion Press collab list.
  hystericGlamour: { date: '2026-11-19', complete: true, lastPage: 9, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/iceberg.
  iceberg: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/icebreaker.
  icebreaker: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/icecream.
  icecream: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2010 },
  icepeak: { date: '2026-12-12', complete: true, noArchive: true },
  icewear: { date: '2026-12-12', complete: true, noArchive: true },
  icicle: { date: '2026-12-08', complete: true, noArchive: true },
  // /brands/ pages redirect; crawled /tags/icny.
  icny: { date: '2026-11-23', complete: true, lastPage: 4, oldestYear: 2014 },
  ifSixWasNine: { date: '2026-11-25', complete: true, noArchive: true },
  iise: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/il-bisonte.
  ilBisonte: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // /brands/ pages redirect; crawled /tags/illest and /tags/fatlace.
  illest: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2011 },
  iLoveUgly: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/imran-potato.
  imranPotato: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2018 },
  // Also crawled /tags/in4mation (8 pages), which adds 2015–17 articles.
  in4mation: { date: '2026-11-23', complete: true, lastPage: 8, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/independent-truck-company.
  independentTrucks: { date: '2026-11-29', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/ines-de-la-fressange.
  inesDeLaFressange: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2017 },
  inklaw: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/international-gallery-beams.
  internationalGalleryBeams: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/invicta.
  invicta: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2009 },
  // Crawled /tags/invincible.
  invincible: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2010 },
  iodice: { date: '2026-12-08', complete: true, noArchive: true },
  ipanema: { date: '2026-12-08', complete: true, noArchive: true },
  isabelaCapeto: { date: '2026-12-08', complete: true, noArchive: true },
  isabelMarant: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/isetan.
  isetan: { date: '2026-12-02', complete: true, lastPage: 6, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/is-ness.
  isNess: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  isseyMiyake: { date: '2026-11-30', complete: true, lastPage: 13, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/iuter.
  iuter: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  ivanaHelsinki: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/iwc.
  iwc: { date: '2026-12-07', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/izzue.
  izzue: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/jack-spade.
  jackSpade: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2008 },
  // Crawled /tags/jackthreads.
  jackThreads: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/jack-wolfskin.
  jackWolfskin: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/jacob-co.
  jacobAndCo: { date: '2026-12-07', complete: true, lastPage: 8, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/jacquemus.
  jacquemus: { date: '2026-11-26', complete: true, lastPage: 14, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/jacques-marie-mage.
  jacquesMarieMage: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  jadedLondon: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/jaeger-lecoultre.
  jaegerLeCoultre: { date: '2026-12-07', complete: true, lastPage: 8, oldestYear: 2010 },
  jamesPerse: { date: '2026-11-19', complete: true, lastPage: 1, oldestYear: 2013 },
  jamiesonsOfShetland: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/jan-jan-van-essche.
  janJanVanEssche: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/jansport.
  janSport: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/japan-blue-jeans.
  japanBlueJeans: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/jason-wu.
  jasonWuLabel: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  jazminChebar: { date: '2026-12-08', complete: true, noArchive: true },
  jbc: { date: '2026-12-12', complete: true, noArchive: true },
  // Crawled /tags/j-crew.
  jCrew: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jd-sports.
  jdSports: { date: '2026-12-02', complete: true, lastPage: 6, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jean-charles-de-castelbajac.
  jeanCharlesDeCastelbajac: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jean-paul-gaultier.
  jeanPaulGaultier: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jeff-hamilton.
  jeffHamilton: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/jeremy-scott.
  jeremyScottLabel: { date: '2026-11-24', complete: true, lastPage: 22, oldestYear: 2008 },
  jessicaButrich: { date: '2026-12-08', complete: true, noArchive: true },
  jessicaTrosman: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/jigsaw.
  jigsaw: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  jilSander: { date: '2026-11-25', complete: true, lastPage: 17, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jimmy-choo.
  jimmyChoo: { date: '2026-11-29', complete: true, lastPage: 5, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/jiyongkim.
  jiyongKim: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/jjjjound.
  jjjjound: { date: '2026-11-24', complete: true, lastPage: 21, oldestYear: 2016 },
  jjValaya: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/j-lindeberg.
  jLindeberg: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  jMendel: { date: '2026-12-02', complete: true, noArchive: true },
  jmWeston: { date: '2026-11-26', complete: true, noArchive: true },
  jnby: { date: '2026-12-08', complete: true, noArchive: true },
  // Crawled /tags/joe-boxer.
  joeBoxer: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/joe-freshgoods.
  joeFreshgoods: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/johanna-ortiz.
  johannaOrtiz: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/john-elliott.
  johnElliott: { date: '2026-12-01', complete: true, lastPage: 12, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/john-lawrence-sullivan.
  johnLawrenceSullivan: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/john-lobb.
  johnLobb: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/john-smedley.
  johnSmedley: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/johnstons-of-elgin.
  johnstonsOfElgin: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2026 },
  // No /brands/ archive; crawled /tags/johnundercover.
  johnUndercover: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/john-varvatos.
  johnVarvatos: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/jonathan-saunders.
  jonathanSaunders: { date: '2026-12-11', complete: true, lastPage: 2, oldestYear: 2011 },
  jordanBrand: { date: '2026-11-24', complete: true, lastPage: 462, oldestYear: 2007 },
  josefinas: { date: '2026-12-08', complete: true, noArchive: true },
  // /brands/ pages redirect; crawled /tags/journal-standard and relume, their /jp/ tags, the Fashion Press lists and BAYCREW'S PR TIMES archive (2014+).
  journalStandard: { date: '2026-11-23', complete: true, lastPage: 8, oldestYear: 2009 },
  joutsen: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/joyce.
  joyce: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/j-press.
  jPress: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  // /brands/ pages redirect; crawled /tags/juice.
  juice: { date: '2026-11-20', complete: true, lastPage: 6, oldestYear: 2008 },
  juicyCouture: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  julianFashion: { date: '2026-12-02', complete: true, noArchive: true },
  julieKegelsLabel: { date: '2026-11-25', complete: true, noArchive: true },
  julienDavidLabel: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2012 },
  julienMacdonald: { date: '2026-12-11', complete: true, noArchive: true },
  julius: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2009 },
  junghans: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2014 },
  junyaWatanabe: { date: '2026-12-01', complete: true, lastPage: 22, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/junya-watanabe-man.
  junyaWatanabeMan: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2012 },
  justDon: { date: '2026-11-23', complete: true, lastPage: 7, oldestYear: 2013 },
  juunJ: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2010 },
  jwAnderson: { date: '2026-11-18', complete: true },
  // /tags/k2 covers the US ski maker K2 Sports, not K2 Korea; web searches only.
  k2: { date: '2026-12-12', complete: true, noArchive: true },
  kachorovska: { date: '2026-12-02', complete: true, noArchive: true },
  kadewe: { date: '2026-12-02', complete: true, noArchive: true },
  kahala: { date: '2026-11-23', complete: true, noArchive: true },
  kalda: { date: '2026-12-12', complete: true, noArchive: true },
  kalevalaKoru: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/kamiya.
  kamiya: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2026 },
  // No /brands/ archive; crawled /tags/kanghyuk.
  kanghyuk: { date: '2026-11-29', complete: true, lastPage: 4, oldestYear: 2018 },
  // Crawled /tags/kangol.
  kangol: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/kansai-yamamoto.
  kansaiYamamoto: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  kanuk: { date: '2026-11-19', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/kapital.
  kapital: { date: '2026-12-02', complete: true, lastPage: 13, oldestYear: 2013 },
  kappa: { date: '2026-11-18', complete: true, lastPage: 10, oldestYear: 2016 },
  // /brands/ page redirects; crawled /tags/kaptain-sunshine, plus the Fashion Press collab list.
  kaptainSunshine: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/karen-walker.
  karenWalker: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/karhu.
  karhu: { date: '2026-11-26', complete: true, lastPage: 8, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/karl-lagerfeld.
  karlLagerfeldLabel: { date: '2026-12-01', complete: true, lastPage: 18, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/karrimor.
  karrimor: { date: '2026-11-29', complete: true, lastPage: 2, oldestYear: 2009 },
  // Crawled /tags/kartik-research and /tags/karu-research (1 page each).
  kartikResearch: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/kate-spade.
  kateSpade: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/katharine-hamnett.
  katharineHamnett: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/keds.
  keds: { date: '2026-11-26', complete: true, lastPage: 3, oldestYear: 2009 },
  // /brands/ page redirects; crawled /tags/keen, plus the Fashion Press collab list.
  keen: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/kenneth-ize.
  kennethIze: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  kenzo: { date: '2026-11-26', complete: true, lastPage: 22, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/khaite.
  khaite: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/khy.
  khy: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/kickers.
  kickers: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2012 },
  // /brands/ pages redirect; crawled /tags/kicks-lab.
  kicksLab: { date: '2026-11-20', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/kickz.
  kickz: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/kidill.
  kidill: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/kids-love-gaite.
  kidsLoveGaite: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/kids-of-immigrants.
  kidsOfImmigrants: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/kidsuper.
  kidSuper: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2016 },
  kikaVargas: { date: '2026-12-08', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/kiko-kostadinov.
  kikoKostadinov: { date: '2026-11-24', complete: true, lastPage: 20, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/kinetics.
  kinetics: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2007 },
  kipling: { date: '2026-11-25', complete: true, noArchive: true },
  // Hypebeast has almost no Kith articles from May 2021 to Apr 2024; covered by kith.com's collection index.
  kith: { date: '2026-11-24', complete: true, lastPage: 64, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/knwls.
  knwls: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/koche.
  koche: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  kodiak: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/kolor.
  kolor: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/komono.
  komono: { date: '2026-12-12', complete: true, lastPage: 2, oldestYear: 2011 },
  kormakurSkjoldur: { date: '2026-12-12', complete: true, noArchive: true },
  kosiuko: { date: '2026-12-08', complete: true, noArchive: true },
  kostume: { date: '2026-12-08', complete: true, noArchive: true },
  kotohayokozawa: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/kozaburo.
  kozaburo: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  krisGoyri: { date: '2026-12-07', complete: true, noArchive: true },
  krisVanAsscheLabel: { date: '2026-11-29', complete: true, lastPage: 5, oldestYear: 2011 },
  krizia: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ksenia-schnaider.
  kseniaSchnaider: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // Crawled /brands/ksubi (4 pages) and the fuller /tags/ksubi.
  ksubi: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  kSwiss: { date: '2026-11-26', complete: true, lastPage: 6, oldestYear: 2008 },
  kuna: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/kuon.
  kuon: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2015 },
  kWay: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2008 },
  labFantasma: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/labrum-london.
  labrum: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2024 },
  labStore: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lack-of-guidance.
  lackOfGuidance: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  laCollection: { date: '2026-11-25', complete: true, noArchive: true },
  lacoste: { date: '2026-11-19', complete: true, lastPage: 25, oldestYear: 2007 },
  ladyWhiteCo: { date: '2026-12-01', complete: true, noArchive: true },
  // Crawled /tags/laformela.
  laformela: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/lakai.
  lakai: { date: '2026-11-29', complete: true, lastPage: 5, oldestYear: 2007 },
  lamarthe: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lands-end.
  landsEnd: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2019 },
  // Crawled /tags/lane-crawford.
  laneCrawford: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/lanvin.
  lanvin: { date: '2026-11-26', complete: true, lastPage: 20, oldestYear: 2008 },
  laopuGold: { date: '2026-12-12', complete: true, noArchive: true },
  laPerla: { date: '2026-12-02', complete: true, noArchive: true },
  lapuanKankurit: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/la-sportiva.
  laSportiva: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2021 },
  lauraBiagiotti: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lavenham.
  lavenham: { date: '2026-12-11', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/lazy-oaf.
  lazyOaf: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/le-bon-marche.
  leBonMarche: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/le-coq-sportif.
  leCoqSportif: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2010 },
  // Crawled /tags/lee.
  lee: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2008 },
  leLisBlanc: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lemaire.
  lemaire: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2015 },
  lennyNiemeyer: { date: '2026-12-08', complete: true, noArchive: true },
  leonard: { date: '2026-12-11', complete: true, noArchive: true },
  leonisa: { date: '2026-12-08', complete: true, noArchive: true },
  lePetitTrou: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/les-benjamins.
  lesBenjamins: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2014 },
  leSportsac: { date: '2026-12-01', complete: true, noArchive: true },
  less17: { date: '2026-12-02', complete: true, noArchive: true },
  levis: { date: '2026-11-19', complete: true, lastPage: 79, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/lewis-leathers.
  lewisLeathers: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  lgb: { date: '2026-11-25', complete: true, noArchive: true },
  liamHodgesLabel: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/liberaiders.
  liberaiders: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/liberty and /tags/liberty-london (2 pages).
  libertyLondon: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  lillySarti: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/limi-feu.
  limiFeu: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2020 },
  lindaFarrow: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2008 },
  liNing: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2007 },
  linoVillaventura: { date: '2026-12-08', complete: true, noArchive: true },
  lippi: { date: '2026-12-08', complete: true, noArchive: true },
  littleTokyoTableTennis: { date: '2026-11-18', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/livestock.
  livestock: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/l-l-bean.
  llBean: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/lmc.
  lmc: { date: '2026-12-12', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/ln-cc.
  lnCc: { date: '2026-12-01', complete: true, lastPage: 17, oldestYear: 2010 },
  localHeroes: { date: '2026-12-01', complete: true, noArchive: true },
  loewe: { date: '2026-12-01', complete: true, lastPage: 22, oldestYear: 2009 },
  londonFog: { date: '2026-11-24', complete: true, noArchive: true },
  longchamp: { date: '2026-11-29', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/longines.
  longines: { date: '2026-12-07', complete: true, lastPage: 4, oldestYear: 2012 },
  loopAndWeft: { date: '2026-12-02', complete: true, noArchive: true },
  loopwheeler: { date: '2026-11-22', complete: true, lastPage: 6, oldestYear: 2008 },
  lorenaSaravia: { date: '2026-12-07', complete: true, noArchive: true },
  loroPiana: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/lost-and-found.
  lostAndFound: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/lotto.
  lotto: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  louisVuitton: { date: '2026-11-26', complete: true, lastPage: 129, oldestYear: 2008 },
  loveBonito: { date: '2026-12-02', complete: true, noArchive: true },
  loveShackFancy: { date: '2026-11-30', complete: true, noArchive: true },
  lowa: { date: '2026-12-02', complete: true, noArchive: true },
  lrg: { date: '2026-11-29', complete: true, lastPage: 7, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/luar.
  luar: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2021 },
  lucchese: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lucky-brand.
  luckyBrand: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/ludovic-de-saint-sernin.
  ludovicDeSaintSerninLabel: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2018 },
  luella: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/lugz.
  lugz: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  luhta: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/luisaviaroma.
  luisaviaroma: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2013 },
  luisBuchinho: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/luker-by-neighborhood.
  luker: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2009 },
  lululemon: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/luu-dan.
  luuDan: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  // Crawled /tags/lyle-scott and /tags/lyle-and-scott (1 page).
  lyleScott: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2013 },
  m1992: { date: '2026-12-02', complete: true, noArchive: true },
  // /brands/ pages redirect; crawled /tags/maap.
  maap: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2021 },
  mackintosh: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/macys.
  macys: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/mademe.
  madeMe: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2008 },
  madewell: { date: '2026-11-25', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/madhappy.
  madhappy: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/madness.
  madness: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/mads-norgaard.
  madsNorgaard: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  magdaButrym: { date: '2026-12-02', complete: true, noArchive: true },
  // Crawled /tags/magic-stick and /jp/tags/magic-stick.
  magicStick: { date: '2026-11-22', complete: true, lastPage: 5, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/magliano.
  magliano: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2020 },
  magnea: { date: '2026-12-12', complete: true, noArchive: true },
  maharishi: { date: '2026-11-25', complete: true, lastPage: 24, oldestYear: 2007 },
  // Also crawled /tags/kitsune (10 pages), plus the Fashion Press collab list.
  maisonKitsune: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2008 },
  maisonMargiela: { date: '2026-11-24', complete: true, lastPage: 38, oldestYear: 2015 },
  // Crawled /tags/maison-mihara-yasuhiro, /tags/mihara-yasuhiro and /tags/mihara, plus the Fashion Press collab list.
  maisonMiharaYasuhiro: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/makia.
  makia: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/malbon-golf.
  malbonGolf: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/mame-kurogouchi.
  mameKurogouchi: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/mammut.
  mammut: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/mango.
  mango: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2011 },
  manishMalhotra: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/manolo-blahnik.
  manoloBlahnik: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  manyavar: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/marc-by-marc-jacobs.
  marcByMarcJacobs: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2009 },
  marcJacobs: { date: '2026-12-01', complete: true, lastPage: 18, oldestYear: 2008 },
  margaretHowell: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2008 },
  mariaCher: { date: '2026-12-08', complete: true, noArchive: true },
  mariaFilo: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/marimekko.
  marimekko: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/marina-yee.
  marinaYeeLabel: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2018 },
  marineSerre: { date: '2026-11-26', complete: true, lastPage: 6, oldestYear: 2017 },
  marioHernandez: { date: '2026-12-08', complete: true, noArchive: true },
  mariosSchwab: { date: '2026-12-02', complete: true, noArchive: true },
  market: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/mark-mcnairy.
  markMcNairy: { date: '2026-11-26', complete: true, lastPage: 18, oldestYear: 2009 },
  marksAndSpencer: { date: '2026-12-08', complete: true, noArchive: true },
  marmot: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  // Also read the Fashion Press collab list.
  marni: { date: '2026-11-24', complete: true, lastPage: 12, oldestYear: 2010 },
  marquesAlmeida: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/marsell.
  marsell: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  marthaMedeiros: { date: '2026-12-08', complete: true, noArchive: true },
  martineRose: { date: '2026-11-24', complete: true, lastPage: 16, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/mary-katrantzou.
  maryKatrantzou: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/mary-quant.
  maryQuant: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  masaba: { date: '2026-12-07', complete: true, noArchive: true },
  mastermindJapan: { date: '2026-11-24', complete: true, lastPage: 40, oldestYear: 2007 },
  // Also crawled /tags/mastermind-japan (41 pages), plus the Fashion Press collab list.
  mastermindWorld: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/master-piece.
  masterPiece: { date: '2026-11-24', complete: true, lastPage: 10, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/masu.
  masu: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2017 },
  // /brands/ pages don't paginate; crawled /tags/matchesfashion.
  matchesFashion: { date: '2026-11-19', complete: true, lastPage: 10, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/matin-kim.
  matinKim: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/matthew-williamson.
  matthewWilliamson: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2008 },
  // /brands/ pages redirect; crawled /tags/maui-jim.
  mauiJim: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2024 },
  maxAndCo: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/maxfield.
  maxfield: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/mcgregor.
  mcgregor: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  mcm: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/mcq.
  mcq: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/meanswhile.
  meanswhile: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2014 },
  mec: { date: '2026-12-02', complete: true, noArchive: true },
  medicomToy: { date: '2026-11-25', complete: true, lastPage: 98, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/mejuri.
  mejuri: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/melissa.
  melissa: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  // /brands/ pages redirect; crawled /tags/merrell and /tags/merrell-1trl (4 pages).
  merrell: { date: '2026-11-23', complete: true, lastPage: 8, oldestYear: 2010 },
  mertOtsamo: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/merz-b-schwanen.
  merzBSchwanen: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/mfpen.
  mfpen: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/mhl.
  mhl: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  michaelKors: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/midnight-studios.
  midnightStudios: { date: '2026-11-26', complete: true, lastPage: 9, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/midorikawa.
  midorikawa: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/mikimoto.
  mikimoto: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2020 },
  minaPerhonen: { date: '2026-11-26', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/minedenim.
  minedenim: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2017 },
  minotaur: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2010 },
  mintdesigns: { date: '2026-11-26', complete: true, noArchive: true },
  mintedNewYork: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/mira-mikati.
  miraMikati: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2015 },
  misbhv: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/misci.
  misci: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2025 },
  // Crawled /tags/mishka and /tags/mishka-nyc.
  mishka: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/mission-workshop.
  missionWorkshop: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  missoni: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2009 },
  mitaSneakers: { date: '2026-11-18', complete: true, lastPage: 15, oldestYear: 2007 },
  // Crawled /tags/mitchell-ness and /tags/mitchell-and-ness (2 pages).
  mitchellAndNess: { date: '2026-11-23', complete: true, lastPage: 13, oldestYear: 2007 },
  miuMiu: { date: '2026-11-29', complete: true, lastPage: 7, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/miyagihidetaka.
  miyagihidetaka: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2020 },
  mizuno: { date: '2026-11-24', complete: true, lastPage: 17, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/mm6-maison-margiela.
  mm6: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2016 },
  mmcStudio: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/modes.
  modes: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/mohawk-general-store.
  mohawkGeneralStore: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2010 },
  molaSasa: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/molly-goddard.
  mollyGoddard: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2021 },
  momotaro: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  moncler: { date: '2026-11-18', complete: true, lastPage: 38, oldestYear: 2008 },
  monkeyTime: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/claude-montana.
  montana: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/montbell.
  montbell: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  montblanc: { date: '2026-12-07', complete: true, lastPage: 6, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/moon-boot.
  moonBoot: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/moose-knuckles.
  mooseKnuckles: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2019 },
  moschino: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/mother-denim.
  mother: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2026 },
  // No /brands/ archive; crawled /tags/mountain-hardwear.
  mountainHardwear: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/mountain-research.
  mountainResearch: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/movado.
  movado: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/mowalola.
  mowalola: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2019 },
  moynat: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/mr-porter.
  mrPorter: { date: '2026-11-25', complete: true, lastPage: 15, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/mschf.
  mschf: { date: '2026-12-01', complete: true, lastPage: 10, oldestYear: 2019 },
  msgm: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2011 },
  msMin: { date: '2026-12-08', complete: true, noArchive: true },
  mugler: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2011 },
  mulberry: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/munn.
  munn: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/museum-of-peace-quiet.
  museumOfPeaceQuiet: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/mvmt.
  mvmt: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2014 },
  mykita: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2009 },
  mysteryRanch: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/mytheresa.
  mytheresa: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/no-21.
  n21: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/nahmias.
  nahmias: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/naked-famous-denim.
  nakedAndFamous: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  // Crawled /tags/namacheko.
  namacheko: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2017 },
  // Also read the Fashion Press collab list.
  nanamica: { date: '2026-11-24', complete: true, lastPage: 16, oldestYear: 2008 },
  nanga: { date: '2026-11-18', complete: true, lastPage: 5, oldestYear: 2016 },
  nanso: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/nanushka.
  nanushka: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2019 },
  napapijri: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2009 },
  natan: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/natasha-zinko.
  natashaZinko: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/native-shoes.
  nativeShoes: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/native-sons.
  nativeSons: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2012 },
  nativesOutdoors: { date: '2026-12-02', complete: true, noArchive: true },
  nautica: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  needles: { date: '2026-11-18', complete: true, lastPage: 29, oldestYear: 2009 },
  neff: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  neighborhood: { date: '2026-11-24', complete: true, lastPage: 94, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/neighbour.
  neighbour: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  neilBarrettLabel: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/neiman-marcus.
  neimanMarcus: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2016 },
  nensiDojaka: { date: '2026-12-02', complete: true, noArchive: true },
  nepenthes: { date: '2026-11-26', complete: true, lastPage: 13, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/net-a-porter.
  netAPorter: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  // Pages 212+ were read through the all-caps /tags/NEW-BALANCE/ archive (pages 205–344).
  newBalance: { date: '2026-11-19', complete: true, lastPage: 344, oldestYear: 2007 },
  // Also crawled the Japanese /jp/tags/new-era (25 pages) and the Fashion Press collab list.
  newEra: { date: '2026-11-23', complete: true, lastPage: 82, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/new-rock.
  newRock: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  nexusVII: { date: '2026-11-18', complete: true, lastPage: 10, oldestYear: 2010 },
  nHoolywood: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/nicholas-daley.
  nicholasDaley: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2016 },
  nicholasKirkwood: { date: '2026-12-02', complete: true, noArchive: true },
  nicobar: { date: '2026-12-07', complete: true, noArchive: true },
  nigelCabourn: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2009 },
  // /brands/ and /tags/ archives (incl. /tags/NIKE) are capped at page 833 (Mar 2019); before 2019 read /tags/nike-sportswear (to May 2008), nike-air-force-1 (to Jul 2006), nike-dunk (to Sep 2007), nike-air-max (Oct 2018 to Mar 2009), nike-sb and nikelab. Still unread: nike-air-max pages 1–29 for Oct 2018–Mar 2019; 1999–2006 web searches only.
  nike: { date: '2026-12-06', complete: true, lastPage: 833, oldestYear: 2006 },
  nikeAcg: { date: '2026-11-22', complete: true, lastPage: 29, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/99is.
  ninetyNinePercentIs: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/nn07.
  nn07: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  noah: { date: '2026-11-18', complete: true, lastPage: 23, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/no-faith-studios.
  noFaithStudios: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/noir-kei-ninomiya.
  noirKeiNinomiya: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2018 },
  nokianFootwear: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/nomad.
  nomad: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/nomarhythm-textile.
  nomarhythmTextile: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/nom-de-guerre.
  nomDeGuerre: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2007 },
  nonnative: { date: '2026-11-18', complete: true, lastPage: 28, oldestYear: 2007 },
  noonGoons: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  norblackNorwhite: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/norda.
  norda: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/nordstrom.
  nordstrom: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/norse-projects.
  norseProjects: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/norwegian-rain.
  norwegianRain: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2009 },
  // /brands/ pages don't paginate; crawled /tags/notre.
  notre: { date: '2026-11-19', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/novesta.
  novesta: { date: '2026-12-11', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/nowhere.
  nowhere: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/nrml.
  nrml: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/nubian.
  nubian: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2014 },
  // Crawled /tags/nude-project.
  nudeProject: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2025 },
  nudieJeans: { date: '2026-11-22', complete: true, lastPage: 3, oldestYear: 2010 },
  numberNine: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2007 },
  nunoGama: { date: '2026-12-08', complete: true, noArchive: true },
  oakley: { date: '2026-11-24', complete: true, lastPage: 29, oldestYear: 2007 },
  oamc: { date: '2026-11-25', complete: true, lastPage: 14, oldestYear: 2014 },
  obey: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2007 },
  oddFuture: { date: '2026-11-24', complete: true, lastPage: 30, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/officine-creative.
  officineCreative: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/officine-generale.
  officineGenerale: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/off-the-hook.
  offTheHook: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2010 },
  offWhite: { date: '2026-11-24', complete: true, lastPage: 120, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/oi-polloi.
  oiPolloi: { date: '2026-12-02', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/okayama-denim. Collaborations come mainly from the shop's own blog (71 pages, Dec 2011–Nov 2026).
  okayamaDenim: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  oldNavy: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  oliverCabell: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/oliver-peoples.
  oliverPeoples: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2008 },
  // Crawled /tags/oliver-spencer.
  oliverSpencerLabel: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2009 },
  olivierTheyskens: { date: '2026-12-11', complete: true, noArchive: true },
  olympikus: { date: '2026-12-08', complete: true, noArchive: true },
  omega: { date: '2026-12-07', complete: true, lastPage: 18, oldestYear: 2009 },
  omotoDenim: { date: '2026-12-02', complete: true, noArchive: true },
  ondaDeMar: { date: '2026-12-08', complete: true, noArchive: true },
  oneill: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/1ldk.
  oneLdk: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  oneThreeTwoFive: { date: '2026-12-02', complete: true, noArchive: true },
  onitsukaTiger: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/online-ceramics.
  onlineCeramics: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2018 },
  onlyNy: { date: '2026-11-22', complete: true, lastPage: 6, oldestYear: 2008 },
  onRunning: { date: '2026-11-18', complete: true },
  openingCeremony: { date: '2026-11-18', complete: true, lastPage: 32, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/open-yy.
  openYy: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/ordinary-people.
  ordinaryPeople: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/orient.
  orient: { date: '2026-12-12', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/originalfake.
  originalFake: { date: '2026-11-24', complete: true, lastPage: 33, oldestYear: 2007 },
  oris: { date: '2026-12-12', complete: true, lastPage: 3, oldestYear: 2010 },
  orlaKiely: { date: '2026-12-11', complete: true, noArchive: true },
  orSlow: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  osiris: { date: '2026-11-22', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/osklen.
  osklen: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2009 },
  osoi: { date: '2026-12-12', complete: true, noArchive: true },
  ossieClark: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/other-stories.
  otherStories: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/ottolinger.
  ottolinger: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2016 },
  ourLegacy: { date: '2026-11-18', complete: true, lastPage: 16, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/our-legacy-work-shop.
  ourLegacyWorkShop: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/outdoor-products.
  outdoorProducts: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/outdoor-voices.
  outdoorVoices: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/outlier.
  outlier: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2008 },
  ovadia: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  ovo: { date: '2026-11-22', complete: true, lastPage: 35, oldestYear: 2010 },
  pabloRamirez: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/paccbet.
  paccbet: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  packer: { date: '2026-11-19', complete: true, lastPage: 10, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/padmore-barnes.
  padmoreBarnes: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/paige.
  paige: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2013 },
  // /brands/ pages don't paginate; crawled /tags/palace-skateboards to page 56 (Jun 2018), then the all-caps /tags/PALACE/ archive pages 75–101.
  palace: { date: '2026-11-19', complete: true, lastPage: 101, oldestYear: 2010 },
  palladium: { date: '2026-11-18', complete: true, lastPage: 7, oldestYear: 2009 },
  palmAngels: { date: '2026-11-24', complete: true, lastPage: 13, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/palmes.
  palmes: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/palomo-spain.
  palomoSpain: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/paly.
  paly: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2022 },
  panam: { date: '2026-12-07', complete: true, noArchive: true },
  pandora: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/panerai.
  panerai: { date: '2026-12-07', complete: true, lastPage: 11, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/pangaia.
  pangaia: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2019 },
  // Crawled /tags/paper-planes.
  paperPlanes: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/paraboot.
  paraboot: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2008 },
  pariaFarzanehLabel: { date: '2026-11-18', complete: true, lastPage: 3, oldestYear: 2017 },
  parra: { date: '2026-11-26', complete: true, lastPage: 17, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/pas-normal-studios.
  pasNormalStudios: { date: '2026-11-26', complete: true, lastPage: 3, oldestYear: 2020 },
  patagonia: { date: '2026-11-22', complete: true, lastPage: 7, oldestYear: 2009 },
  patbo: { date: '2026-12-08', complete: true, noArchive: true },
  patekPhilippe: { date: '2026-12-07', complete: true, lastPage: 17, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/patrick-church.
  patrickChurch: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  patrickCox: { date: '2026-12-08', complete: true, noArchive: true },
  patta: { date: '2026-11-24', complete: true, lastPage: 38, oldestYear: 2008 },
  paulaRaia: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/paul-frank.
  paulFrank: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/paul-shark.
  paulShark: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2020 },
  paulSmith: { date: '2026-11-18', complete: true },
  paynterJacketCo: { date: '2026-11-25', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/pdf.
  pdf: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/peacebird-men.
  peacebird: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/peaceminusone.
  peaceminusone: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/pedro-lourenco.
  pedroLourencoLabel: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2014 },
  penalty: { date: '2026-12-08', complete: true, noArchive: true },
  // Crawled /tags/p-e-nation.
  peNation: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2018 },
  pendleton: { date: '2026-11-24', complete: true, lastPage: 14, oldestYear: 2007 },
  penfield: { date: '2026-11-26', complete: true, lastPage: 7, oldestYear: 2007 },
  pepaPombo: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/perfect-moment.
  perfectMoment: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/pam.
  perksAndMini: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2007 },
  perryEllis: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/persol.
  persol: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/peter-do.
  peterDo: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/peter-pilotto.
  peterPilotto: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2009 },
  // /brands/ page redirects; crawled /tags/petit-bateau, plus the Fashion Press collab list.
  petitBateau: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2009 },
  // Crawled /tags/pf-flyers and /tags/p-f-flyers (1 page), plus the brand's own collection list.
  pfFlyers: { date: '2026-11-23', complete: true, lastPage: 9, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/phenomenon.
  phenomenon: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2008 },
  phillipLim: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/pierre-cardin.
  // No /brands/ archive; crawled /tags/pierre-cardin.
  pierreCardin: { date: '2026-12-06', complete: true, lastPage: 1, oldestYear: 2020 },
  pierreHardy: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/piet.
  piet: { date: '2026-12-07', complete: true, lastPage: 3, oldestYear: 2016 },
  pigalleParis: { date: '2026-12-01', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/pilgrim-surf-supply.
  pilgrimSurfSupply: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2014 },
  pinedaCovalin: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/pink-dolphin.
  pinkDolphin: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2013 },
  placesPlusFaces: { date: '2026-11-18', complete: true, lastPage: 2, oldestYear: 2015 },
  // Crawled /tags/pleasures.
  pleasures: { date: '2026-11-23', complete: true, lastPage: 23, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/pleats-please-issey-miyake.
  pleatsPlease: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/poggytheman.
  poggytheman: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  pointerBrand: { date: '2026-11-25', complete: true, noArchive: true },
  pointerFootwear: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2008 },
  // /brands/ pages don't paginate; crawled /tags/polar-skate-co.
  polarSkateCo: { date: '2026-11-20', complete: true, lastPage: 2, oldestYear: 2014 },
  pollini: { date: '2026-12-11', complete: true, noArchive: true },
  poloRalphLauren: { date: '2026-11-22', complete: true },
  pony: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2007 },
  popTradingCompany: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/porter-classic.
  porterClassic: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2008 },
  porterYoshida: { date: '2026-11-17', complete: true },
  // No /brands/ archive; crawled /tags/post-archive-faction.
  postArchiveFaction: { date: '2026-11-29', complete: true, lastPage: 6, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/potr.
  potr: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/ppaco.
  ppaco: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2024 },
  prada: { date: '2026-11-26', complete: true, lastPage: 46, oldestYear: 2008 },
  preen: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/pretty-green.
  prettyGreen: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/primark.
  primark: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  primitive: { date: '2026-11-26', complete: true, lastPage: 7, oldestYear: 2008 },
  pringleOfScotland: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/printemps.
  printemps: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/private-white-vc.
  privateWhiteVc: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/proenza-schouler.
  proenzaSchouler: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/pro-keds.
  proKeds: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2008 },
  // /brands/ pages redirect; crawled /tags/proleta-re-art and /jp/tags/proleta-re-art.
  proletaReArt: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/pronounce.
  pronounce: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  prune: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ps-paul-smith.
  psPaulSmith: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  publicSchool: { date: '2026-11-25', complete: true, lastPage: 13, oldestYear: 2008 },
  publishBrand: { date: '2026-11-29', complete: true, lastPage: 6, oldestYear: 2010 },
  pullAndBear: { date: '2026-12-01', complete: true, noArchive: true },
  // Pages 171-175 were read through the uppercase /tags/PUMA/ archive (pages 171-178).
  puma: { date: '2026-11-18', complete: true, lastPage: 178, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/pure-blue-japan.
  pureBlueJapan: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2010 },
  pushbutton: { date: '2026-12-02', complete: true, noArchive: true },
  pyerMoss: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/pyrenex.
  pyrenex: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/pyrex-vision.
  pyrexVision: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  quiksilver: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/paco-rabanne.
  rabanne: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/rachel-comey.
  rachelComey: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/raeburn and /tags/christopher-raeburn.
  raeburn: { date: '2026-11-30', complete: true, lastPage: 8, oldestYear: 2009 },
  rafSimonsLabel: { date: '2026-11-24', complete: true, lastPage: 60, oldestYear: 2007 },
  ragAndBone: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2008 },
  rahulMishra: { date: '2026-12-02', complete: true, noArchive: true },
  rains: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2013 },
  raisedByWolves: { date: '2026-11-26', complete: true, lastPage: 4, oldestYear: 2008 },
  rajeshPratapSingh: { date: '2026-12-07', complete: true, noArchive: true },
  ralphAndRusso: { date: '2026-12-06', complete: true, noArchive: true },
  ralphLauren: { date: '2026-11-22', complete: true },
  // No /brands/ archive; crawled /tags/ralph-lauren-purple-label.
  ralphLaurenPurpleLabel: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/ramidus.
  ramidus: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/rancourt-co.
  rancourt: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  randomIdentities: { date: '2026-11-19', complete: true, lastPage: 2, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/rapha.
  rapha: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2009 },
  rapsodia: { date: '2026-12-07', complete: true, noArchive: true },
  rayBan: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2008 },
  // /brands/ page redirects; crawled /tags/ray-beams, plus the Fashion Press collab list.
  rayBeams: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2018 },
  raymond: { date: '2026-12-07', complete: true, noArchive: true },
  readymade: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/the-real-mccoys.
  realMccoys: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/realtree.
  realtree: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2009 },
  // Crawled /tags/rebel8.
  rebel8: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2008 },
  reDone: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/red-wing.
  redWing: { date: '2026-11-24', complete: true, lastPage: 9, oldestYear: 2007 },
  // Pages 171+ were read through the uppercase /tags/Reebok/ archive (pages 171-195).
  reebok: { date: '2026-11-18', complete: true, lastPage: 195, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/reese-cooper.
  reeseCooper: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2017 },
  reformation: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/regal-shoe-co.
  regalShoeCo: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2025 },
  regulationYohjiYamamoto: { date: '2026-12-01', complete: true, noArchive: true },
  reigningChamp: { date: '2026-11-24', complete: true, lastPage: 15, oldestYear: 2007 },
  reima: { date: '2026-12-12', complete: true, noArchive: true },
  reinaldoLourenco: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/rejina-pyo.
  rejinaPyo: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  remiRelief: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  renner: { date: '2026-12-08', complete: true, noArchive: true },
  repetto: { date: '2026-11-19', complete: true, noArchive: true },
  replay: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/represent.
  represent: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2014 },
  reproductionOfFound: { date: '2026-12-01', complete: true, noArchive: true },
  reserva: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/reserved.
  reserved: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/retrosuperfuture.
  retrosuperfuture: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2011 },
  // /brands/ pages redirect; crawled /tags/reyn-spooner.
  reynSpooner: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2010 },
  rhStudio: { date: '2026-12-12', complete: true, noArchive: true },
  rhude: { date: '2026-11-30', complete: true, lastPage: 8, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/richard-malone.
  richardMalone: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/richard-mille.
  richardMille: { date: '2026-12-07', complete: true, lastPage: 10, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/richard-quinn.
  richardQuinn: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  // /brands/ page redirects; crawled /tags/rick-owens, /tags/drkshdw and /tags/rick-owens-drkshdw, plus the Fashion Press collab list.
  rickOwens: { date: '2026-11-24', complete: true, lastPage: 44, oldestYear: 2009 },
  rickySarkany: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/rider.
  rider: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/rier.
  rier: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  rimowa: { date: '2026-11-19', complete: true, lastPage: 20, oldestYear: 2008 },
  ripndip: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2015 },
  rituKumar: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/river-island.
  riverIsland: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2012 },
  roa: { date: '2026-12-01', complete: true, lastPage: 6, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/robert-clergerie.
  robertClergerie: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/robert-geller.
  robertGellerLabel: { date: '2026-11-26', complete: true, lastPage: 6, oldestYear: 2008 },
  robertoCavalli: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  robertoCoin: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/robert-wun.
  robertWun: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2026 },
  rocawear: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/rockport.
  rockport: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/rocky-mountain-featherbed.
  rockyMountainFeatherbed: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/rodarte.
  rodarte: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/roden-gray.
  rodenGray: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2009 },
  rogerDubuis: { date: '2026-12-12', complete: true, lastPage: 4, oldestYear: 2018 },
  rogerVivier: { date: '2026-12-11', complete: true, noArchive: true },
  rohitBal: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/rokh.
  rokh: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/roksanda.
  roksanda: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  roku6: { date: '2026-12-02', complete: true, noArchive: true },
  rolandMouretLabel: { date: '2026-12-01', complete: true, noArchive: true },
  rolex: { date: '2026-12-07', complete: true, lastPage: 40, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/rombaut.
  rombaut: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/romeo-gigli.
  romeoGigli: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2013 },
  ronaldoFraga: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/ron-herman.
  ronHerman: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/ronning.
  ronning: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  rooney: { date: '2026-12-02', complete: true, noArchive: true },
  roots: { date: '2026-11-18', complete: true },
  rosaCha: { date: '2026-12-08', complete: true, noArchive: true },
  rothco: { date: '2026-11-18', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/rowing-blazers.
  rowingBlazers: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2018 },
  roxy: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/rrl.
  rrl: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  // /brands/ pages redirect; crawled /tags/rsvp-gallery.
  rsvpGallery: { date: '2026-11-20', complete: true, lastPage: 8, oldestYear: 2009 },
  ruibuilt: { date: '2026-12-02', complete: true, noArchive: true },
  rukka: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/russell-athletic.
  russellAthletic: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/rvca.
  rvca: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2007 },
  sabyasachi: { date: '2026-12-01', complete: true, noArchive: true },
  sacai: { date: '2026-11-24', complete: true, lastPage: 42, oldestYear: 2010 },
  sacoorBrothers: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/sage-nation.
  sageNation: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2020 },
  saintAlfred: { date: '2026-11-19', complete: true, lastPage: 4, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/saint-james.
  saintJames: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2010 },
  saintLaurent: { date: '2026-11-26', complete: true, lastPage: 35, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/saint-michael.
  saintMichael: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2020 },
  saintwoods: { date: '2026-11-19', complete: true, lastPage: 3, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/saks-fifth-avenue.
  saksFifthAvenue: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2011 },
  salinas: { date: '2026-12-08', complete: true, noArchive: true },
  salomon: { date: '2026-11-24', complete: true, lastPage: 40, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/samsoe-samsoe.
  samsoeSamsoe: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/samsonite, plus the Fashion Press collab list.
  samsonite: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2008 },
  samuji: { date: '2026-12-12', complete: true, noArchive: true },
  samuraiJeans: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/sanchez-kane.
  sanchezKane: { date: '2026-12-07', complete: true, lastPage: 1, oldestYear: 2017 },
  sandqvist: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2009 },
  sandro: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/sandy-liang.
  sandyLiang: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2020 },
  sanjo: { date: '2026-12-08', complete: true, noArchive: true },
  sankuanz: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2017 },
  // Crawled /tags/santa-cruz and /jp/tags/santa-cruz.
  santaCruzSkateboards: { date: '2026-11-22', complete: true, lastPage: 3, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/sashiko-gals.
  sashikoGals: { date: '2026-11-30', complete: true, lastPage: 2, oldestYear: 2025 },
  sasquatchfabrix: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/satisfy.
  satisfy: { date: '2026-12-01', complete: true, lastPage: 8, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/satoshi-nakamoto.
  satoshiNakamoto: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2024 },
  // Crawled /tags/saturdays-nyc, /tags/saturdays-surf-nyc (4 pages) and /tags/saturdays-surf (1 page), plus the Fashion Press collab list.
  saturdaysNyc: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2010 },
  satyaPaul: { date: '2026-12-07', complete: true, noArchive: true },
  saucony: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/saul-nash.
  saulNash: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/saysky.
  saysky: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  scarosso: { date: '2026-12-01', complete: true, noArchive: true },
  scarpa: { date: '2026-12-12', complete: true, noArchive: true },
  scholl: { date: '2026-12-01', complete: true, noArchive: true },
  // Crawled /tags/schott.
  schott: { date: '2026-11-24', complete: true, lastPage: 7, oldestYear: 2008 },
  schutz: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/scotch-soda.
  scotchAndSoda: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/scye.
  scye: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/s-double.
  sDouble: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  seanJohn: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/sears.
  sears: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/sebago.
  sebago: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/second-layer.
  secondLayer: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/sefr.
  sefr: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2019 },
  seiko: { date: '2026-12-07', complete: true, lastPage: 21, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/selfridges.
  selfridges: { date: '2026-12-01', complete: true, lastPage: 10, oldestYear: 2009 },
  sergioRossi: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  sergioTacchini: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2016 },
  // /tags/serpentine covers the London gallery, not this store; web searches only.
  serpentine: { date: '2026-12-02', complete: true, noArchive: true },
  serpuiMarie: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/setchu.
  setchu: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2023 },
  sevenForAllMankind: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/017.
  seventeenShop: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/sezane.
  sezane: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/shanghai-tang.
  shanghaiTang: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  shangXia: { date: '2026-12-08', complete: true, noArchive: true },
  shantnuNikhil: { date: '2026-12-07', complete: true, noArchive: true },
  shiatzyChen: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/shinyakozuka and /tags/shinya-kozuka.
  shinyakozuka: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/shushu-tong.
  shushuTong: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/siberia-hills.
  siberiaHills: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/simone-rocha.
  simoneRocha: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/simons.
  simons: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/sinead-odwyer.
  sineadODwyer: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/sivasdescalzo.
  sivasdescalzo: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  sixEightSix: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/16arlington.
  sixteenArlington: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/66north.
  sixtySixNorth: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/size.
  sizeShop: { date: '2026-11-24', complete: true, lastPage: 30, oldestYear: 2008 },
  skechers: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/skims.
  skims: { date: '2026-11-25', complete: true, lastPage: 8, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/sky-high-farm.
  skyHighFarmGoods: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/slam-jam.
  slamJam: { date: '2026-11-24', complete: true, lastPage: 20, oldestYear: 2008 },
  smartwool: { date: '2026-12-01', complete: true, noArchive: true },
  smythe: { date: '2026-12-02', complete: true, noArchive: true },
  sneakerFreaker: { date: '2026-11-19', complete: true, lastPage: 9, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/sneaker-politics.
  sneakerPolitics: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2008 },
  sneakersnstuff: { date: '2026-11-19', complete: true, lastPage: 14, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/snidel and the Fashion Press collab list.
  snidel: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2015 },
  // Also read the Fashion Press collab list.
  snowPeak: { date: '2026-11-24', complete: true, lastPage: 13, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/s-n-s-herning.
  snsHerning: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/soar-running.
  soarRunning: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // /brands/ pages don't paginate; crawled /tags/social-status.
  socialStatus: { date: '2026-11-19', complete: true, lastPage: 8, oldestYear: 2012 },
  solAlpaca: { date: '2026-12-08', complete: true, noArchive: true },
  // Crawled /tags/solebox.
  solebox: { date: '2026-11-24', complete: true, lastPage: 12, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/solid-homme.
  solidHomme: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  solovair: { date: '2026-11-18', complete: true },
  // Crawled /brands/song-for-the-mute (4 pages) and the fuller /tags/song-for-the-mute.
  songForTheMute: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/songzio.
  songzio: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/sonia-rykiel.
  soniaRykiel: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/sophia-kokosalaki.
  sophiaKokosalaki: { date: '2026-12-11', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/sophnet.
  sophnet: { date: '2026-11-24', complete: true, lastPage: 53, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/sorel.
  sorel: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/soshiotsuki.
  soshiotsuki: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2025 },
  // No /brands/ archive; crawled /tags/soulgoods.
  soulgoods: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  soulland: { date: '2026-11-29', complete: true, lastPage: 8, oldestYear: 2009 },
  south2West8: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/sp5der.
  sp5der: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2024 },
  sperry: { date: '2026-11-22', complete: true, lastPage: 7, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/spiewak.
  spiewak: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  spitfire: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/sporty-rich.
  sportyAndRich: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/spunge.
  spunge: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/spyder.
  spyder: { date: '2026-11-30', complete: true, lastPage: 3, oldestYear: 2015 },
  // Crawled /tags/s-r-studio-la-ca and /tags/sterling-ruby.
  srStudio: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2014 },
  // Read through the /tags/ssense/ archive (/brands/ssense/page/N repeats page 1).
  ssense: { date: '2026-11-19', complete: true, lastPage: 45, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/ssstein.
  ssstein: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2026 },
  ssur: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/ssz.
  ssz: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/staffonly.
  staffonly: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  stampd: { date: '2026-12-01', complete: true, lastPage: 15, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/stance.
  stance: { date: '2026-11-30', complete: true, lastPage: 4, oldestYear: 2013 },
  standardAndStrange: { date: '2026-12-02', complete: true, noArchive: true },
  standOil: { date: '2026-12-12', complete: true, noArchive: true },
  staple: { date: '2026-11-18', complete: true, lastPage: 16, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/starter.
  starter: { date: '2026-12-01', complete: true, lastPage: 5, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/staud.
  staud: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/stefan-cooke.
  stefanCooke: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  steinunn: { date: '2026-12-12', complete: true, noArchive: true },
  stellaMcCartney: { date: '2026-11-18', complete: true, lastPage: 5, oldestYear: 2011 },
  // Crawled /tags/stephan-schneider.
  stephanSchneider: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/stephen-jones.
  stephenJonesMillinery: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  // Crawled /tags/stepney-workers-club, plus the brand's own blog.
  stepneyWorkersClub: { date: '2026-11-23', complete: true, lastPage: 2, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/stetson.
  stetson: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2010 },
  stoneIsland: { date: '2026-11-18', complete: true, lastPage: 49, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/stone-island-marina.
  stoneIslandMarina: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/stone-island-shadow-project.
  stoneIslandShadowProject: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2012 },
  storyMfg: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/stray-rats.
  strayRats: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2011 },
  strenesse: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/studio-189.
  studio189: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/studio-dartisan.
  studioDartisan: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2009 },
  studioF: { date: '2026-12-08', complete: true, noArchive: true },
  studioNicholson: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2019 },
  // /brands/ page redirects; crawled /tags/studio-seven and /jp/tags/studio-seven (2 pages each) and /tags/seven, plus the Fashion Press collab list and the brand's own news (2021+).
  studioSeven: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/studious.
  studious: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2012 },
  // Pages 89+ were read through the all-caps /tags/STUSSY/ archive (pages 98–173).
  stussy: { date: '2026-11-19', complete: true, lastPage: 173, oldestYear: 2007 },
  stutterheim: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2011 },
  subu: { date: '2026-11-18', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/sueundercover.
  sueUndercover: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // /brands/ pages redirect; crawled /tags/sugarhill.
  sugarhill: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2019 },
  suicoke: { date: '2026-11-24', complete: true, lastPage: 22, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/sulvam.
  sulvam: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/sunflower.
  sunflower: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/sunnei.
  sunnei: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/sunspel.
  sunspel: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/superga.
  superga: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/supra.
  supra: { date: '2026-11-30', complete: true, lastPage: 23, oldestYear: 2007 },
  supreme: { date: '2026-11-19', complete: true, lastPage: 199, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/supriya-lele.
  supriyaLele: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  suspiciousAntwerp: { date: '2026-11-25', complete: true, noArchive: true },
  suus: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/svrn.
  svrn: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  swarovski: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2007 },
  swatch: { date: '2026-12-07', complete: true, lastPage: 10, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/swear-london.
  swearLondon: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2018 },
  sweatyBetty: { date: '2026-11-24', complete: true, noArchive: true },
  syte: { date: '2026-11-20', complete: true, lastPage: 2, oldestYear: 2012 },
  tabio: { date: '2026-12-01', complete: true, noArchive: true },
  tagHeuer: { date: '2026-12-07', complete: true, lastPage: 17, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/taikan.
  taikan: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/tailor-toyo.
  tailorToyo: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/taion.
  taion: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2020 },
  tannerGoods: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2010 },
  tapout: { date: '2026-12-02', complete: true, noArchive: true },
  tarunTahiliani: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/tarvas.
  tarvas: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2020 },
  taylorStitch: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/teatora.
  teatora: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/ted-baker.
  tedBaker: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  tedLapidus: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/tekla.
  tekla: { date: '2026-11-30', complete: true, lastPage: 6, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/telfar.
  telfar: { date: '2026-11-30', complete: true, lastPage: 8, oldestYear: 2017 },
  // Crawled /tags/tellason.
  tellason: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  temperley: { date: '2026-12-11', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/templa.
  templa: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/ten-c.
  tenC: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  tenCorsoComo: { date: '2026-11-19', complete: true, lastPage: 4, oldestYear: 2008 },
  tenDeep: { date: '2026-11-18', complete: true, lastPage: 10, oldestYear: 2011 },
  teva: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/thames-mmxx.
  thamesMmxx: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2019 },
  theAByBeams: { date: '2026-12-02', complete: true, noArchive: true },
  theAllotment: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/the-attico.
  theAttico: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  thebeMagugu: { date: '2026-11-18', complete: true, lastPage: 1, oldestYear: 2019 },
  // /brands/ pages don't paginate; crawled /tags/the-broken-arm.
  theBrokenArm: { date: '2026-11-20', complete: true, lastPage: 3, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/the-elder-statesman.
  theElderStatesman: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/the-fourness.
  theFourness: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2014 },
  // Pages 28+ were read through the all-caps /tags/THE-HUNDREDS/ archive (pages 32–49).
  theHundreds: { date: '2026-11-19', complete: true, lastPage: 49, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/the-kooples.
  theKooples: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/the-new-originals.
  theNewOriginals: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2017 },
  theNorthFace: { date: '2026-11-18', complete: true },
  theNorthFacePurpleLabel: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2010 },
  theory: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/the-quiet-life.
  theQuietLife: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/the-row.
  theRow: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/the-shepherd-undercover.
  theShepherdUndercover: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2016 },
  // Crawled /tags/takahiromiyashitathesoloist, /tags/takahiromiyashita-the-soloist (3 pages) and /tags/the-soloist (1 page).
  theSoloist: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2012 },
  theSouledStore: { date: '2026-12-07', complete: true, noArchive: true },
  theViridiAnne: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/the-webster.
  theWebster: { date: '2026-12-02', complete: true, lastPage: 6, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/032c.
  thirtyTwoC: { date: '2026-11-25', complete: true, lastPage: 11, oldestYear: 2011 },
  thisisneverthat: { date: '2026-11-24', complete: true, lastPage: 12, oldestYear: 2013 },
  thomasMason: { date: '2026-12-02', complete: true, noArchive: true },
  thomasSabo: { date: '2026-12-12', complete: true, noArchive: true },
  thomBrowne: { date: '2026-11-25', complete: true, lastPage: 29, oldestYear: 2008 },
  thrasher: { date: '2026-11-24', complete: true, lastPage: 12, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/3-paradis.
  threeParadis: { date: '2026-12-01', complete: true, lastPage: 7, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/3sixteen.
  threeSixteen: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2007 },
  // Crawled /brands/361 and /tags/361-degrees.
  threeSixtyOne: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/thug-club.
  thugClub: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2022 },
  tiffanyAndCo: { date: '2026-11-25', complete: true, lastPage: 13, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/tilak.
  tilak: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  // Crawled /tags/tilley.
  tilley: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2020 },
  timberland: { date: '2026-11-18', complete: true, lastPage: 42, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/timbuk2.
  timbuk2: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  timex: { date: '2026-11-25', complete: true, lastPage: 15, oldestYear: 2008 },
  timVanSteenbergen: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/tissot.
  tissot: { date: '2026-12-07', complete: true, lastPage: 3, oldestYear: 2012 },
  titan: { date: '2026-12-12', complete: true, noArchive: true },
  tnt: { date: '2026-12-02', complete: true, noArchive: true },
  // /brands/ page redirects; crawled /tags/todd-snyder.
  toddSnyder: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2012 },
  tods: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/toga.
  toga: { date: '2026-11-24', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/to-ki-to.
  tokito: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/tokyo-james.
  tokyoJames: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  tomFord: { date: '2026-12-01', complete: true, lastPage: 10, oldestYear: 2008 },
  tommyBahama: { date: '2026-11-23', complete: true, noArchive: true },
  tommyHilfiger: { date: '2026-11-18', complete: true },
  tommyJeans: { date: '2026-11-25', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/tomo-koizumi.
  tomoKoizumi: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/tomorrowland (mostly the music festival).
  tomorrowland: { date: '2026-11-25', complete: true, lastPage: 3, oldestYear: 2010 },
  // Crawled /tags/tom-sachs.
  tomSachsStudio: { date: '2026-11-20', complete: true, lastPage: 17, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/tom-wood.
  tomWood: { date: '2026-12-07', complete: true, lastPage: 2, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/toogood.
  toogood: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/topologie.
  topologie: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/topper.
  topper: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2008 },
  topshop: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2008 },
  toriRichard: { date: '2026-11-23', complete: true, noArchive: true },
  totto: { date: '2026-12-08', complete: true, noArchive: true },
  trackField: { date: '2026-12-08', complete: true, noArchive: true },
  tramando: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/trapstar.
  trapstar: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2013 },
  // /brands/ pages don't paginate; crawled /tags/tres-bien.
  tresBien: { date: '2026-12-02', complete: true, lastPage: 8, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/tretorn.
  tretorn: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2007 },
  trickers: { date: '2026-11-19', complete: true, lastPage: 10, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/tripster.
  tripster: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2010 },
  triton: { date: '2026-12-08', complete: true, noArchive: true },
  trueReligion: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/trussardi.
  trussardi: { date: '2026-12-08', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/tss.
  tss: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/tsumori-chisato.
  tsumoriChisato: { date: '2026-11-26', complete: true, lastPage: 1, oldestYear: 2008 },
  ttswtrs: { date: '2026-12-02', complete: true, noArchive: true },
  tudor: { date: '2026-12-07', complete: true, lastPage: 8, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/tumi.
  tumi: { date: '2026-11-25', complete: true, lastPage: 7, oldestYear: 2009 },
  // Crawled /tags/24karats.
  twentyFourKarats: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/24-kilates.
  twentyFourKilates: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/24s.
  twentyFourS: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2019 },
  // No /brands/ archive; crawled /tags/twojeys.
  twoJeys: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  twoness: { date: '2026-12-01', complete: true, noArchive: true },
  // Crawled /tags/ubiq, which mixes the Philadelphia shop with the Japanese footwear label UBIQ.
  ubiq: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2007 },
  ugg: { date: '2026-11-18', complete: true, lastPage: 12, oldestYear: 2008 },
  ulysseNardin: { date: '2026-12-12', complete: true, lastPage: 5, oldestYear: 2017 },
  umaWang: { date: '2026-12-02', complete: true, noArchive: true },
  umbro: { date: '2026-11-18', complete: true, lastPage: 13, oldestYear: 2007 },
  undefeated: { date: '2026-11-18', complete: true, lastPage: 66, oldestYear: 2007 },
  underArmour: { date: '2026-11-25', complete: true, lastPage: 34, oldestYear: 2011 },
  undercover: { date: '2026-11-22', complete: true, lastPage: 88, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/undercoverism.
  undercoverism: { date: '2026-12-08', complete: true, lastPage: 4, oldestYear: 2008 },
  uniformExperiment: { date: '2026-11-24', complete: true, lastPage: 27, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/union-los-angeles.
  unionLosAngeles: { date: '2026-11-24', complete: true, lastPage: 11, oldestYear: 2012 },
  uniqlo: { date: '2026-11-24', complete: true, lastPage: 40, oldestYear: 2007 },
  // /brands/ pages redirect; crawled /tags/united-arrows.
  unitedArrows: { date: '2026-11-23', complete: true, lastPage: 20, oldestYear: 2007 },
  unitedArrowsAndSons: { date: '2026-11-24', complete: true, lastPage: 9, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/universal-works.
  universalWorks: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2010 },
  // Crawled /tags/upper-playground.
  upperPlayground: { date: '2026-11-24', complete: true, lastPage: 8, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/up-there.
  upThere: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/urban-outfitters.
  urbanOutfitters: { date: '2026-12-02', complete: true, lastPage: 4, oldestYear: 2009 },
  // /brands/ page redirects; crawled /tags/urban-research, plus the Fashion Press collab list.
  urbanResearch: { date: '2026-11-24', complete: true, lastPage: 2, oldestYear: 2010 },
  urbanRevivo: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/vacheron-constantin.
  vacheronConstantin: { date: '2026-12-07', complete: true, lastPage: 7, oldestYear: 2015 },
  valentino: { date: '2026-11-25', complete: true, lastPage: 17, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/valextra.
  valextra: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2008 },
  // Crawled /tags/van-cleef-arpels.
  vanCleefArpels: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2024 },
  // No /brands/ archive; crawled /tags/vandy-the-pink.
  vandyThePink: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2020 },
  vanessaBruno: { date: '2026-12-11', complete: true, noArchive: true },
  vanessaSeward: { date: '2026-12-11', complete: true, noArchive: true },
  vanHeusen: { date: '2026-12-07', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/vanquish.
  vanquish: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2008 },
  vans: { date: '2026-11-22', complete: true, lastPage: 266, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/vanson-leathers.
  vansonLeathers: { date: '2026-11-26', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/vaquera.
  vaquera: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2017 },
  // No /brands/ archive; crawled /tags/veja.
  veja: { date: '2026-11-26', complete: true, lastPage: 4, oldestYear: 2010 },
  velez: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/veneda-carter.
  venedaCarter: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  veronicaBeard: { date: '2026-12-08', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/veronique-branquinho.
  veroniqueBranquinhoLabel: { date: '2026-11-25', complete: true, lastPage: 1, oldestYear: 2009 },
  versace: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/versace-jeans-couture.
  versaceJeansCouture: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2019 },
  vetements: { date: '2026-11-19', complete: true, lastPage: 31, oldestYear: 2015 },
  viberg: { date: '2026-11-25', complete: true, lastPage: 5, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/victoria-beckham.
  victoriaBeckham: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2012 },
  victoriasSecret: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/victory-sportswear.
  victorySportswear: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/viktor-rolf.
  viktorAndRolf: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/vilebrequin.
  vilebrequin: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2019 },
  vineyardVines: { date: '2026-11-18', complete: true, noArchive: true },
  // Also read the Fashion Press collab list.
  visvim: { date: '2026-11-24', complete: true, lastPage: 110, oldestYear: 2007 },
  vitkac: { date: '2026-12-02', complete: true, noArchive: true },
  vivara: { date: '2026-12-08', complete: true, noArchive: true },
  vivienneWestwood: { date: '2026-11-25', complete: true, lastPage: 10, oldestYear: 2008 },
  vixPaulaHermanny: { date: '2026-12-08', complete: true, noArchive: true },
  vlone: { date: '2026-11-22', complete: true, lastPage: 9, oldestYear: 2015 },
  volcom: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2011 },
  vonDutch: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/voo-store.
  vooStore: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2015 },
  // No /brands/ archive; crawled /tags/vuja-de.
  vujaDe: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2025 },
  vuokko: { date: '2026-12-12', complete: true, noArchive: true },
  wackoMaria: { date: '2026-11-17', complete: true },
  // /brands/ pages don't paginate; crawled /tags/wales-bonner.
  walesBonner: { date: '2026-11-22', complete: true, lastPage: 10, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/walk-of-shame.
  walkOfShame: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2018 },
  walterVanBeirendonck: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/warby-parker.
  warbyParker: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2010 },
  // No /brands/ archive; crawled /tags/wardrobe-nyc.
  wardrobeNyc: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2017 },
  warehouseCo: { date: '2026-12-01', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/warren-lotas.
  warrenLotas: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2016 },
  // No /brands/ archive; crawled /tags/wasted-youth.
  wastedYouth: { date: '2026-11-25', complete: true, lastPage: 6, oldestYear: 2018 },
  // Crawled /tags/wax-london.
  waxLondon: { date: '2026-11-24', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/we11done.
  we11done: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2020 },
  // No /brands/ archive; crawled /tags/weekday.
  weekday: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2011 },
  // No /brands/ archive; crawled /tags/wesco.
  wesco: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/weston.
  weston: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2012 },
  wForWoman: { date: '2026-12-07', complete: true, noArchive: true },
  whiteMountaineering: { date: '2026-11-22', complete: true, lastPage: 30, oldestYear: 2008 },
  // Crawled /tags/whiz, /tags/whiz-limited (5 pages) and /tags/whizlimited (1 page), plus the Fashion Press collab list.
  whizLimited: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2007 },
  // Crawled /tags/wildside-yohji-yamamoto.
  wildsideYohjiYamamoto: { date: '2026-11-20', complete: true, lastPage: 4, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/wild-things.
  wildThings: { date: '2026-12-01', complete: true, lastPage: 3, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/willy-chavarria.
  willyChavarria: { date: '2026-11-29', complete: true, lastPage: 10, oldestYear: 2016 },
  // Crawled /tags/wind-and-sea and the Japanese /jp/tags/wind-and-sea (6 pages).
  windAndSea: { date: '2026-11-22', complete: true, lastPage: 8, oldestYear: 2019 },
  wingsHorns: { date: '2026-12-01', complete: true, lastPage: 11, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/wism.
  wism: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2012 },
  // No /brands/ archive; crawled /tags/wolford.
  wolford: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2022 },
  // No /brands/ archive; crawled /tags/wolfs-head.
  wolfsHead: { date: '2026-11-24', complete: true, lastPage: 4, oldestYear: 2008 },
  // No /brands/ archive; crawled /tags/won-hundred.
  wonHundred: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2011 },
  woodWood: { date: '2026-11-24', complete: true, lastPage: 17, oldestYear: 2007 },
  woolrich: { date: '2026-11-24', complete: true, lastPage: 6, oldestYear: 2010 },
  wooyoungmi: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2010 },
  wrangler: { date: '2026-11-24', complete: true, lastPage: 5, oldestYear: 2009 },
  wrongWeather: { date: '2026-12-02', complete: true, noArchive: true },
  wtaps: { date: '2026-11-18', complete: true, lastPage: 41, oldestYear: 2007 },
  xanderZhou: { date: '2026-12-02', complete: true, noArchive: true },
  xandres: { date: '2026-12-12', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/x-girl.
  xGirl: { date: '2026-12-01', complete: true, lastPage: 2, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/xlarge.
  xlarge: { date: '2026-11-24', complete: true, lastPage: 21, oldestYear: 2007 },
  // No /brands/ archive; crawled /tags/xlim.
  xlim: { date: '2026-12-02', complete: true, lastPage: 3, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/xtep.
  xtep: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2019 },
  y3: { date: '2026-11-30', complete: true, lastPage: 39, oldestYear: 2007 },
  yakampot: { date: '2026-12-07', complete: true, noArchive: true },
  yeezy: { date: '2026-11-26', complete: true, lastPage: 75, oldestYear: 2014 },
  // No /brands/ archive; crawled /tags/yeseyesee.
  yeseyesee: { date: '2026-11-30', complete: true, lastPage: 1, oldestYear: 2021 },
  // No /brands/ archive; crawled /tags/ymc.
  ymc: { date: '2026-11-25', complete: true, lastPage: 10, oldestYear: 2008 },
  yohjiYamamoto: { date: '2026-11-20', complete: true, lastPage: 46, oldestYear: 2008 },
  // Crawled /tags/yohji-yamamoto-pour-homme.
  yohjiYamamotoPourHomme: { date: '2026-11-20', complete: true, lastPage: 2, oldestYear: 2017 },
  yoichiNagasawa: { date: '2026-11-26', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/yoke.
  yoke: { date: '2026-12-01', complete: true, lastPage: 1, oldestYear: 2023 },
  // No /brands/ archive; crawled /tags/yoox.
  yoox: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2015 },
  // Crawled /tags/youths-in-balaclava.
  youthsInBalaclava: { date: '2026-11-23', complete: true, lastPage: 1, oldestYear: 2018 },
  // No /brands/ archive; crawled /tags/y-project.
  yProject: { date: '2026-11-26', complete: true, lastPage: 5, oldestYear: 2017 },
  // No /brands/ archive (404); crawled /tags/ys.
  ys: { date: '2026-11-20', complete: true, lastPage: 3, oldestYear: 2014 },
  yuketen: { date: '2026-12-01', complete: true, lastPage: 9, oldestYear: 2009 },
  // No /brands/ archive; crawled /tags/yume-yume.
  yumeYume: { date: '2026-12-02', complete: true, lastPage: 1, oldestYear: 2022 },
  zandraRhodes: { date: '2026-12-02', complete: true, noArchive: true },
  // No /brands/ archive; crawled /tags/zanerobe.
  zanerobe: { date: '2026-12-02', complete: true, lastPage: 2, oldestYear: 2013 },
  zara: { date: '2026-11-30', complete: true, lastPage: 5, oldestYear: 2012 },
  zegna: { date: '2026-11-18', complete: true },
  // No /brands/ archive; crawled /tags/zellerfeld.
  zellerfeld: { date: '2026-11-25', complete: true, lastPage: 4, oldestYear: 2021 },
  zenith: { date: '2026-12-07', complete: true, lastPage: 10, oldestYear: 2013 },
  // No /brands/ archive; crawled /tags/zero-maria-cornejo.
  zeroMariaCornejo: { date: '2026-12-08', complete: true, lastPage: 1, oldestYear: 2011 },
  zoOn: { date: '2026-12-12', complete: true, noArchive: true },
  zooYork: { date: '2026-12-01', complete: true, lastPage: 4, oldestYear: 2008 },
  zuhairMurad: { date: '2026-12-06', complete: true, noArchive: true },
} satisfies Partial<Record<HouseId, CollabSearch>>;
