/**
 * Standardized awards and honours. Designers reference these ids in their
 * `awards` list (designers.ts), so spellings and grades stay consistent.
 *
 * One value per distinct award and grade: an OBE and a CBE are separate
 * values, as are Chevalier and Officier of the Legion of Honour. A renamed
 * award keeps one value (the CFDA Lifetime Achievement Award was the
 * Geoffrey Beene Lifetime Achievement Award). Add new values here, grouped
 * by presenter, before recording a designer's award, and give each a
 * `presenter` from PresenterId (add a new presenter there first).
 */
export enum AwardId {
  // Council of Fashion Designers of America
  CfdaWomenswearDesigner = 'cfdaWomenswearDesigner',
  CfdaMenswearDesigner = 'cfdaMenswearDesigner',
  CfdaAccessoriesDesigner = 'cfdaAccessoriesDesigner',
  CfdaInternationalAward = 'cfdaInternationalAward',
  CfdaLifetimeAchievement = 'cfdaLifetimeAchievement',
  CfdaEmergingDesigner = 'cfdaEmergingDesigner',
  CfdaSwarovskiAward = 'cfdaSwarovskiAward',
  CfdaPerryEllisAward = 'cfdaPerryEllisAward',
  CfdaFounderAward = 'cfdaFounderAward',
  CfdaFashionIcon = 'cfdaFashionIcon',
  CfdaBoardTribute = 'cfdaBoardTribute',
  CfdaVogueFashionFund = 'cfdaVogueFashionFund',
  CfdaPositiveChange = 'cfdaPositiveChange',
  CfdaInnovationAward = 'cfdaInnovationAward',
  CfdaHumanitarianAward = 'cfdaHumanitarianAward',
  CfdaSpecialAward = 'cfdaSpecialAward',
  // Other American fashion awards
  CotyAward = 'cotyAward',
  NeimanMarcusAward = 'neimanMarcusAward',
  NationalDesignAwardFashion = 'nationalDesignAwardFashion',
  // British Fashion Council: The Fashion Awards (British Fashion Awards)
  BfaDesignerOfTheYear = 'bfaDesignerOfTheYear',
  BfaBritishWomenswear = 'bfaBritishWomenswear',
  BfaBritishMenswear = 'bfaBritishMenswear',
  BfaAccessoriesDesigner = 'bfaAccessoriesDesigner',
  BfaInternationalDesigner = 'bfaInternationalDesigner',
  BfaEmergingDesigner = 'bfaEmergingDesigner',
  BfaOutstandingAchievement = 'bfaOutstandingAchievement',
  BfaSpecialRecognition = 'bfaSpecialRecognition',
  BfaIsabellaBlow = 'bfaIsabellaBlow',
  BfaTrailblazer = 'bfaTrailblazer',
  BfaNewEstablishment = 'bfaNewEstablishment',
  BfaEstablishmentDesigner = 'bfaEstablishmentDesigner',
  BfaRedCarpet = 'bfaRedCarpet',
  BfaBrandOfTheYear = 'bfaBrandOfTheYear',
  BfaUrbanLuxe = 'bfaUrbanLuxe',
  BfaPositiveChange = 'bfaPositiveChange',
  BfaLeaderOfChange = 'bfaLeaderOfChange',
  BfaIndependentDesigner = 'bfaIndependentDesigner',
  BfaEnterprise = 'bfaEnterprise',
  BfaCollectionOfTheYear = 'bfaCollectionOfTheYear',
  BfaFashionIcon = 'bfaFashionIcon',
  BfaGlamourDesigner = 'bfaGlamourDesigner',
  BfaClassicDesigner = 'bfaClassicDesigner',
  BfaContemporaryDesigner = 'bfaContemporaryDesigner',
  BfaStreetStyle = 'bfaStreetStyle',
  BfaHallOfFame = 'bfaHallOfFame',
  BfaInnovativeDesigner = 'bfaInnovativeDesigner',
  BfaKnitwearDesigner = 'bfaKnitwearDesigner',
  BfaCoutureDesigner = 'bfaCoutureDesigner',
  BfaBespoke = 'bfaBespoke',
  QueenElizabethIIAward = 'queenElizabethIIAward',
  // Fashion prizes
  AndamGrandPrize = 'andamGrandPrize',
  AndamSpecialPrize = 'andamSpecialPrize',
  LvmhPrize = 'lvmhPrize',
  LvmhKarlLagerfeldPrize = 'lvmhKarlLagerfeldPrize',
  LvmhSpecialPrize = 'lvmhSpecialPrize',
  LvmhSavoirFairePrize = 'lvmhSavoirFairePrize',
  LvmhGraduatePrize = 'lvmhGraduatePrize',
  WoolmarkPrize = 'woolmarkPrize',
  HyeresGrandPrix = 'hyeresGrandPrix',
  SwissTextilesAward = 'swissTextilesAward',
  MainichiFashionGrandPrix = 'mainichiFashionGrandPrix',
  MainichiNewcomerPrize = 'mainichiNewcomerPrize',
  SoenAward = 'soenAward',
  SpainNationalFashionDesignAward = 'spainNationalFashionDesignAward',
  // Design and arts
  RoyalDesignerForIndustry = 'royalDesignerForIndustry',
  HonoraryRoyalDesignerForIndustry = 'honoraryRoyalDesignerForIndustry',
  CompassoDOro = 'compassoDOro',
  PraemiumImperiale = 'praemiumImperiale',
  AcademyAwardCostumeDesign = 'academyAwardCostumeDesign',
  // France
  LegionOfHonourChevalier = 'legionOfHonourChevalier',
  LegionOfHonourOfficier = 'legionOfHonourOfficier',
  LegionOfHonourCommandeur = 'legionOfHonourCommandeur',
  LegionOfHonourGrandOfficier = 'legionOfHonourGrandOfficier',
  ArtsEtLettresChevalier = 'artsEtLettresChevalier',
  ArtsEtLettresOfficier = 'artsEtLettresOfficier',
  ArtsEtLettresCommandeur = 'artsEtLettresCommandeur',
  NationalOrderOfMeritChevalier = 'nationalOrderOfMeritChevalier',
  NationalOrderOfMeritOfficier = 'nationalOrderOfMeritOfficier',
  NationalOrderOfMeritCommandeur = 'nationalOrderOfMeritCommandeur',
  // United Kingdom
  Mbe = 'mbe',
  Obe = 'obe',
  Cbe = 'cbe',
  Dbe = 'dbe',
  KnightBachelor = 'knightBachelor',
  CompanionOfHonour = 'companionOfHonour',
  // Italy
  ItalianMeritCommendatore = 'italianMeritCommendatore',
  ItalianMeritGrandeUfficiale = 'italianMeritGrandeUfficiale',
  ItalianMeritGrandCross = 'italianMeritGrandCross',
  ItalianMeritForLabour = 'italianMeritForLabour',
  // Spain
  SpainFineArtsGoldMedal = 'spainFineArtsGoldMedal',
  // Japan
  MedalWithPurpleRibbon = 'medalWithPurpleRibbon',
  PersonOfCulturalMerit = 'personOfCulturalMerit',
  OrderOfCulture = 'orderOfCulture',
}

/**
 * Who presents awards: fashion councils, prize foundations and companies, or a
 * state for its orders and honours. The Awards window files awards under these.
 */
export enum PresenterId {
  Cfda = 'cfda',
  Coty = 'coty',
  NeimanMarcus = 'neimanMarcus',
  CooperHewitt = 'cooperHewitt',
  BritishFashionCouncil = 'britishFashionCouncil',
  Andam = 'andam',
  Lvmh = 'lvmh',
  Woolmark = 'woolmark',
  Hyeres = 'hyeres',
  SwissTextiles = 'swissTextiles',
  Mainichi = 'mainichi',
  Bunka = 'bunka',
  Rsa = 'rsa',
  Adi = 'adi',
  JapanArtAssociation = 'japanArtAssociation',
  Ampas = 'ampas',
  // States, for their orders, decorations and national awards
  France = 'france',
  UnitedKingdom = 'unitedKingdom',
  Italy = 'italy',
  Spain = 'spain',
  Japan = 'japan',
}

export interface PresenterInfo {
  /** Short display name, as the Awards tree lists it. */
  name: string;
  /** The full name, when the short one is an abbreviation. */
  fullName?: string;
  /** A state presenting its orders and honours, filed under State honours. */
  state?: true;
}

export const presenterInfo: Record<PresenterId, PresenterInfo> = {
  [PresenterId.Cfda]: { name: 'CFDA', fullName: 'Council of Fashion Designers of America' },
  [PresenterId.Coty]: { name: 'Coty' },
  [PresenterId.NeimanMarcus]: { name: 'Neiman Marcus' },
  [PresenterId.CooperHewitt]: { name: 'Cooper Hewitt', fullName: 'Cooper Hewitt, Smithsonian Design Museum' },
  [PresenterId.BritishFashionCouncil]: { name: 'British Fashion Council' },
  [PresenterId.Andam]: { name: 'ANDAM', fullName: 'Association Nationale pour le Développement des Arts de la Mode' },
  [PresenterId.Lvmh]: { name: 'LVMH' },
  [PresenterId.Woolmark]: { name: 'The Woolmark Company' },
  [PresenterId.Hyeres]: { name: 'Hyères Festival', fullName: 'Festival International de Mode d’Hyères' },
  [PresenterId.SwissTextiles]: { name: 'Swiss Textiles' },
  [PresenterId.Mainichi]: { name: 'Mainichi Shimbun' },
  [PresenterId.Bunka]: { name: 'Bunka Publishing Bureau' },
  [PresenterId.Rsa]: { name: 'Royal Society of Arts' },
  [PresenterId.Adi]: { name: 'ADI', fullName: 'Associazione per il Disegno Industriale' },
  [PresenterId.JapanArtAssociation]: { name: 'Japan Art Association' },
  [PresenterId.Ampas]: { name: 'Academy of Motion Picture Arts and Sciences' },
  [PresenterId.France]: { name: 'France', state: true },
  [PresenterId.UnitedKingdom]: { name: 'United Kingdom', state: true },
  [PresenterId.Italy]: { name: 'Italy', state: true },
  [PresenterId.Spain]: { name: 'Spain', state: true },
  [PresenterId.Japan]: { name: 'Japan', state: true },
};

export interface AwardInfo {
  /** Display name, including the grade for orders. */
  name: string;
  /** The organization or state that presents it. */
  presenter: PresenterId;
  /** A co-presenter without awards of its own here (Vogue, for the CFDA/Vogue Fashion Fund). */
  with?: string;
}

export const awardInfo: Record<AwardId, AwardInfo> = {
  [AwardId.CfdaWomenswearDesigner]: { name: 'CFDA Womenswear Designer of the Year', presenter: PresenterId.Cfda },
  [AwardId.CfdaMenswearDesigner]: { name: 'CFDA Menswear Designer of the Year', presenter: PresenterId.Cfda },
  [AwardId.CfdaAccessoriesDesigner]: { name: 'CFDA Accessories Designer of the Year', presenter: PresenterId.Cfda },
  [AwardId.CfdaInternationalAward]: { name: 'CFDA International Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaLifetimeAchievement]: { name: 'CFDA Lifetime Achievement Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaEmergingDesigner]: { name: 'CFDA American Emerging Designer of the Year', presenter: PresenterId.Cfda },
  [AwardId.CfdaSwarovskiAward]: { name: 'CFDA Swarovski Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaPerryEllisAward]: { name: 'CFDA Perry Ellis Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaFounderAward]: { name: 'CFDA Founder’s Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaFashionIcon]: { name: 'CFDA Fashion Icon Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaBoardTribute]: { name: 'CFDA Board of Directors’ Tribute', presenter: PresenterId.Cfda },
  [AwardId.CfdaVogueFashionFund]: { name: 'CFDA/Vogue Fashion Fund', presenter: PresenterId.Cfda, with: 'Vogue' },
  [AwardId.CfdaPositiveChange]: { name: 'CFDA Positive Change Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaInnovationAward]: { name: 'CFDA Innovation Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaHumanitarianAward]: { name: 'CFDA Humanitarian Leadership Award', presenter: PresenterId.Cfda },
  [AwardId.CfdaSpecialAward]: { name: 'CFDA Special Award', presenter: PresenterId.Cfda },
  [AwardId.CotyAward]: { name: 'Coty American Fashion Critics’ Award', presenter: PresenterId.Coty },
  [AwardId.NeimanMarcusAward]: { name: 'Neiman Marcus Fashion Award', presenter: PresenterId.NeimanMarcus },
  [AwardId.NationalDesignAwardFashion]: { name: 'National Design Award for Fashion Design', presenter: PresenterId.CooperHewitt },
  [AwardId.BfaDesignerOfTheYear]: { name: 'British Fashion Awards Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaBritishWomenswear]: { name: 'British Womenswear Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaBritishMenswear]: { name: 'British Menswear Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaAccessoriesDesigner]: { name: 'British Fashion Awards Accessories Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaInternationalDesigner]: { name: 'British Fashion Awards International Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  // From 2021 the emerging award was renamed: BFC Foundation Award (2021–24), New Establishment
  // Menswear / Womenswear (2023–24), Vanguard Award (2025). They keep this value, with the
  // year's title in `detail`. BfaNewEstablishment is the separate 2011–15 award.
  [AwardId.BfaEmergingDesigner]: { name: 'British Fashion Awards Emerging Designer', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaOutstandingAchievement]: { name: 'British Fashion Awards Outstanding Achievement Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaSpecialRecognition]: { name: 'British Fashion Awards Special Recognition Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaIsabellaBlow]: { name: 'Isabella Blow Award for Fashion Creator', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaTrailblazer]: { name: 'British Fashion Awards Trailblazer Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaNewEstablishment]: { name: 'British Fashion Awards New Establishment Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaEstablishmentDesigner]: { name: 'British Fashion Awards Establishment Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaRedCarpet]: { name: 'British Fashion Awards Red Carpet Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaBrandOfTheYear]: { name: 'British Fashion Awards Brand of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaUrbanLuxe]: { name: 'British Fashion Awards Urban Luxe Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaPositiveChange]: { name: 'British Fashion Awards Positive Change Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaLeaderOfChange]: { name: 'British Fashion Awards Leader of Change', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaIndependentDesigner]: { name: 'British Fashion Awards Independent British Designer', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaEnterprise]: { name: 'BFC Fashion Enterprise Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaCollectionOfTheYear]: { name: 'British Collection of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaFashionIcon]: { name: 'British Fashion Awards Fashion Icon Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaGlamourDesigner]: { name: 'British Fashion Awards Glamour Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaClassicDesigner]: { name: 'British Fashion Awards Classic Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaContemporaryDesigner]: { name: 'British Fashion Awards Contemporary Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaStreetStyle]: { name: 'British Fashion Awards Street Style Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaHallOfFame]: { name: 'British Fashion Awards Hall of Fame', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaInnovativeDesigner]: { name: 'British Fashion Awards Innovative Design Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaKnitwearDesigner]: { name: 'British Fashion Awards Knitwear Design Award', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaCoutureDesigner]: { name: 'British Fashion Awards British Couture Designer', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.BfaBespoke]: { name: 'British Fashion Awards Bespoke Designer of the Year', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.QueenElizabethIIAward]: { name: 'Queen Elizabeth II Award for British Design', presenter: PresenterId.BritishFashionCouncil },
  [AwardId.AndamGrandPrize]: { name: 'ANDAM Grand Prize', presenter: PresenterId.Andam },
  [AwardId.AndamSpecialPrize]: { name: 'ANDAM Special Prize', presenter: PresenterId.Andam },
  [AwardId.LvmhPrize]: { name: 'LVMH Prize', presenter: PresenterId.Lvmh },
  [AwardId.LvmhKarlLagerfeldPrize]: { name: 'LVMH Prize: Karl Lagerfeld Prize', presenter: PresenterId.Lvmh },
  [AwardId.LvmhSpecialPrize]: { name: 'LVMH Prize: Special Prize', presenter: PresenterId.Lvmh },
  [AwardId.LvmhSavoirFairePrize]: { name: 'LVMH Prize: Savoir-Faire Prize', presenter: PresenterId.Lvmh },
  [AwardId.LvmhGraduatePrize]: { name: 'LVMH Prize for Young Fashion Graduates', presenter: PresenterId.Lvmh },
  [AwardId.WoolmarkPrize]: { name: 'International Woolmark Prize', presenter: PresenterId.Woolmark },
  [AwardId.HyeresGrandPrix]: { name: 'Hyères Festival Grand Prix', presenter: PresenterId.Hyeres },
  [AwardId.SwissTextilesAward]: { name: 'Swiss Textiles Award', presenter: PresenterId.SwissTextiles },
  [AwardId.MainichiFashionGrandPrix]: { name: 'Mainichi Fashion Grand Prix', presenter: PresenterId.Mainichi },
  [AwardId.MainichiNewcomerPrize]: { name: 'Mainichi Fashion Grand Prix Newcomer’s Prize', presenter: PresenterId.Mainichi },
  [AwardId.SoenAward]: { name: 'Soen Award', presenter: PresenterId.Bunka },
  [AwardId.SpainNationalFashionDesignAward]: { name: 'National Fashion Design Award (Spain)', presenter: PresenterId.Spain },
  [AwardId.RoyalDesignerForIndustry]: { name: 'Royal Designer for Industry', presenter: PresenterId.Rsa },
  [AwardId.HonoraryRoyalDesignerForIndustry]: { name: 'Honorary Royal Designer for Industry', presenter: PresenterId.Rsa },
  [AwardId.CompassoDOro]: { name: 'Compasso d’Oro', presenter: PresenterId.Adi },
  [AwardId.PraemiumImperiale]: { name: 'Praemium Imperiale', presenter: PresenterId.JapanArtAssociation },
  [AwardId.AcademyAwardCostumeDesign]: { name: 'Academy Award for Best Costume Design', presenter: PresenterId.Ampas },
  [AwardId.LegionOfHonourChevalier]: { name: 'Chevalier of the Legion of Honour', presenter: PresenterId.France },
  [AwardId.LegionOfHonourOfficier]: { name: 'Officer of the Legion of Honour', presenter: PresenterId.France },
  [AwardId.LegionOfHonourCommandeur]: { name: 'Commander of the Legion of Honour', presenter: PresenterId.France },
  [AwardId.LegionOfHonourGrandOfficier]: { name: 'Grand Officer of the Legion of Honour', presenter: PresenterId.France },
  [AwardId.ArtsEtLettresChevalier]: { name: 'Chevalier of the Ordre des Arts et des Lettres', presenter: PresenterId.France },
  [AwardId.ArtsEtLettresOfficier]: { name: 'Officer of the Ordre des Arts et des Lettres', presenter: PresenterId.France },
  [AwardId.ArtsEtLettresCommandeur]: { name: 'Commander of the Ordre des Arts et des Lettres', presenter: PresenterId.France },
  [AwardId.NationalOrderOfMeritChevalier]: { name: 'Chevalier of the National Order of Merit', presenter: PresenterId.France },
  [AwardId.NationalOrderOfMeritOfficier]: { name: 'Officer of the National Order of Merit', presenter: PresenterId.France },
  [AwardId.NationalOrderOfMeritCommandeur]: { name: 'Commander of the National Order of Merit', presenter: PresenterId.France },
  [AwardId.Mbe]: { name: 'MBE (Member of the Order of the British Empire)', presenter: PresenterId.UnitedKingdom },
  [AwardId.Obe]: { name: 'OBE (Officer of the Order of the British Empire)', presenter: PresenterId.UnitedKingdom },
  [AwardId.Cbe]: { name: 'CBE (Commander of the Order of the British Empire)', presenter: PresenterId.UnitedKingdom },
  [AwardId.Dbe]: { name: 'DBE (Dame Commander of the Order of the British Empire)', presenter: PresenterId.UnitedKingdom },
  [AwardId.KnightBachelor]: { name: 'Knight Bachelor', presenter: PresenterId.UnitedKingdom },
  [AwardId.CompanionOfHonour]: { name: 'Order of the Companions of Honour', presenter: PresenterId.UnitedKingdom },
  [AwardId.ItalianMeritCommendatore]: { name: 'Commander of the Order of Merit of the Italian Republic', presenter: PresenterId.Italy },
  [AwardId.ItalianMeritGrandeUfficiale]: { name: 'Grand Officer of the Order of Merit of the Italian Republic', presenter: PresenterId.Italy },
  [AwardId.ItalianMeritGrandCross]: { name: 'Knight Grand Cross of the Order of Merit of the Italian Republic', presenter: PresenterId.Italy },
  [AwardId.ItalianMeritForLabour]: { name: 'Order of Merit for Labour (Cavaliere del Lavoro)', presenter: PresenterId.Italy },
  [AwardId.SpainFineArtsGoldMedal]: { name: 'Gold Medal of Merit in the Fine Arts', presenter: PresenterId.Spain },
  [AwardId.MedalWithPurpleRibbon]: { name: 'Medal with Purple Ribbon', presenter: PresenterId.Japan },
  [AwardId.PersonOfCulturalMerit]: { name: 'Person of Cultural Merit', presenter: PresenterId.Japan },
  [AwardId.OrderOfCulture]: { name: 'Order of Culture', presenter: PresenterId.Japan },
};

export const awardName = (id: AwardId): string => awardInfo[id].name;

/** A presenter's awards, in the order awards.ts lists them. */
export const awardsBy = (presenter: PresenterId): AwardId[] =>
  Object.values(AwardId).filter((id) => awardInfo[id].presenter === presenter);
/** "CFDA", or "CFDA with Vogue" for a co-presented award. */
export const presenterLabel = (id: AwardId): string => {
  const { presenter, with: partner } = awardInfo[id];
  const { name, fullName } = presenterInfo[presenter];
  return [fullName ?? name, partner && `with ${partner}`].filter(Boolean).join(' ');
};
