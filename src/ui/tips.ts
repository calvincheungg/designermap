import { getDesigner, getHouse } from '../data';

/** A brand named in a tip, linked to its window. Tips link brands only; designers and places are plain text. */
export interface TipLink { kind: 'house'; id: string; text: string }
type TipPart = string | TipLink;
/** One "Did you know…" fact: text with links. */
export interface Tip { id: string; parts: readonly TipPart[] }

const house = (id: string): TipLink => ({ kind: 'house', id, text: getHouse(id)?.name ?? id });
/** A designer's name as plain text, spelled as in designers.ts. */
const designer = (id: string): string => getDesigner(id)?.name ?? id;

/** A hand-picked list of fashion history facts for the Tip of the Day window. */
export function tipFacts(): Tip[] {
  const tips: Tip[] = [];
  const add = (id: string, ...parts: TipPart[]) => tips.push({ id, parts });

  add('dassler', 'Brothers ', designer('adiDassler'), ' and ', designer('rudolfDassler'), ' made shoes together in ', 'Herzogenaurach',
    ' until a bitter falling-out in 1948. Rudolf founded ', house('puma'), ' and Adi founded ', house('adidas'),
    ', on opposite sides of the river Aurach, and for decades the town was split between the two.');
  add('hermes', house('hermes'), ' began in 1837 as a harness and saddle workshop in Paris. Its Birkin bag was sketched after Jane Birkin spilled the contents of her straw bag beside Hermès chief Jean-Louis Dumas on a flight.');
  add('gucci', designer('guccioGucci'), ' worked at the Savoy Hotel in London, where the luggage of wealthy guests inspired him to open his own leather goods shop in ', 'Florence', ' in 1921: the start of ', house('gucci'), '.');
  add('vuitton', 'As a teenager, ', designer('louisVuitton'), ' left home in the Jura and made his way to Paris largely on foot, taking around two years. His son Georges introduced the LV Monogram canvas in 1896 to stop ', house('louisVuitton'), ' trunks being copied.');
  add('burberry', designer('thomasBurberry'), ' invented gabardine, a breathable, weatherproof cloth, in 1879. Roald Amundsen took ', house('burberry'), ' gabardine to the South Pole in 1911, and the trench coat earned its name in the First World War.');
  add('new-look', 'The "New Look" was named by Harper\'s Bazaar editor Carmel Snow, who told ', designer('christianDior'), ' after his first ', house('dior'), ' show in 1947 that his dresses had "such a new look".');
  add('ysl', designer('yvesSaintLaurent'), ' was just 21 when he took over ', house('dior'), ' after ', designer('christianDior'), '\'s sudden death in 1957.');
  add('swoosh', house('nike'), ' began in 1964 as Blue Ribbon Sports, founded by ', designer('philKnight'), ' and his old running coach ', designer('billBowerman'), '. Its Swoosh was drawn in 1971 by design student Carolyn Davidson, who was paid $35.');
  add('levis', 'Blue jeans have a birthday: on 20 May 1873, ', designer('leviStrauss'), ' and tailor Jacob Davis were granted the patent for copper-riveted work trousers, the start of ', house('levis'), ' denim.');
  add('lacoste', 'Tennis champion ', designer('reneLacoste'), ' was nicknamed "the Crocodile". In 1933 he began selling ', house('lacoste'), ' shirts with an embroidered crocodile, one of the first brand logos worn on the outside of clothing.');
  add('chanel', 'The mirrored staircase at 31 rue Cambon, ', house('chanel'), '\'s Paris home since 1918, let ', designer('cocoChanel'), ' sit unseen on the steps during her shows and watch the audience\'s reactions in the faceted mirrors.');
  add('prada', 'Mario Prada opened his luxury goods shop in ', 'Milan', '\'s Galleria Vittorio Emanuele II in 1913. In 1984 his granddaughter ', designer('miucciaPrada'), ' made ', house('prada'), ' famous again with a backpack of military-grade Pocone nylon.');
  add('off-white', 'Before fashion, ', designer('virgilAbloh'), ' trained as a civil engineer and took a master\'s in architecture. The founder of ', house('offWhite'),
    ' became the first African American artistic director of ', house('louisVuitton'), ' menswear in 2018.');
  add('vetements', house('vetements'), ' is simply French for "clothes". Its yellow DHL T-shirt, shown in Paris in 2015, copied the courier\'s logo and became one of the most talked-about pieces of the decade.');
  add('frakta', 'In 2017 ', designer('demna'), '\'s ', house('balenciaga'), ' released a leather shopper that looked just like IKEA\'s 99-cent blue Frakta bag. IKEA replied with an ad explaining how to tell if yours is the real one.');
  add('balenciaga', designer('cristobalBalenciaga'), ' almost never spoke to the press. His last interview came in 1971, after The Times\' Prudence Glynn caught him at ', designer('cocoChanel'), '\'s funeral; he invited her to spend three days at his house, three years after closing ', house('balenciaga'), '.');
  add('chrome-hearts', 'When ', house('chromeHearts'), ' won the CFDA\'s Accessory Designer of the Year award for 1992, ', designer('richardStark'), ' reportedly said he had no idea who the CFDA were and wasn\'t planning to go. He went, and had Cher present it to him.');
  add('rimowa', house('rimowa'), '\'s grooved aluminium cases, first made in 1950, were inspired by the corrugated metal of early Junkers aircraft. The name stands for RIchard MOrszeck WArenzeichen (trademark).');
  add('new-balance', house('newBalance'), ' was founded in ', 'Boston', ' in 1906 to make arch supports. Its founder was said to be inspired by chickens, which balance perfectly on three-pointed feet.');
  add('goyard', house('goyard'), '\'s Goyardine canvas, created in 1892, is patterned with tiny chevrons that form the letter Y. Customers\' initials are still hand-painted, and the house neither advertises much nor sells online.');
  add('cartier', 'In 1904 Louis Cartier designed a wristwatch for aviator Alberto Santos-Dumont, who couldn\'t check a pocket watch while flying. The ', house('cartier'), ' Santos is often called the first pilot\'s watch.');
  add('miyake', 'Steve Jobs\'s famous black turtlenecks were made by ', designer('isseyMiyake'), '. ', house('isseyMiyake'), ' sent him around a hundred of them.');
  add('bape', designer('nigo'), ' named ', house('bape'), ' after the Japanese saying "a bathing ape in lukewarm water", about young people too comfortable to try. Its first T-shirts sold at Nowhere, the ', 'Tokyo', ' shop he opened in Ura-Harajuku in 1993 with ', designer('junTakahashi'), ' of ', house('undercover'), '.');
  add('supreme', designer('jamesJebbia'), ' opened ', house('supreme'), ' as a skate shop on Lafayette Street in New York in 1994. Its red box logo borrows from the artist Barbara Kruger\'s text-on-red style.');
  add('palace', designer('levTanju'), ' co-founded ', house('palace'), ' in ', 'London', ' in 2009 for his skate crew, the Palace Wayward Boys Choir. Its Tri-Ferg logo is based on the impossible Penrose triangle.');
  add('yohji', designer('yohjiYamamoto'), ' studied law at Keio University before joining his mother\'s dressmaking shop in ', 'Tokyo', '. He founded ', house('yohjiYamamoto'), ' in 1972 and came to be known for black, oversized, asymmetric clothes.');
  add('sacai', designer('chitoseAbe'), ' worked at ', house('commeDesGarcons'), ' before starting ', house('sacai'), ' in 1999 with just five knitwear pieces, made while she raised her daughter. The name comes from her maiden name, Sakai.');
  add('cdg', house('commeDesGarcons'), ' means "like boys" in French. ', designer('reiKawakubo'), ' never trained in fashion: she studied fine art and literature at Keio University, then worked as a stylist and began making the clothes she couldn\'t find.');
  add('patagonia', 'On Black Friday 2011, ', house('patagonia'), ' ran a full-page ad in The New York Times headlined "Don\'t Buy This Jacket", asking readers to think before buying anything new, even from Patagonia.');
  add('dr-martens', 'Dr Klaus Märtens designed an air-cushioned sole while recovering from a skiing injury in 1945. The first British-made ', house('drMartens'), ' boot came off the line on 1 April 1960, so it was named the 1460.');
  add('moncler', house('moncler'), ' is short for Monestier-de-Clermont, the village near Grenoble where it was founded in 1952. Its first quilted down jackets were made to keep its own workers warm in the mountains.');
  add('vans', 'When ', house('vans'), ' opened its first shop in ', 'Anaheim', ' on 16 March 1966, it had only display samples. Twelve customers chose their shoes, which were made that day and picked up in the afternoon.');
  add('baguette', designer('silviaVenturiniFendi'), ' designed ', house('fendi'), '\'s Baguette in 1997. It was named after the way Parisians tuck a loaf of French bread under the arm.');
  add('margiela', designer('martinMargiela'), ' gave almost no interviews and was hardly ever photographed. ', house('maisonMargiela'), '\'s blank white label is held on by four white stitches, so it can be snipped off to leave the clothes unbranded.');
  add('chuck-taylor', 'Chuck Taylor was a basketball player turned ', house('converse'), ' salesman who toured the country running clinics. In 1932 his name was added to the All Star\'s ankle patch, an early example of a signature shoe.');
  add('ralph-lauren', designer('ralphLaurenDesigner'), ' started in 1967 with wide neckties sold under the name Polo. Bloomingdale\'s at first turned them down, then put them in its stores, and ', house('ralphLauren'), ' grew from there.');
  add('stussy', designer('shawnStussy'), ' was a surfboard shaper in ', 'Laguna Beach', ' who signed his boards with a marker. He printed the same signature on T-shirts to promote the boards, and the shirts became ', house('stussy'), '.');
  add('louboutin', 'Looking at a prototype in the early 1990s, ', designer('christianLouboutinDesigner'), ' thought its black sole looked too heavy. He borrowed an assistant\'s red nail polish, painted the sole, and the red sole became the signature of ', house('christianLouboutin'), '.');
  add('medusa', designer('gianniVersace'), ' grew up in Reggio Calabria, in southern Italy, playing among its ancient ruins with his sister Donatella. The Medusa head he chose as the ', house('versace'), ' logo came from that classical world.');
  add('kelly', 'In 1956 a newly married Grace Kelly was photographed holding a ', house('hermes'), ' Sac à dépêches in front of her, hiding her pregnancy from the cameras. Everyone started calling it the Kelly, and Hermès made the name official in 1977.');
  add('sabrina', 'When "Miss Hepburn" came to see ', designer('hubertDeGivenchy'), ' in 1953, he expected Katharine Hepburn. It was Audrey, looking for clothes for the film Sabrina, and the meeting began a lifelong friendship with ', house('givenchy'), '.');
  add('ferragamo', 'To make shoes that were beautiful and comfortable, ', designer('salvatoreFerragamo'), ' took anatomy classes at the University of Southern California. His Hollywood shop made him known as the "shoemaker to the stars", long before ', house('ferragamo'), ' moved home to ', 'Florence', '.');
  add('zara', designer('amancioOrtega'), ' wanted to call his first shop Zorba, after the film Zorba the Greek. A bar called Zorba stood a couple of streets away, so he rearranged the letters he had already made for the sign, and ', house('zara'), ' was born in 1975.');
  add('uniqlo', house('uniqlo'), ' began in 1984 as Unique Clothing Warehouse, shortened to "Uni-Clo". When the name was registered in Hong Kong in 1988, the C was misread as a Q, and ', designer('tadashiYanai'), ' liked it so much he kept it.');
  add('perfecto', designer('irvingSchott'), ' made the first Perfecto leather motorcycle jacket in 1928, for a ', house('harleyDavidson'), ' dealer, and named it after his favourite cigar. ', house('schott'), ' sold it for $5.50.');
  add('fred-perry', designer('fredPerryDesigner'), ', who won Wimbledon three years running from 1934 to 1936, started out selling sweatbands. When ', house('fredPerry'), ' launched its tennis shirt in 1952, it carried a laurel wreath based on the old Wimbledon symbol.');
  add('birkenstock', 'Much of the cork in a ', house('birkenstock'), ' footbed is a leftover from making wine corks: the scrap punched out around each stopper, plus bark too thin or holey for corks, mostly from southern Portugal. The company grinds about 2,000 tonnes of it a year.');
  add('barbour', 'On the way to the 1964 International Six Days Trial in East Germany, Steve McQueen and the rest of the US motorcycle team stopped in London to buy ', house('barbour'), ' International suits, the waxed jacket made for that race in 1936.');
  add('tiffany-blue', designer('charlesLewisTiffany'), ' chose the robin\'s-egg colour for the cover of the ', house('tiffanyAndCo'), ' Blue Book catalogue in 1845. Pantone now mixes it privately for the company as "1837 Blue", after the year it was founded.');
  add('bottega', house('bottegaVeneta'), ' made its name with intrecciato, strips of leather woven by hand, and kept its logo hidden inside. Its 1970s slogan said it all: "When your own initials are enough".');
  add('aviator', 'The ', house('rayBan'), ' Aviator began with a request from US Army Air Corps officer John Macready for glasses that cut the glare at altitude. Bausch & Lomb\'s green-lensed sunglasses went on sale to the public in 1937.');
  add('north-face', designer('douglasTompkins'), ' opened ', house('theNorthFace'), ' as a climbing shop in ', 'San Francisco', ' in 1966. It is named after the north face of a mountain in the Northern Hemisphere: usually the coldest, iciest and hardest way up.');
  add('westwood', 'Before the catwalk, ', designer('vivienneWestwood'), ' and Malcolm McLaren ran a shop at 430 King\'s Road, ', 'London', '. It changed name with each new look, from Let It Rock in 1971 to SEX, Seditionaries and, finally, World\'s End, still a ', house('vivienneWestwood'), ' shop today.');
  add('timberland', 'The ', house('timberland'), ' yellow boot of 1973 was waterproof because its rubber sole was injection-moulded straight onto the leather, with no stitches for water to get through. It was made by the Abington Shoe Company, which ', designer('nathanSwartz'), '\'s family later renamed Timberland.');
  add('carhartt', house('carhartt'), '\'s first logo was a pun on the name: a railroad car inside a heart, "Car in Heart". It was sewn into the bib overalls ', designer('hamiltonCarhartt'), ' made for railroad workers in ', 'Detroit', ' from 1889.');
  add('reverse-weave', house('champion'), '\'s Reverse Weave sweatshirt, patented in 1938, turns the fabric sideways and cuts it across the grain, so it shrinks less in length when washed.');
  add('rick-owens', 'A photo of Kate Moss in a ', designer('rickOwens'), ' leather jacket in French Vogue caught Anna Wintour\'s eye, and American Vogue sponsored his first runway show, in New York in 2002. ',
    house('rickOwens'), ', founded in ', 'Los Angeles', ' in 1994, later moved to Paris.');
  add('raf-simons', designer('rafSimons'), ' trained in industrial and furniture design. While interning for ', designer('walterVanBeirendonck'), ' he was taken to a ', house('maisonMargiela'),
    ' show in Paris, which he credits with showing him what fashion could be; he launched ', house('rafSimonsLabel'), ' menswear in ', 'Antwerp', ' in 1995.');
  add('raf-riot', 'In 2018 a "Riot! Riot! Riot!" bomber from ', designer('rafSimons'), '\'s Fall/Winter 2001 collection sold on Grailed for $47,000, then the site\'s highest sale. ',
    'Archive ', house('rafSimonsLabel'), ' jackets are among the most collected pieces in menswear, along with the Fall/Winter 2003 parkas printed with Peter Saville\'s artwork for Joy Division and New Order.');
  add('antwerp-six','In 1986 ', designer('driesVanNoten'), ' of ', house('driesVanNoten'), ' and five fellow graduates of ', 'Antwerp', '\'s Royal Academy drove to a London trade show in a rented van. ',
    'Buyers and reporters who struggled with their names are said to have nicknamed them the Antwerp Six.');
  add('wtaps', house('wtaps'), ' is pronounced "double taps", a military term for firing two quick shots at the same target. ', designer('tetsuNishiyama'), ' founded it in ', 'Tokyo',
    ' in 1996 out of a fascination with soldiers\' clothing.');
  add('neighborhood', 'Motorcyclist ', designer('shinsukeTakizawa'), ' started ', house('neighborhood'), ' in ', 'Tokyo', '\'s Harajuku in 1994, and named it after his own circle of friends there.');
  add('umbro', house('umbro'), ' is short for hUMphreys BROthers: ', designer('haroldHumphreys'), ' and ', designer('wallaceHumphreys'), ' started it in ', 'Wilmslow', ' in 1924. ',
    'At the 1966 World Cup, 15 of the 16 teams wore Umbro, including the winners, England.');
  add('alyx', 'While queuing for a ride at a Six Flags park in California, ', designer('matthewMWilliams'), ' noticed the clasp on the rollercoaster harness. He copied it as a belt buckle, and the Rollercoaster buckle became the signature of ', house('alyx'), '.');
  add('thrasher', house('thrasher'), ' began in ', 'San Francisco', ' in January 1981 as a way for ', designer('faustoVitello'), ' and ', designer('ericSwenson'),
    ' to promote their skateboard truck company, ', house('independentTrucks'), '. It grew into the best-known skateboarding magazine in the world.');
  add('fear-of-god', designer('jerryLorenzo'), ' is the son of baseball manager Jerry Manuel, and dropped the surname so his work wouldn\'t overlap with his father\'s. ',
    'He took the name ', house('fearOfGod'), ' from the Christian devotional My Utmost for His Highest.');
  add('visvim', 'Before ', house('visvim'), ', ', designer('hirokiNakamura'), ' spent about eight years designing at ', house('burton'), ' in Japan. He found the words vis and vim in a Latin dictionary and liked how they looked together; ',
    'his FBT moccasin-sneaker is named after the band Fun Boy Three.');
  add('undercover', designer('junTakahashi'), ' decided on fashion after seeing a ', house('commeDesGarcons'), ' show, and also sang in a cover band, the Tokyo Sex Pistols. ',
    house('undercover'), '\'s motto is "We make noise, not clothes".');
  add('anna-sui', 'Her friends Naomi Campbell and Linda Evangelista persuaded ', designer('annaSuiDesigner'), ' to stage her first runway show, in ', 'New York', ' in 1991. ',
    'The supermodels walked for ', house('annaSui'), ' and were reportedly paid in clothes.');
  add('martine-rose', 'In June 2018 ', designer('martineRose'), ' turned St Leonard\'s Square, a residential cul-de-sac in North ', 'London', ', into a runway for the ', house('martineRose'), ' Spring/Summer 2019 show.');
  add('y-project', designer('yohanSerfaty'), ' started ', house('yProject'), ' in ', 'Paris', ' in 2010 with Gilles Elalouf. After Serfaty died in 2013, his former first assistant, ',
    designer('glennMartens'), ', took over and led the label for 11 years.');
  add('wales-bonner', designer('graceWalesBonner'), '\'s 2014 Central Saint Martins graduation collection won the L\'Oréal Professionnel Talent Award. Two years later ', house('walesBonner'),
    ' won the LVMH Prize, the first menswear label to do so.');
  add('bode', designer('emilyAdamsBode'), ' cuts ', house('bode'), ' clothes from antique textiles such as Victorian quilts, grain sacks and old bed linens, so many pieces are one of a kind. ',
    'She was the first woman to show at New York Fashion Week: Men\'s.');
  add('aime-leon-dore', designer('teddySantis'), ' wanted to call his brand Aimé, French for "loved", but the word was too broad to trademark. He added Leon, his father\'s nickname, and Dore, from his own name Theodore: ',
    house('aimeLeonDore'), '.');
  add('kith', designer('ronnieFieg'), ' started at 13 as a stock boy at David Z, a relative\'s New York shoe chain. He named ', house('kith'), ' after the old phrase "kith and kin", friends and family.');
  add('roots', 'At the 2002 Salt Lake City Olympics, the $20 ', house('roots'), ' beret worn by the US team became the must-have souvenir. Shops sold out, fans queued for hours, and days after the opening ceremony one was going for $104 on eBay.');
  add('arcteryx', house('arcteryx'), ' began in ', 'Vancouver', ' in 1989 as Rock Solid, ', designer('daveLane'), '\'s climbing-gear company. It was renamed after Archaeopteryx, the feathered fossil that links dinosaurs and birds, and its logo is that fossil\'s skeleton.');
  add('reigning-champ', designer('craigAtkinson'), '\'s ', 'Vancouver', ' factory made Canadian fleece for other brands\' labels. In 2007 it launched ', house('reigningChamp'),
    ', its own line of hoodies and sweatpants, still mostly made in the same factory.');
  add('aritzia', house('aritzia'), ' started as a section at the back of Hill\'s of Kerrisdale, the ', 'Vancouver', ' store owned by ', designer('brianHill'), '\'s father. ',
    'Brian opened the first Aritzia shop at the Oakridge Centre mall in 1984.');
  add('helly-hansen', 'Norwegian sea captain ', designer('hellyJuellHansen'), ' and his wife ', designer('marenMargaretheHansen'), ' started ', house('hellyHansen'), ' in ', 'Moss',
    ' in 1877, making waterproof oilskins of coarse linen soaked in linseed oil.');
  add('fjallraven', house('fjallraven'), ' means "Arctic fox" in Swedish. Its Kånken backpack came out in 1978 after reports that Swedish schoolchildren were getting back problems from their school bags.');
  add('eddie-bauer', 'In January 1935 ', designer('eddieBauer'), ' nearly died of hypothermia on a winter fishing trip. He went on to design the quilted goose-down Skyliner, and in 1940 ', house('eddieBauer'),
    ' received the first US patent for a down jacket.');
  add('needles', house('needles'), '\'s butterfly logo was inspired by Steve McQueen\'s tattoo in the 1973 film Papillon. ', designer('keizoShimizu'),
    ' has said the butterfly track pants got little reaction when they came out in 2008; years later they became the brand\'s best-known piece.');
  add('hender-scheme', house('henderScheme'), '\'s name plays on psychologist Sandra Bem\'s "gender schema" theory. ', designer('ryoKashiwazaki'),
    '\'s Manual Industrial Products are handmade vegetable-tanned leather versions of famous sneakers, made in ', 'Tokyo', '\'s Asakusa workshops.');
  add('ll-bean', 'In 1912 ', designer('leonLeonwoodBean'), ' sold 100 pairs of his rubber-soled Maine Hunting Shoe with a full satisfaction guarantee, and 90 came back. ',
    'He refunded every buyer, fixed the boot, and ', house('llBean'), ' still makes it in Maine.');
  add('dime', house('dime'), ' started as Dimestore, a crew of ', 'Montreal', ' skaters led by ', designer('antoineAsselin'), ' and ', designer('philLavoie'), ' who made skate videos. ',
    'Its Dime Glory Challenge, held since 2015, is an invite-only contest that pokes fun at serious skateboarding competitions.');
  add('volcom', house('volcom'), '\'s diamond-shaped Stone logo is meant to stand for a feeling. ', designer('richardWoolcott'), ' told Time it represents "the buzz from a good skate session or riding a 10-ft. wave at Pipe".');
  add('fox-racing', designer('geoffFox'), ' started Moto-X Fox in ', 'Campbell', ', California, in 1974, selling European motocross parts. ',
    'Fans kept asking to buy the bright race suits his team wore, and by the mid-1980s ', house('foxRacing'), ' was almost entirely a clothing brand.');
  add('cav-empt', house('cavEmpt'), ' is short for caveat emptor, Latin for "let the buyer beware". ', designer('sk8thing'), ' took it from a tattoo in Philip K. Dick\'s novel Ubik, which he was reading at the time.');
  add('human-made', designer('nigo'), ' launched ', house('humanMade'), ' in 2010, apart from ', house('bape'), ', under the slogan "Gears for Futuristic Teenagers". It draws on his collection of vintage American clothing and memorabilia.');
  add('kapital', house('kapital'), '\'s Century Denim is named for the hundred years it is meant to be worn. The jeans are covered in indigo sashiko stitching, the Japanese mending technique, which makes them fade in uneven patterns.');
  // Big houses
  add('armani', designer('giorgioArmani'), ' studied medicine before working as a window dresser at the ', 'Milan', ' department store La Rinascente. ',
    'Richard Gere\'s ', house('armani'), ' suits in American Gigolo (1980) made him famous in America.');
  add('celine', designer('celineVipiana'), ' and her husband Richard opened ', house('celine'), ' in ', 'Paris', ' in 1945 as a shop making made-to-measure shoes for children.');
  add('loewe', house('loewe'), ' began in ', 'Madrid', ' in 1846 as a workshop run by a group of leather craftsmen. Its Anagram of four interlocking Ls was drawn in 1970 by the Spanish artist Vicente Vela.');
  add('miu-miu', house('miuMiu'), ' is named after ', designer('miucciaPrada'), '\'s childhood nickname, given to her by her family.');
  add('moschino', 'Before founding ', house('moschino'), ' in 1983, ', designer('francoMoschino'), ' spent six years drawing illustrations for ', designer('gianniVersace'), '. ',
    'He later mocked the fashion business itself, with ads demanding "Stop the Fashion System".');
  add('jungle-jap', designer('kenzoTakada'), '\'s first ', 'Paris', ' shop, opened in 1970 in the Galerie Vivienne, was called Jungle Jap. He painted its walls with a jungle inspired by Henri Rousseau\'s The Dream, ',
    'and made his first ', house('kenzo'), ' clothes from cheap fabrics bought at Paris markets.');
  add('lanvin', 'The ', house('lanvin'), ' logo, drawn by Paul Iribe, comes from a 1907 photograph of ', designer('jeanneLanvin'), ' and her daughter Marguerite in matching outfits for a costume ball.');
  add('chloe', designer('gabyAghion'), ' thought naming her label after herself was too risky, so she named it ', house('chloe'), ' after a friend. Founded in 1952, it made luxury ready-to-wear when Paris still revolved around couture.');
  add('stella-mccartney', 'Kate Moss, Naomi Campbell and Yasmin Le Bon modelled ', designer('stellaMcCartney'), '\'s Central Saint Martins graduation collection in 1995, for free. ',
    'She later said she was embarrassed by how naive she had been. She founded ', house('stellaMcCartney'), ' in 2001.');
  add('grunge', designer('marcJacobs'), ' showed a grunge collection for ', house('perryEllis'), ' in 1992, with flannel shirts and knitted caps, and was let go soon after. ',
    'In 2018 he reissued the collection under ', house('marcJacobs'), '.');
  add('coach', house('coach'), ' began in a ', 'New York', ' loft in 1941, making wallets by hand. ', designer('milesCahn'), ' admired how a baseball glove\'s leather softened with use, and ',
    designer('lillianCahn'), ' suggested making women\'s bags from the same kind of leather.');
  add('reebok', designer('joeFoster'), ' and ', designer('jeffFoster'), ', whose grandfather made some of the first spiked running shoes in ', 'Bolton', ', founded ', house('reebok'), ' in 1958. ',
    'They named it after the rhebok, an African antelope, in a dictionary Joe had won in a running race as a boy.');
  add('octopus', designer('kihachiroOnitsuka'), ' got the idea for a grippy ', house('onitsukaTiger'), ' basketball sole from the suckers of an octopus in his dinner. ',
    'His company later became ', house('asics'), ', from the Latin "anima sana in corpore sano": a sound mind in a sound body.');
  add('salomon', house('salomon'), ' started in ', 'Annecy', ' in 1947, when ', designer('francoisSalomon'), '\'s small workshop made saw blades, then steel edges for skis.');
  add('acne', house('acneStudios'), '\'s first product was 100 pairs of raw denim jeans with red stitching, which ', designer('jonnyJohansson'), ' gave to friends and family in ', 'Stockholm', '.');
  add('the-row', designer('maryKateOlsen'), ' and ', designer('ashleyOlsen'), ' named ', house('theRow'), ' after Savile Row, London\'s tailoring street, rather than themselves. ',
    'It began with their search for the perfect T-shirt, which they wanted to sell without a logo or famous name.');
  add('solomeo', designer('brunelloCucinelli'), ' bought the castle of ', 'Solomeo', ', a medieval hilltop village in Umbria, and restored much of the village around it. It is home to ', house('brunelloCucinelli'), ' and its theatre.');
  add('zegna', designer('ermenegildoZegna'), ' planted about 500,000 trees on the bare mountains above his wool mill in ', 'Trivero', ' and built a road through them. ',
    'The area became the Oasi Zegna nature reserve in 1993, a commitment ', house('zegna'), ' still keeps.');
  add('diesel', designer('renzoRosso'), ' named ', house('diesel'), ' after the fuel seen as the alternative energy during the 1970s oil crisis. He wanted his jeans to be the alternative too, and liked that the word is said much the same in every language.');
  add('gap', designer('donaldFisher'), ' couldn\'t find a pair of ', house('levis'), ' that fitted him, so in 1969 he and ', designer('dorisFisher'), ' opened a shop in ', 'San Francisco',
    ' selling Levi\'s and records. They named it ', house('gap'), ' after the "generation gap".');
  add('oakley', designer('jimJannard'), ' started ', house('oakley'), ' in 1975 with $300, selling motorcycle grips at motocross races. He named it after his dog, an English setter.');
  add('kappa', house('kappa'), '\'s "Omini" logo comes from a 1969 swimwear photo shoot, where a man and a woman sat back to back in front of a bright light and became two silhouettes.');
  add('max-mara', 'French designer Anne-Marie Beretta designed ', house('maxMara'), '\'s 101801 coat in 1981: a belted, double-breasted camel wrap of wool and cashmere. It is still made today.');
  add('missoni', designer('ottavioMissoni'), ' ran the 400m hurdles for Italy at the 1948 London Olympics, where he met ', designer('rositaMissoni'), ', then 16. ',
    'He had made the wool tracksuits the Italian team wore; they married in 1953 and started ', house('missoni'), '.');
  add('schiaparelli', designer('elsaSchiaparelli'), ' became famous in 1927 with a black sweater knitted with a white trompe-l\'oeil bow. In 1937 she made ', house('schiaparelli'),
    '\'s Lobster dress with Salvador Dalí, and Wallis Simpson wore it in Vogue.');
  add('paul-smith', designer('paulSmithDesigner'), ' wanted to be a racing cyclist, until a crash at 17. In 1970 he opened a tiny, windowless shop in ', 'Nottingham', ' that was open only on Fridays and Saturdays: the first ', house('paulSmith'), '.');
  add('lululemon', house('lululemon'), '\'s first shop opened in 1998 in a yoga studio in ', 'Vancouver', '\'s Kitsilano neighbourhood. ', designer('chipWilson'), '\'s team designed clothes there by day, and it was a yoga studio at night.');
  add('dolce-gabbana', designer('domenicoDolce'), ' and ', designer('stefanoGabbana'), ' first showed ', house('dolceGabbana'), ' in a new-talent slot at ', 'Milan', '\'s 1985 collections. ',
    'With no budget and no PR, they asked friends to walk as models.');
  add('balmain', designer('pierreBalmain'), ' and ', designer('christianDior'), ' worked side by side at ', house('lucienLelong'), ' during the war, and Balmain asked him to open a house together. ',
    'He opened ', house('balmain'), ' alone in 1945; Gertrude Stein and Alice B. Toklas came to his first show.');
  add('tom-ford', designer('tomFord'), ', who joined ', house('gucci'), ' in 1990 and became its creative director in 1994, also writes and directs films. ',
    'His second, Nocturnal Animals (2016), won the Grand Jury Prize at Venice. He launched ', house('tomFord'), ' in 2005.');
  add('michael-kors', 'While ', designer('michaelKorsDesigner'), ' was working at a boutique across from ', house('bergdorfGoodman'), ', its fashion director Dawn Mello noticed his window displays. ',
    'She asked to see his own designs, and Bergdorf\'s bought his first ', house('michaelKors'), ' collection in 1981.');
  add('thom-browne', designer('thomBrowne'), ' started ', house('thomBrowne'), ' in 2001 with just five suits, made to order in a small appointment-only shop in ', 'New York', '\'s West Village.');
  add('jil-sander', designer('jilSander'), ' opened her first boutique in ', 'Hamburg', ' in 1968, at 24. Her pared-back clothes for ', house('jilSander'), ' earned her the nickname "Queen of Less".');
  add('loro-piana', 'In 1994 ', house('loroPiana'), ' led a group that agreed with Peru and its Andean communities to buy the wool of the vicuña, a wild relative of the llama that had been hunted close to extinction. ',
    'Vicuña numbers have since recovered.');
  add('hugo-boss', 'From 1996 until 2022, ', house('hugoBoss'), ' sponsored a $100,000 art prize at the Guggenheim Museum in New York. Its first winner was the artist Matthew Barney.');
  add('golden-goose', designer('francescaRinaldo'), ' and ', designer('alessandroGallo'), ' started ', house('goldenGoose'), ' in ', 'Venice', ' in 2000. ',
    'Each pair of its sneakers is scuffed, painted and taped by hand, so it looks worn from the day you buy it.');
  add('apc', house('apc'), ' stands for Atelier de Production et de Création. ', designer('jeanTouitou'), ', who had worked at ', house('kenzo'), ', ', house('agnesB'), ' and ', house('joseph'),
    ', started it in 1987 because he couldn\'t find decent clothes; the first labels said only "HIVER 1987".');
  add('isabel-marant', 'As a teenager, ', designer('isabelMarant'), ' made her own look from restyled military coats and her father\'s big cashmere sweaters, and sewed clothes for friends on a machine he bought her. ',
    'She founded ', house('isabelMarant'), ' in 1994.');
  add('fila', house('fila'), ' began in ', 'Biella', ', Italy, in 1911, making textiles. Björn Borg, whose name the ', house('bjornBorg'), ' brand now carries, won Wimbledon in its tennis clothes in the 1970s, and in 2007 its Korean licensee bought the whole brand, now run from ', 'Seoul', '.');
  add('wrangler', 'In 1947 a Philadelphia tailor known as "Rodeo Ben" designed ', house('wrangler'), '\'s 13MWZ jeans for rodeo cowboys, who tested them in the arena. The name is said to mark the thirteenth version.');
  add('buddy-lee', 'From 1920 to 1962, ', house('lee'), ' promoted its overalls with Buddy Lee, a doll dressed in miniature Lee workwear. ', designer('henryDavidLee'), ' had founded the company in ', 'Salina', ', Kansas, in 1889.');
  add('dickies', 'During the Second World War, ', house('dickies'), ' stopped making civilian clothes and turned out millions of twill uniforms for the US armed forces. Its 874 work pant of 1967 later became a uniform of its own, worn by Southern California\'s Chicano communities and then skaters.');
  add('fruit-of-the-loom', 'Many people remember a cornucopia behind the fruit in the ', house('fruitOfTheLoom'), ' logo, but there has never been one. The company itself has called it a case of the "Mandela effect", a shared false memory.');
  add('hanes', designer('pleasantHanes'), ' sold his tobacco company to R.J. Reynolds in 1900, then went into knitting men\'s and boys\' underwear in ', 'Winston-Salem', ': the start of ', house('hanes'), '.');
  add('skims', designer('kimKardashian'), ' first announced her shapewear brand as Kimono in June 2019. After criticism, including a letter from the mayor of ', 'Kyoto', ', she renamed it ', house('skims'), ' before it launched that September.');
  add('cactus-jack', 'Cactus Jack is ', designer('travisScott'), '\'s nickname and the name of his record label and ', house('cactusJack'), ' brand. ',
    'In 2020 his McDonald\'s meal was the first named after a celebrity since ', designer('michaelJordan'), '\'s in 1992, and fans ordered it by telling staff "Cactus Jack sent me".');
  add('kruger-supreme', 'In 2013 ', house('supreme'), ' sued another label over a "Supreme Bitch" T-shirt. Barbara Kruger, whose red-and-white text style its box logo borrows, called the dispute "a ridiculous clusterf**k of totally uncool jokers".');
  add('colette', designer('coletteRoussaux'), ' and her daughter ', designer('sarahAndelman'), ' opened ', house('colette'), ' at 213 rue Saint-Honoré, ', 'Paris', ', in 1997, selling everything from cheap gadgets to designer clothes. ',
    'When Colette retired, they closed the shop in December 2017 rather than sell it: "colette cannot exist without Colette".');
  add('clot', designer('edisonChen'), ' and ', designer('kevinPoon'), '\'s ', house('clot'), ' made the 2006 ', house('nike'), ' Air Max 1 "Kiss of Death", with a see-through toe and a map of acupressure points from Chinese medicine on the insole.');
  add('bearbrick', 'The first ', house('medicomToy'), ' Be@rbrick was a free gift at the World Character Convention in ', 'Tokyo', ' in May 2001, the teddy bear\'s 100th birthday. Sizes go from 100%, about 7 cm tall, up to 1000%, about 70 cm.');
  add('vineyard-vines', 'In the summer of 1998, brothers ', designer('shepMurray'), ' and ', designer('ianMurray'), ' left their New York jobs and sold their first ties from their Jeep and their boat on ', "Martha's Vineyard", '. ',
    'Their brand was ', house('vineyardVines'), '.');
  add('jcrew', 'At the 2009 inauguration, Michelle Obama wore ', house('jCrew'), ' gloves and her daughters wore J.Crew coats. Demand was so high that the J.Crew website crashed.');
  add('banana-republic', designer('melZiegler'), ', a reporter, and ', designer('patriciaZiegler'), ', an illustrator, worked at the San Francisco Chronicle. In 1978 they started ', house('bananaRepublic'),
    ' selling restyled military surplus, with a catalogue of Patricia\'s drawings and travel stories.');
  add('victorias-secret', designer('royRaymond'), ' felt embarrassed buying lingerie for his wife in a department store. In 1977 he and ', designer('gayeRaymond'), ' opened the first ', house('victoriasSecret'),
    ' in ', 'Palo Alto', ', styled after Victorian England to feel private.');
  add('a-cold-wall', designer('samuelRoss'), '\'s ', house('aColdWall'), ' takes its name from the hard-to-break barriers in British society, especially for working-class people. Ross was mentored by ', designer('virgilAbloh'), '.');
  add('heron-preston', 'In 2016 ', designer('heronPreston'), ' worked with New York\'s Department of Sanitation, screen-printing donated old uniforms for a fashion week collection that promoted the city\'s zero-waste goal. He launched ', house('heronPreston'), ' the next year.');
  add('rhude', 'Kendrick Lamar wore ', designer('rhuigiVillasenor'), '\'s bandana-print T-shirt on stage at the BET Awards, which put ', house('rhude'), ' on the map. The name follows a family tradition of names starting with "Rh".');
  add('amiri', 'Before ', house('amiri'), ', ', designer('mikeAmiri'), ' made one-off stage clothes for musicians such as Axl Rose in a basement under a Thai restaurant in Hollywood. His first collection was a capsule for ', house('maxfield'), ' in 2014.');
  add('jacquemus', designer('simonPorteJacquemus'), ' started ', house('jacquemus'), ' in 2009, at about 19, soon after his mother died. He named the label after her maiden name.');
  // Sportswear
  add('three-stripes', 'The three stripes were first used by the Finnish brand ', house('karhu'), '. Around the 1952 Helsinki Olympics, ', house('adidas'), ' is said to have bought them for about €1,600 and two bottles of whisky.');
  add('my-adidas', 'In 1986 Run-DMC released "My Adidas", and ', house('adidas'), ' signed them to a reported $1 million deal: the first sneaker endorsement for anyone outside sport.');
  add('waffle', 'In 1971 ', designer('billBowerman'), ' poured liquid urethane into his wife\'s waffle iron to make a grippy running sole, and glued it shut for good. The waffle sole became one of ', house('nike'), '\'s first big successes.');
  add('nike-name', 'Blue Ribbon Sports nearly became "Dimension Six". In 1971 employee Jeff Johnson suggested ', house('nike'), ', the Greek winged goddess of victory, saying the name had come to him in a dream.');
  add('banned', 'The famous "banned" sneaker of 1985 was really the black-and-red ', house('nike'), ' Air Ship, not the Air Jordan 1. The NBA sent a warning letter, and ', house('jordanBrand'), ' turned the story into one of its best-known ads.');
  add('pele', 'Before the 1970 World Cup, ', house('adidas'), ' and ', house('puma'), ' reportedly agreed not to sign Pelé. Puma signed him anyway, and he asked the referee to wait while he tied his Puma boots, with the cameras zoomed in.');
  add('new-balance-990', 'In 1982 the ', house('newBalance'), ' 990 became the first running shoe to sell for $100, at a time when most cost far less.');
  add('fast-times', 'Sean Penn wore checkerboard ', house('vans'), ' slip-ons in Fast Times at Ridgemont High (1982). Vans handed out pairs at the premiere, and sales took off.');
  add('ray-ban-wayfarer', house('rayBan'), '\'s Wayfarer came out in 1952 but had faded by the 1980s, until Tom Cruise wore a pair in Risky Business (1983). Sales jumped to about 360,000 pairs that year.');
  // Houses and their icons
  add('orange-box', house('hermes'), '\'s boxes were cream until wartime shortages around 1942. The supplier had only orange card left, and orange has been the house colour ever since.');
  add('carre', house('hermes'), ' made its first silk scarf, or carré, in 1937 to mark its centenary. Its print, Jeu des Omnibus et Dames Blanches, shows a board game ringed by horse-drawn Paris buses.');
  add('2-55', designer('cocoChanel'), '\'s quilted ', house('chanel'), ' bag is called the 2.55 after its launch date, February 1955. Its chain strap let the wearer carry it on the shoulder and keep her hands free.');
  add('chanel-ford', 'In 1926 American Vogue called a simple black ', house('chanel'), ' dress "Chanel\'s Ford": like the Model T, a dress everyone would wear. It became the little black dress.');
  add('fendi-lagerfeld', designer('karlLagerfeld'), ' designed for ', house('fendi'), ' for 54 years, from 1965 until his death in 2019. He drew its double-F logo, he said in seconds, for "Fun Fur".');
  add('bamboo', 'Leather was rationed after the Second World War, so in 1947 ', house('gucci'), ' gave its bag a handle of imported bamboo cane instead. The Bamboo bag is still made today.');
  add('flora', 'Gucci\'s Flora print is said to have begun in 1966, when Rodolfo Gucci commissioned the illustrator Vittorio Accornero to paint a floral silk scarf for Grace Kelly. ', house('gucci'), ' still brings it back.');
  add('horsebit', house('gucci'), '\'s horsebit loafer of 1953 was such a design icon that the Metropolitan Museum of Art took a pair into its permanent collection in 1985.');
  add('burberry-check', 'The ', house('burberry'), ' check began in the 1920s as the lining of its raincoats and trench coats, hidden on the inside.');
  add('flat-trunk', 'Trunks once had rounded lids so rain would run off. Around 1858 ', house('louisVuitton'), ' made a flat-topped trunk in waterproof grey Trianon canvas, so trunks could be stacked.');
  add('lily', designer('christianDior'), ' was famously superstitious. He consulted a fortune teller before his collections and had sprigs of lily of the valley, his lucky flower, sewn into the hems of ', house('dior'), ' dresses.');
  add('le-smoking', designer('yvesSaintLaurent'), ' put women in a tuxedo, Le Smoking, in 1966. In 1983 he became the first living designer given a solo show at the Met\'s Costume Institute, for ', house('saintLaurent'), '.');
  add('cone-bra', designer('jeanPaulGaultier'), '\'s cone bra started with his childhood teddy bear, Nana, which he dressed in a cone bra made of newspaper. Madonna wore the ', house('jeanPaulGaultier'), ' version on her 1990 Blond Ambition tour.');
  add('rabanne', 'In 1966 ', designer('pacoRabanne'), ' showed "12 Unwearable Dresses in Contemporary Materials", made of plastic discs and metal rings. ', designer('cocoChanel'), ' is said to have called him a metalworker rather than a designer; ', house('rabanne'), ' is still known for chainmail dresses.');
  add('tabi', house('maisonMargiela'), '\'s first show, in 1988, introduced the split-toe Tabi boot, based on Japanese tabi socks. Models walked through red paint so the boots left split-toed red footprints on the white runway.');
  add('pleats-please', 'For Pleats Please (1993), ', designer('isseyMiyake'), ' sews each piece two to three times too big and then heat-presses the whole garment into permanent pleats, so ', house('isseyMiyake'), ' clothes can go in the wash.');
  add('valentino-red', 'As a student in Barcelona, ', designer('valentinoGaravani'), ' saw women in red at the opera and decided red would be his colour. Every ', house('valentino'), ' collection he made had at least one red dress.');
  add('stone-island', house('stoneIsland'), '\'s compass badge, introduced by ', designer('massimoOsti'), ' in 1982, buttons onto the left sleeve like a military patch, so it can come off for washing.');
  add('love-bracelet', 'The ', house('cartier'), ' Love bracelet, designed by ', designer('aldoCipullo'), ' in 1969, screws shut and comes with its own little screwdriver.');
  add('red-tab', 'In 1936 ', house('levis'), ' sewed a small red tab into the back pocket seam so its jeans could be recognised from a distance. Some come with a blank tab, which is a trademark too.');
  add('cdg-dsm', designer('reiKawakubo'), ' and ', designer('adrianJoffe'), ' opened ', house('doverStreetMarket'), ' in London in 2004 as a store of "beautiful chaos", mixing ', house('commeDesGarcons'), ' with other labels.');
  add('shark-hoodie', house('bape'), '\'s Shark hoodie of 2004 zips all the way up over the face. Its open-jawed shark comes from the nose art painted on Second World War fighter planes.');
  // Designers and their beginnings
  add('lauren-name', designer('ralphLaurenDesigner'), ' was born Ralph Lifshitz in the Bronx. Teased at school, he and his brother changed their surname to Lauren when he was about 16, long before ', house('ralphLauren'), '.');
  add('hilfiger-billboard', 'In 1985 ', designer('tommyHilfiger'), ' put up a Times Square billboard reading "The 4 great American designers for men are: R— L—, P— E—, C— K—, T— H—", putting the new ', house('tommyHilfiger'), ' beside ', designer('ralphLaurenDesigner'), ', ', designer('perryEllisDesigner'), ' and ', designer('calvinKlein'), '.');
  add('calvins', 'In 1980 a 15-year-old Brooke Shields asked "You want to know what comes between me and my Calvins? Nothing." CBS banned the ', house('calvinKlein'), ' ads, and the jeans sold well anyway.');
  add('mcqueen-row', designer('alexanderMcQueen'), ' left school at 16 to train as a tailor on Savile Row. He later claimed he had scrawled a rude message inside a jacket lining for Prince Charles; the tailors checked and found nothing. ', house('alexanderMcQueen'), ' kept the sharp tailoring.');
  add('galliano-browns', designer('johnGalliano'), '\'s 1984 graduation collection, Les Incroyables, was bought in its entirety by the London boutique ', house('browns'), ' and was in its window the next morning, the start of ', house('johnGalliano'), '.');
  add('cardin', 'In 1959 ', designer('pierreCardin'), ' showed a ready-to-wear collection for the ', house('printemps'), ' department store, and was reportedly thrown out of the Paris couture body for a while. ', house('pierreCardin'), ' went on to put its name on almost anything through licences.');
  add('helmut-lang', 'In 1998 ', designer('helmutLangDesigner'), ' cancelled his runway show and put his collection online and on CD-ROM instead, the first designer to show on the internet. ', house('helmutLang'), ' is also credited with helping move New York Fashion Week to the front of the calendar.');
  add('hm-name', designer('erlingPersson'), ' opened a women\'s clothing shop called Hennes ("hers" in Swedish) in Västerås in 1947. In 1968 he bought a hunting and fishing shop, Mauritz Widforss, and the company became Hennes & Mauritz: ', house('hm'), '.');
  add('canada-goose', house('canadaGoose'), '\'s Expedition parka was first made for scientists at McMurdo Station in Antarctica, and has been issued at the US research base for decades.');
  // Business and culture
  add('patagonia-trust', 'In 2022 ', designer('yvonChouinard'), ' gave ', house('patagonia'), ' away. Its shares went to a trust and an environmental nonprofit, so profits not reinvested in the business go to fighting climate change.');
  add('jobs-birkenstocks', 'A pair of worn-out ', house('birkenstock'), ' sandals that Steve Jobs wore in the 1970s sold at auction in 2022 for $218,750, a record for sandals.');
  add('jungle-dress', 'So many people searched for the plunging green jungle-print ', house('versace'), ' dress that Jennifer Lopez wore to the 2000 Grammys that Google built Google Images, according to its chairman Eric Schmidt. ', designer('donatellaVersace'), ' had designed it.');
  add('lady-dior', 'In 1995 France\'s first lady gave Princess Diana a ', house('dior'), ' handbag in Paris. Diana carried it so often that in 1996 the bag was renamed the Lady Dior.');
  add('jackie-bag', house('gucci'), '\'s slouchy shoulder bag of 1961 became known as the Jackie because Jacqueline Kennedy Onassis was so often photographed carrying it.');
  add('dior-feminists', 'In 2016 ', designer('mariaGraziaChiuri'), ' became the first woman to lead ', house('dior'), '. Her first show included a T-shirt printed "We Should All Be Feminists", the title of Chimamanda Ngozi Adichie\'s essay.');
  add('air-max', designer('tinkerHatfield'), ' trained as an architect. Paris\'s Centre Pompidou, a building with its pipes on the outside, gave him the idea of cutting a window into the sole of the ', house('nike'), ' Air Max 1 (1987) to show the air cushion inside.');
  add('puma-suede', 'At the 1968 Olympics, Tommie Smith walked to the medal podium in black socks, carrying one ', house('puma'), ' Suede, then raised a gloved fist in protest during the anthem.');
  add('desert-boot', 'Serving with the British Army in Burma, Nathan Clark noticed officers wearing rough suede boots made in Cairo\'s bazaars. Back home, he turned them into the crepe-soled Desert Boot, launched by ', house('clarks'), ' around 1950.');
  add('tank-watch', 'The ', house('cartier'), ' Tank watch, dated to 1917, is said to have been inspired by the new tanks of the First World War: its sidebars are the treads, seen from above.');
  add('button-down', 'In 1896 John E. Brooks noticed English polo players buttoning down their collars to stop them flapping. ', house('brooksBrothers'), ' put the idea on a shirt, the original button-down.');
  add('no-13', 'The finale of ', designer('alexanderMcQueen'), '\'s 1999 show No. 13 had model Shalom Harlow turning on a platform in a white dress while two robots from a car factory spray-painted it, a moment ', house('alexanderMcQueen'), ' is still remembered for.');
  add('naomi-fall', 'In 1993 Naomi Campbell toppled over, smiling, on the ', house('vivienneWestwood'), ' runway in blue mock-croc "Super Elevated Gillie" platforms. The shoes are now in the V&A museum in ', 'London', '.');
  add('pendletones', 'Before they were the Beach Boys, the band called themselves the Pendletones, after the wool ', house('pendleton'), ' shirts that California surfers wore over T-shirts to keep warm.');
  add('kangol-name', 'The name ', house('kangol'), ' blends its materials: K for knitting, ANG from angora and OL from wool. It has nothing to do with kangaroos, but so many Americans asked for "the kangaroo hat" that in 1983 Kangol made a kangaroo its logo.');
  add('miniskirt', designer('maryQuant'), ' did not invent short skirts, but she made them famous from her King\'s Road shop and named the miniskirt after her favourite car, the Mini. ', house('maryQuant'), ' helped define Swinging London.');
  add('sneakers', house('keds'), ', launched by U.S. Rubber in 1916, was one of the first mass-marketed canvas sneakers. Its quiet rubber soles helped popularise the word "sneakers": you could sneak up on someone in them.');
  add('tough-mother', 'For two decades from 1984, ', house('columbia'), ' chairwoman ', designer('gertBoyle'), ' starred in ads as "One Tough Mother", testing jackets on her son Tim, even sending him through a car wash.');
  add('basement', designer('kevinPlank'), ', a college football player tired of sweat-soaked cotton T-shirts, started ', house('underArmour'), ' in 1996 in his grandmother\'s basement in ', 'Washington', ', making shirts that wicked the sweat away.');
  add('worth-models', designer('charlesFrederickWorth'), ', an Englishman in Paris, is called the father of haute couture. Instead of showing gowns on dolls, ', house('houseOfWorth'), ' had them worn by live models, the first being his wife, Marie Vernet.');
  add('goggle-jacket', 'In 1988 ', designer('massimoOsti'), ' made ', house('cpCompany'), '\'s Goggle jacket for drivers in the Mille Miglia road race, with lenses set into the hood and a little window on the wrist for a watch.');
  add('pillbox', 'Before his own label, ', designer('halston'), ' was a milliner at ', house('bergdorfGoodman'), ', where he made the pillbox hat Jacqueline Kennedy wore to the 1961 inauguration. Copies sold everywhere, and ', house('halston'), ' followed in 1968.');
  add('stan-smith', 'The ', house('adidas'), ' Stan Smith started out in 1965 as the Robert Haillet, named after a French tennis player. Stan Smith\'s face went on the tongue in 1971, but Haillet\'s name stayed on the shoe until 1978.');
  add('make-shoes', 'In New York around 1970, ', designer('manoloBlahnik'), ' showed his theatre sketches to Vogue\'s Diana Vreeland. She noticed the shoes and told him to make shoes, and he founded ', house('manoloBlahnik'), ' in London.');
  add('gommino', 'The ', house('tods'), ' Gommino driving moccasin is named after the 133 little rubber pebbles, "gommini", on its sole, made to grip a car\'s pedals.');
  add('crocs-boat', house('crocs'), ' began as a boating shoe. Its first clog, the Beach, made its debut at the Fort Lauderdale boat show in 2002, and all 200 pairs sold out.');
  add('sweatshirt', 'In 1926 Benjamin Russell Jr., a college football player tired of itchy wool jerseys, asked his father for an all-cotton practice shirt. ', house('russellAthletic'), ' says this was the first sweatshirt.');
  add('apollo-15', designer('emilioPucciDesigner'), ' came up with the idea for the Apollo 15 mission patch in 1971: three stylised birds, one for each astronaut, over the Moon. NASA artists finished the design, but the ', house('emilioPucci'), ' founder had put fashion on the Moon.');
  add('le-pliage', designer('philippeCassegrain'), ' designed ', house('longchamp'), '\'s Le Pliage in 1993, inspired by origami. The nylon bag folds down to the size of a book, and tens of millions have been sold.');
  add('globe-trotter', 'Princess Elizabeth took ', house('globeTrotter'), ' suitcases on her 1947 honeymoon and kept travelling with them as Queen. Edmund Hillary took one on his 1953 Everest expedition.');
  add('boxer-shorts', house('sunspel'), ' brought boxer shorts to Britain from America in 1947. In 2006 it dressed Daniel Craig\'s James Bond in its Riviera polo shirt for Casino Royale.');
  add('twinset', 'Otto Weisz, who joined ', house('pringleOfScotland'), ' in 1934 as the first full-time professional designer in British knitwear, is credited with introducing the twinset, a matching cardigan and sweater, and the brand\'s argyle.');
  add('lenglen', 'In 1921 ', designer('jeanPatou'), ' dressed tennis star Suzanne Lenglen in a knee-length pleated skirt and sleeveless cardigan, shocking Wimbledon. ', house('patou'), ' also put the designer\'s "JP" monogram on its sportswear, one of the first designer logos.');
  add('brioni-bond', 'For GoldenEye in 1995, costume designer Lindy Hemming needed many identical suits on a tight schedule and chose ', house('brioni'), '. The Roman tailor dressed Pierce Brosnan\'s James Bond for the rest of his films.');
  add('alexa', house('mulberry'), '\'s Alexa bag of 2010 was named after Alexa Chung, who was often photographed carrying a vintage Mulberry men\'s briefcase.');
  add('kill-bill', 'Uma Thurman\'s yellow tracksuit and yellow ', house('onitsukaTiger'), ' sneakers in Kill Bill (2003) were a nod to Bruce Lee\'s look in Game of Death. The film helped revive the brand.');
  add('ma-1', 'The bright orange lining of the MA-1 flight jacket, made by ', house('alphaIndustries'), ' for the U.S. military from 1963, was for emergencies: a downed pilot could wear it inside out so rescuers could spot him.');
  add('boss-of-the-plains', designer('johnBStetson'), ' went west for the Pikes Peak gold rush and is said to have made a broad-brimmed felt hat to keep the rain off. In 1865 he started ', house('stetson'), ' in Philadelphia with a hat called the Boss of the Plains.');
  add('freestyle', house('reebok'), '\'s Freestyle (1982) was one of the first athletic shoes designed for women. Made for the aerobics boom, it was soon more than half of Reebok\'s sales.');
  add('mondrian', 'In 1965 ', designer('yvesSaintLaurent'), ' turned Piet Mondrian\'s grid paintings into simple jersey shift dresses. The ', house('saintLaurent'), ' Mondrian dress became one of the best-known looks of the 1960s.');
  add('mackintosh', 'In 1823 ', designer('charlesMacintosh'), ', a Glasgow chemist, patented a waterproof cloth made by sandwiching rubber between two layers of fabric. Raincoats took his name, with an extra K, and ', house('mackintosh'), ' still makes them.');
  add('klondike', designer('clintonFilson'), ' opened his Seattle store in 1897 to outfit prospectors heading north for the Klondike gold rush. ', house('filson'), ' still makes heavy wool and waxed-cotton clothes for the outdoors.');
  add('apostrophe', designer('garyComer'), ' meant to call his company Land\'s End, but the first catalogue misplaced the apostrophe. There was no money to reprint it, so the mistake became the name: ', house('landsEnd'), '.');
  add('penneys', designer('arthurRyan'), ' opened his first store in Dublin in 1969 as Penneys. J. C. Penney held the name abroad, so outside the Republic of Ireland the shops are called ', house('primark'), '.');
  add('unikko', designer('armiRatia'), ' declared that ', house('marimekko'), ' would never print flowers. In 1964 ', designer('maijaIsola'), ' answered with a whole collection of them, including the big poppy print Unikko, now the brand\'s best-known pattern.');
  add('cendrillon', designer('roseRepetto'), ' began by making ballet shoes for her son, the dancer Roland Petit. In 1956 she made a red ballet flat for Brigitte Bardot, who wore it in And God Created Woman, and the ', house('repetto'), ' Cendrillon became a street shoe.');
  add('persol-714', house('persol'), '\'s name comes from the Italian "per il sole", for the sun. Steve McQueen wore its folding 714 sunglasses in The Thomas Crown Affair (1968).');
  add('bvlgari', designer('sotiriosVoulgaris'), ' was a Greek silversmith who settled in Rome. ', house('bulgari'), ' writes its name BVLGARI with a V in place of the U, in the style of ancient Roman inscriptions.');
  add('samson', designer('jesseShwayder'), ' named one of his early suitcases after the biblical strongman Samson. The name stuck, and his Denver trunk company became ', house('samsonite'), '.');
  add('clyde', 'In 1973 ', house('puma'), ' made the Clyde for New York Knicks star Walt "Clyde" Frazier, famous for his flashy style off the court. It is often called the first signature basketball shoe.');
  add('speedy-25', 'Audrey Hepburn is said to have asked ', house('louisVuitton'), ' for a smaller version of its Speedy bag in the mid-1960s. The result, the Speedy 25, became one of its best-loved sizes.');
  add('napapiiri', house('napapijri'), ' takes its name from "napapiiri", Finnish for the Arctic Circle. ', designer('giulianaRosset'), ' started it in the Aosta Valley in 1987 with travel bags.');
  add('hollister-story', house('hollister'), ' says it was founded in 1922 by a young Yale graduate named John M. Hollister who sailed the Pacific. He never existed: ', house('abercrombieFitch'), ' invented the story when it launched the brand in 2000.');
  add('expedition-outfitter', 'Before it sold to teenagers, ', house('abercrombieFitch'), ' was an expedition outfitter in New York. It equipped Theodore Roosevelt for his 1909 African safari.');
  add('trench-boots', 'In the First World War the British Army asked the North British Rubber Company, the forerunner of ', house('hunter'), ', for boots that could cope with flooded trenches. It made more than a million pairs.');
  add('ugg-surf', 'After a cold late-night surf in California, Australian ', designer('brianSmith'), ' realised nobody in America sold the sheepskin boots surfers wore at home. In 1978 he started ', house('ugg'), ', selling them from the back of a van.');
  add('delvaux', designer('charlesDelvaux'), ' founded ', house('delvaux'), ' in Brussels in 1829, a year before Belgium itself existed. It calls itself the oldest fine leather goods house in the world, and filed one of the earliest handbag patents in 1908.');
  add('water-shield', house('aquascutum'), ' is Latin for "water shield". ', designer('johnEmary'), ' opened his Regent Street shop in 1851 and patented a waterproof wool, which went on to clothe British officers in the Crimean War.');
  add('seagull', designer('hidehikoYamane'), ' named ', house('evisu'), ' after Ebisu, the Japanese god of fishermen and fortune. He hand-painted a seagull on the back pocket of each early pair of jeans, calling it "a half-joke".');
  add('moon-girl', 'For his 1964 Space Age collection, ', designer('andreCourreges'), ' sent out short A-line dresses, goggle sunglasses and flat white boots. The ', house('courreges'), ' boot became the go-go boot of the 1960s.');
  add('air-force-1', designer('bruceKilgore'), '\'s Air Force 1 of 1982, named after the president\'s plane, was the first basketball shoe with ', house('nike'), ' Air cushioning. Nike stopped making it in 1984, then brought it back after shops in Baltimore asked.');
  add('toscani', 'From 1982 photographer Oliviero Toscani made ', house('benetton'), '\'s ads about racism, war and AIDS instead of clothes. His 1992 photo of AIDS activist David Kirby with his family was one of the most argued-over adverts ever run.');
  add('superdry-japanese', designer('julianDunkerton'), ' and ', designer('jamesHolder'), ' took the idea for ', house('superdry'), ' from a trip to Tokyo. The Japanese on its clothes looks authentic but reads as near-nonsense to Japanese speakers; the company has admitted using machine translation.');
  add('sperry-dog', 'In 1935 ', designer('paulSperry'), ' watched his cocker spaniel, Prince, run across ice without slipping. He cut grooves like the cracks in the dog\'s paw pads into a rubber sole, and the ', house('sperry'), ' Top-Sider boat shoe was born.');
  add('k-way', 'Watching people get soaked on a rainy Paris day, ', designer('leonClaudeDuhamel'), ' made a light nylon jacket that folds into its own pouch. He called it "En-cas", as in "just in case" of rain, and the name became ', house('kWay'), '.');
  add('garden-hose', 'Swiss triathlete ', designer('olivierBernhard'), ' tested the first ', house('onRunning'), ' prototype with pieces of garden hose glued to the sole. The hollow pods, cushioning on landing and flattening for push-off, became its CloudTec sole.');
  add('teva', 'Grand Canyon river guide ', designer('markThatcher'), ' needed sandals that would stay on in the rapids, so he attached two Velcro watch straps to a pair of flip-flops. He named ', house('teva'), ' after the Hebrew word for nature.');
  add('hoka-fly', designer('nicolasMermoud'), ' and ', designer('jeanLucDiard'), ', who had worked at ', house('salomon'), ', started ', house('hoka'), ' in Annecy in 2009 with oversized cushioned soles. They took its original name, Hoka One One, from Māori, explaining it as "to fly over the earth".');
  add('tumi-knife', designer('charlieClifford'), ' served in the Peace Corps in Peru before starting his luggage company in 1975. He named it ', house('tumi'), ' after the tumi, an ancient Peruvian ceremonial knife.');
  add('ted-baker', 'There is no Ted Baker. ', designer('rayKelvin'), ' named his 1988 Glasgow shirt shop after an invented alter ego, an aviator and sportsman, and ', house('tedBaker'), ' grew for years on word of mouth instead of advertising.');
  add('mystery-set', 'In 1933 ', house('vanCleefArpels'), ' patented its Mystery Set, in which rubies and sapphires slide onto gold rails hidden underneath, so no metal shows between the stones. A single clip can take more than 300 hours.');
  add('swarovski-machine', 'In 1892 ', designer('danielSwarovski'), ' patented an electric machine for cutting crystal, until then cut by hand. He set up ', house('swarovski'), ' in Wattens in the Tyrol in 1895 to run it on local hydroelectric power.');
  add('poor-boy', 'Pregnant in 1962 and unable to find a soft sweater, ', designer('soniaRykiel'), ' had one made. Her small, tight striped "poor boy" sweater made the cover of Elle and made her the Queen of Knits; ', house('soniaRykiel'), ' followed in 1968.');
  add('seven-easy-pieces', 'In 1985 ', designer('donnaKaran'), '\'s first collection under her own name was built around Seven Easy Pieces, starting with a bodysuit, that working women could mix and match. ', house('donnaKaran'), ' helped popularise the capsule wardrobe.');
  add('vera-wang-skater', designer('veraWang'), ' was a competitive figure skater who missed the 1968 Olympic team, then spent years as a Vogue editor. Planning her own wedding around 40, she couldn\'t find a dress she liked and went on to found ', house('veraWang'), ' bridal.');
  add('sam-bag', 'In 1993 ', designer('kateSpadeDesigner'), ', a former Mademoiselle accessories editor, and ', designer('andySpade'), ' launched ', house('kateSpade'), ' with six simple handbags. The first, a boxy black nylon tote called the Sam, became the label\'s icon.');
  add('motorities', 'In 1893 ', designer('alfredDunhill'), ' turned his father\'s saddlery business into Dunhill\'s Motorities, selling "everything but the motor": goggles, horns, lamps and leather coats for the first motorists. ', house('dunhill'), ' later moved into tobacco and menswear.');
  add('petit-bateau-pants', 'In 1918 ', house('petitBateau'), ' cut the legs off long woollen underwear to make the first modern cotton briefs. The brand name comes from the French nursery rhyme "Maman, les p\'tits bateaux".');
  add('breakfast-at-tiffanys', 'The black satin sheath ', designer('hubertDeGivenchy'), ' made for Audrey Hepburn in Breakfast at Tiffany\'s (1961) defined the little black dress. One of the ', house('givenchy'), ' copies sold at Christie\'s in 2006 for £467,200.');
  add('jimmy-choo-11', 'The son of a shoemaker in Penang, ', designer('jimmyChoo'), ' made his first shoe at 11. After training in London he made shoes by hand in a Hackney workshop, with Princess Diana among his clients, before ', house('jimmyChoo'), ' became a brand in 1996.');
  add('buffalo-check', house('woolrich'), ', started by ', designer('johnRich'), ' at a Pennsylvania woollen mill in 1830, calls itself America\'s oldest outdoor clothing maker. Its red and black buffalo check became the plaid of loggers and hunters.');
  add('gymshark-garage', 'In 2012 ', designer('benFrancis'), ', a 19-year-old student delivering pizzas, bought a sewing machine and a screen printer and started making gym wear in his parents\' garage with ', designer('lewisMorgan'), '. ', house('gymshark'), ' made him a billionaire.');
  add('camper-peasant', house('camper'), ' is the Majorcan word for peasant. ', designer('lorenzoFluxa'), ' founded it in 1975, and its first shoe, the Camaleón, was based on farmers\' shoes and made with old tyres.');
  add('locker-loop', designer('bernardGantmacher'), '\'s shirt company, ', house('gant'), ', started in New Haven in 1949 and sold through the Yale Co-op. It claims three shirt details: the button at the back of the collar, the box pleat, and the locker loop for hanging a shirt in a gym locker.');
  add('oneill-wetsuit', designer('jackONeill'), ' opened a surf shop in his San Francisco garage in 1952 and began gluing together neoprene vests for the cold water. He did not invent the wetsuit, but ', house('oneill'), ' did more than anyone to make it what surfers wear.');
  add('iron-ranger', house('redWing'), ' is named after its hometown, Red Wing, Minnesota. Its Iron Ranger boot was made for the iron miners of the Mesabi Range, who were called Iron Rangers.');
  add('superga-2750', 'In 1925 ', designer('walterMartiny'), ' noticed the footprints his wife left after tennis and used vulcanised rubber, as on car tyres, for a shoe sole. The resulting ', house('superga'), ' 2750 is still made today.');
  add('supreme-brick','In 2016 ', house('supreme'), ' sold a red clay brick stamped with its logo for $30. It sold out within minutes and soon appeared on resale sites for many times the price.');
  add('spike-lee-cap', 'In 1996 Spike Lee asked ', house('newEra'), ' for a red Yankees 59FIFTY to match his ', house('starter'), ' jacket at the World Series. Caps were then made only in team colours, so the Yankees had to approve it, and custom-colour fitted caps took off.');
  add('ebbets', designer('jerryCohen'), ' was looking for a vintage wool baseball jersey to wear on stage with his band and couldn\'t find one. In 1988 he started ', house('ebbetsFieldFlannels'), ' in ', 'Seattle', ' to remake them, focusing on long-gone minor league and Negro league teams.');
  add('junya-rain', designer('junyaWatanabe'), ' joined ', house('commeDesGarcons'), ' as a pattern cutter in 1984. In 1999 ', house('junyaWatanabe'), ' showed reversible clothes with a waterproof side and tested them on the catwalk under artificial rain.');
  add('black-scale', house('blackScale'), ' began in ', 'San Francisco', ' in 2007. The brand says ', designer('asapRocky'), ' first came in to buy clothes for his 2011 "Purple Swag" video shoot, and it released a capsule collection with him in 2012.');
  add('been-trill', house('beenTrill'), ' began as a DJ crew. ', designer('virgilAbloh'), ', ', designer('heronPreston'), ', ', designer('matthewMWilliams'), ' and ', designer('justinSaunders'), ' formed it in ', 'London', ' during Kanye West and Jay-Z\'s Watch the Throne tour, because they weren\'t hearing the music they liked in the clubs.');
  add('quiksilver-wave', house('quiksilver'), ', founded in ', 'Torquay', ' in 1969 by ', designer('alanGreen'), ' and ', designer('johnLaw'), ', took its mountain-and-wave logo from Hokusai\'s woodblock print The Great Wave off Kanagawa.');
  add('off-the-wall', house('vans'), '\' "Off the Wall" slogan, first used in 1976, was skateboarders\' slang for tricks in empty swimming pools. That year skaters Tony Alva and Stacy Peralta designed the padded-collar #95, now called the Era.');
  add('tom-ford-show', 'When ', designer('tomFord'), ' returned to womenswear in 2010, he showed ', house('tomFord'), ' to about 100 guests in ', 'New York', ' and allowed just one photographer. The models included Beyoncé, Julianne Moore and Lauren Hutton.');
  add('ganryu', 'Each ', house('fumitoGanryu'), ' garment carries a "Descriptive Label" naming the people involved in making it. ', designer('fumitoGanryu'), ' learned the craft as a pattern maker for ', house('junyaWatanabe'), ' at ', house('commeDesGarcons'), '.');
  add('nanga', house('nanga'), ' is named after Nanga Parbat, the Himalayan "Killer Mountain". It grew from a sewing business in ', 'Maibara', ', a centre of Japanese futon making, that began sewing sleeping bags for another outdoor brand, and its repair work led to its lifetime repair service.');
  add('suicoke', 'Before its sandals, ', house('suicoke'), ', founded in ', 'Tokyo', ' in 2006, made home goods such as hand-painted Russian nesting dolls and matryoshka lamps. It has never explained its name, and its designers stay anonymous.');
  add('yohji-rei', designer('reiKawakubo'), ' and ', designer('yohjiYamamoto'), ' were dating when they made their Paris debuts in April 1981, showing loose, black, distressed clothes to a small audience at the InterContinental hotel. Some critics called the look of ', house('commeDesGarcons'), ' and ', house('yohjiYamamoto'), ' "Hiroshima chic".');
  add('crash-watch', 'The ', house('cartier'), ' Crash, made in London in 1967, has a melted-looking, asymmetric case. Legend says it copied a watch bent in a car accident, but historians think designer Rupert Emmerson simply twisted an older Cartier shape.');
  add('forever-21', designer('doWonChang'), ' worked as a janitor, at a gas station and in a coffee shop after moving from Korea. In 1984 he and ', designer('jinSookChang'), ' opened Fashion 21 in ', 'Los Angeles', ', later ', house('forever21'), ', whose yellow bags carried "John 3:16" printed on the bottom.');
  add('play-heart', 'The heart with eyes of ', house('cdgPlay'), ' was drawn by the Polish artist Filip Pagowski for a different ', house('commeDesGarcons'), ' project that never used it. ', designer('reiKawakubo'), ' later picked it as the logo for the PLAY line, launched in 2002.');
  add('converse-ww2', 'During the Second World War, the ', house('converse'), ' All Star was the official athletic training shoe of the U.S. armed forces, worn by GIs in basic training.');
  add('ader-error', house('aderError'), ' is run by an anonymous collective of designers in ', 'Seoul', ', founded in 2014. They have said "Ader" is an acronym, A for aesthetic and D for drawing, while "Error" reflects their love of the imperfections usually seen as mistakes.');
  add('gentle-monster', house('gentleMonster'), ' was founded in ', 'Seoul', ' in 2011 by ', designer('hankookKim'), ', a former academic with no fashion experience. Its stores are fitted out like art galleries with huge installations, and the brand took off after Jun Ji-hyun wore its glasses in the drama My Love from the Star.');
  add('rick-nike', 'The side panel on ', designer('rickOwens'), '\'s early Dunk and Geobasket sneakers looked a lot like ', house('nike'), '\'s Swoosh. Owens says Nike sent him a cease and desist around 2008, and later ', house('rickOwens'), ' Geobaskets dropped the panel. "I swooned with flattery," he said.');
  add('chrome-hearts-custom', house('chromeHearts'), ' is famous for reworking other brands\' classics by hand: vintage ', house('levis'), ' jeans covered in leather cross patches, ', house('timberland'), ' boots with silver cross eyelets and dagger heels, and ', house('converse'), ' Chucks with leather crosses and sterling silver details. Its cross-patch Levi\'s can resell for thousands of dollars.');
  add('burberry-licences', 'When Angela Ahrendts took over ', house('burberry'), ' in 2006, 23 licensees around the world were making Burberry products, and Japan even had its own Blue Label and Black Label lines. Burberry spent the next decade taking its licences back, and in 2016 merged its Prorsum, London and Brit lines into a single Burberry label.');
  add('the-ten', 'For "The Ten" in 2017, ', designer('virgilAbloh'), ' took apart ten classic sneakers from ', house('nike'), ', ', house('jordanBrand'), ' and ', house('converse'), ' for ', house('offWhite'),
    '. They sold out everywhere, and the Air Jordan 1, $190 in the shops, went on to resell for more than ten times that.');
  add('pyrex', 'In 2012 ', designer('virgilAbloh'), '\'s first label, ', house('pyrexVision'), ', printed "PYREX 23" on deadstock ', house('ralphLauren'),
    ' Rugby flannels and sold them for around $550. Buyers soon noticed they were Rugby shirts with a print added, and Abloh closed the label the next year to start ', house('offWhite'), '.');
  add('ain-t-laurent', 'In 2012 ', designer('hediSlimane'), ' dropped "Yves" from the ready-to-wear name, now ', house('saintLaurent'), '. When ', house('colette'), ' sold parody T-shirts reading "Ain\'t Laurent Without Yves", Saint Laurent stopped selling to the Paris store; the two made up in 2017.');
  add('margiela-white', 'When ', house('maisonMargiela'), ' started in 1988 it had little money, and its furniture came from flea markets in every style. Painting it all white made it match, and white walls, white cotton covers and staff in white lab coats, like couture atelier workers, became the house look.');
  add('auralee', designer('ryotaIwai'), ' didn\'t want a dramatic name or his own, so he chose ', house('auralee'), ', the title of an old American song he liked the sound of. He then learned it could mean "land that shines", which suited clothes he wanted to look good in morning light.');
  add('hysteric-glamour', designer('nobuhikoKitamura'), ' took day and evening classes to finish fashion school in three years, and launched ', house('hystericGlamour'), ' in ', 'Tokyo', ' in 1984, at 21. In 1993 the brand published photo books with Daido Moriyama, Nobuyoshi Araki and Terry Richardson.');
  add('porter', house('porterYoshida'), '\'s PORTER label, launched in 1962, is named after hotel porters, who carry guests\' bags. The company motto, "One stitch, all soul", comes from its founder, ', designer('kichizoYoshida'), '.');
  add('kate-spade', designer('kateSpadeDesigner'), ' was an accessories editor at Mademoiselle magazine who couldn\'t find a practical handbag she liked. In 1993 she and ', designer('andySpade'), ' launched ', house('kateSpade'), ' with six simple bag shapes, starting from a paper prototype called the Sam.');
  add('gatsby', designer('ralphLaurenDesigner'), ' made shirts, ties and suits for Robert Redford in The Great Gatsby (1974), his first film work. In 1977 Diane Keaton wore ', house('ralphLauren'), ' menswear in Annie Hall, though Lauren said the look was "pure Diane Keaton".');
  add('huf-plantlife', 'Pro skater ', designer('keithHufnagel'), ' opened ', house('huf'), ' as a small sneaker shop in ', 'San Francisco', ' in 2002. Its marijuana-leaf Plantlife socks were dreamed up around 2005, before HUF even made socks, and became a huge hit around 2011.');
  add('diamond-dunk', designer('nickTershay'), ' started ', house('diamondSupplyCo'), ' in ', 'San Francisco', ' in 1998 selling skateboard hardware. Its 2005 ', house('nike'), ' SB Dunk, in Tiffany blue with black croc-print panels and a silver Swoosh, took the brand far beyond skateboarding.');
  add('awake-ny', designer('angeloBaque'), ' started ', house('awakeNy'), ' in 2012 while still brand director at ', house('supreme'), ', where he worked for about a decade. He left in 2016 to build it up, and in 2023 opened its first shop, on Orchard Street in the Lower East Side.');
  add('drakes', house('drakes'), ' was founded in East London in 1977 by ', designer('michaelDrake'), ', ', designer('jeremyHull'), ' and ', designer('isabelDickson'), ', who had worked at ', house('aquascutum'),
    ', and began with men\'s scarves. Ties came in the mid-1980s, after customers kept asking where Michael Drake got his.');
  add('chanel-no-5', 'When the perfumer Ernest Beaux presented ', designer('cocoChanel'), ' with a row of numbered samples in 1920, she chose the fifth. Five was said to be her lucky number, and ', house('chanel'), ' No. 5 went on sale in 1921.');
  add('boss-mclaren', house('hugoBoss'), ' sponsored the McLaren Formula One team from 1981 to 2014, often called the longest sponsorship in F1 history. In 2015 it moved to Mercedes.');
  add('maison-guiette', 'In 1983 ', designer('annDemeulemeester'), ' and her husband, the photographer Patrick Robyn, bought Maison Guiette in ', 'Antwerp', ', Le Corbusier\'s only surviving building in Belgium. They restored it and made it their home, two years before she founded ', house('annDemeulemeester'), '.');
  add('jeremy-scott-paper', 'With no money for fabric, ', designer('jeremyScott'), ' made much of his first ', house('jeremyScottLabel'), ' show in Paris, in 1997, from paper hospital gowns. His models walked barefoot or in heels wrapped in bandages.');
  add('bern-studs', 'In the rain-soaked 1954 World Cup final in Bern, West Germany beat favourites Hungary 3–2 wearing ', house('adidas'), ' boots with screw-in studs, which could be swapped for longer ones as the pitch turned to mud.');
  add('red-october', 'By the time ', house('nike'), ' released the long-delayed Air Yeezy 2 "Red October" on 9 February 2014, ', designer('kanyeWest'), ' had already left for ', house('adidas'),
    '. A single tweet announced the surprise drop, and it sold out in about 11 minutes; ', house('yeezy'), ' launched with adidas the next year.');
  add('born-x-raised', designer('chrisSpantoPrintup'), ' grew up in the Oakwood neighbourhood of Venice, Los Angeles, in the house his great-grandparents bought in the 1930s. He and ', designer('alex2ToneErdmann'),
    ' started ', house('bornXRaised'), ' in 2013 as a statement against the gentrification changing his neighbourhood.');
  add('juicy-couture', designer('pamelaSkaistLevy'), ' and ', designer('gelaNashTaylor'), ' met working in a Los Angeles boutique and started out making maternity jeans. Their ', house('juicyCouture'),
    ' velour tracksuit took off in the early 2000s, after one was made for Madonna, reportedly embroidered with "Madge".');
  add('avirex', designer('jeffClyman'), ' flew vintage warplanes at air shows wearing his father\'s Army Air Corps leather flight jacket. So many people are said to have asked to buy it that in 1975 he started ', house('avirex'), ' to make flight jackets of his own.');
  add('coogi', house('coogi'), ' began in ', 'Melbourne', ' in 1969 as Cuggi and took its current name in 1987. Its colourful knits are often called "Cosby sweaters", though whether Bill Cosby ever wore one is disputed; it was The Notorious B.I.G. who made them a 1990s hip-hop staple.');
  add('mec', house('mec'), ' was dreamed up in 1970 by four climbers from a university outdoor club in ', 'Vancouver', ', sheltering in a tent in a storm on Mount Baker. Canadians then had to drive to Seattle for good gear, so in 1971 they started their own co-op at home, with six members and $65.');
  add('alpinestars', house('alpinestars'), ' is named after the stella alpina, the Italian name for the edelweiss. ', designer('santeMazzarolo'), ' started it in ', 'Asolo', ' in 1963 making hiking and ski boots, before it moved into motocross and racing.');
  add('kolor', designer('junichiAbe'), ' has said the name ', house('kolor'), ' has no special meaning: he wanted a short foreign word that sounded familiar, like "white" or "green", but too broad to picture. His wife, ', designer('chitoseAbe'), ', founded ', house('sacai'), '.');
  add('cotton-on', house('cottonOn'), '\'s first "shop" was the boot of a Ford Bronco. In 1988 ', designer('nigelAustin'), ' sold acid-wash denim jackets from it at a market in ', 'Geelong', ', the first for $30, and the first Cotton On store opened in the city in 1991.');
  add('zanerobe', house('zanerobe'), ' began in ', 'Sydney', ' in 2002 with a bet over a beer: ', designer('leithTestoni'), ' and ', designer('jonathanYeo'), ' wagered on who could design the better woven shirt. Within a couple of weeks they had a first collection.');
  add('steve-madden', designer('steveMadden'), ' started ', house('steveMadden'), ' in 1990 with $1,100, selling a clog he had designed, the Marilyn, out of the trunk of his car.');
  add('blundstone', designer('johnBlundstone'), ' was a coachbuilder before he began selling footwear in ', 'Hobart', ' in 1870. Brothers James and Thomas Cuthbertson bought the business in the 1930s, and their family still owns ', house('blundstone'), ', whose elastic-sided boots Australians call "Blunnies".');
  add('big-red-boot', house('mschf'), '\'s Big Red Boots, released in February 2023 for $350, look like cartoon boots: a red TPU rubber shell over an EVA foam sole. They looked a lot like Astro Boy\'s, though MSCHF never named him.');
  add('tapout', designer('charlesMaskLewis'), ', ', designer('danCaldwell'), ' and ', designer('timKatz'), ' maxed out their credit cards to start ', house('tapout'),
    ' in 1997, selling T-shirts from car trunks at underground fight events. In 2009 Mask became the first non-fighter in the UFC Hall of Fame.');
  add('von-dutch', house('vonDutch'), ' is named after Kenny Howard, the hot-rod pinstriper known as Von Dutch, whose family called him "Dutch" for being stubborn. He died in 1992; the brand that put his name on 2000s trucker hats was started after his death.');
  add('assc', designer('neekLurk'), ' was running social media at ', house('stussy'), ' when he started ', house('antiSocialSocialClub'), ' in 2015. He posted a Photoshopped mock-up of a T-shirt online and had shirts made only once people ordered them; the first batch was 12.');
  add('momotaro', house('momotaro'), ' is named after Momotarō, the Peach Boy of Japanese folklore, who was born from a giant peach and set off to fight demons. Its pink selvedge nods to the peach, and the two white "Going to Battle" stripes on its back pockets are said to stand for the flag he carried.');
  add('gildan', house('gildan'), ' grew out of Harley, a children\'s clothing maker started in ', 'Montreal', ' in 1946 by the grandfather of ', designer('glennChamandy'), ' and ', designer('gregChamandy'),
    '. The brothers bought a knitting mill in 1984 and named it Gildan, reportedly a blend of two Harley salesmen\'s names. In 2025 it took over the owner of ', house('hanes'), '.');
  add('gyakusou', designer('junTakahashi'), ' of ', house('undercover'), ' runs with a crew in ', 'Tokyo', '\'s Yoyogi Park that goes round the opposite way to everyone else. When he started a running line with ', house('nike'), ' in 2010, he called it Gyakusou, roughly "running in reverse".');
  add('prada-marfa', 'In 2005 the artists Elmgreen & Dragset built Prada Marfa, a fake ', house('prada'), ' boutique beside a highway in the West Texas desert, with ', designer('miucciaPrada'),
    '\'s blessing. It is stocked with real 2005 shoes and bags, but the door never opens; after thieves emptied it the night it was unveiled, the bags had their bottoms cut out.');
  add('205w39nyc', 'When ', designer('rafSimons'), ' took over ', house('calvinKlein'), ' in 2016, he renamed its runway line Calvin Klein 205W39NYC: 205 West 39th Street, ', 'New York', ', is the address of the company\'s Manhattan headquarters.');
  add('white-mountaineering', designer('yosukeAizawa'), ' worked under Junya Watanabe at ', house('commeDesGarcons'), ' before founding ', house('whiteMountaineering'),
    ' in 2006. The name joins his two sides: "White" for the city, and "Mountaineering" for the outdoors he grew up loving with his father.');
  add('snow-peak', 'Climber ', designer('yukioYamai'), ' was unhappy with the gear he could buy, so in 1958 he had the metalworkers of ', 'Sanjo', ' make his own crampons and pitons. The brand name ', house('snowPeak'), ', registered in 1963, comes from snow-capped Mount Tanigawa, which he loved to climb.');
  add('song-for-the-mute', designer('lynaTy'), ' and ', designer('melvinTanaya'), ' met as students in ', 'Sydney', ', paired up because each surname began with T. They started ', house('songForTheMute'), ' as a side project while each held a full-time job; its first piece was a graphic T-shirt.');
  add('craig-green', designer('craigGreen'), '\'s debut at Fashion East in January 2013 sent models out in masks of splintered wooden planks. His first solo show, for spring/summer 2015 in ', 'London', ', left members of the front row in tears, and ', house('craigGreen'), ' became a cult label.');
  add('molly-goddard', 'In the first series of Killing Eve, in 2018, the assassin Villanelle wore a huge pink tulle ', house('mollyGoddard'), ' dress to a psychiatric assessment, then strode out into the street in it. The scene is credited with bringing tulle back for the whole year.');
  add('simone-rocha', designer('simoneRochaDesigner'), ' is the daughter of the Hong Kong-born, ', 'Dublin', '-based designer ', designer('johnRocha'), ', and worked in his studio from the age of 13. Brogues on clear Perspex soles that seemed to float became one of the first signatures of ', house('simoneRocha'), '.');
  add('yume-yume', house('yumeYume'), '\'s Truck Slide was dreamed up at a petrol station on a van drive from Paris back to ', 'Amsterdam', ', where ', designer('evaKorsten'), ' and ', designer('daveHendriks'), ' saw the slides truck drivers wear on the road. Its Tyre Slide came from a folded tyre spotted in an Amsterdam street.');
  add('patta', house('patta'), ' is Surinamese slang for "shoe". ', designer('edsonSabajo'), ' and ', designer('guillaumeSchmidt'), ' opened it in 2004 on the first floor of Nieuwezijds Voorburgwal 142 in ', 'Amsterdam', ', and for its first years it was just a sneaker shop.');
  add('stutterheim', designer('alexanderStutterheim'), ' found his grandfather\'s old fisherman\'s raincoat in a barn on Arholma, in the Stockholm archipelago, and reworked it into the first ', house('stutterheim'),
    ' coat, sold from his flat. He calls the brand "Swedish melancholy": "Melancholy is an essential part of being a human being, and you shouldn\'t fight it."');
  add('real-mccoys', house('realMccoys'), ' grew out of a limited run of about 300 reproduction A-2 flight jackets that illustrator ', designer('hiroshiOkamoto'),
    ' made as a project for POPEYE magazine in the late 1980s. Its name borrows the phrase "the real McCoy": the genuine article.');
  add('coperni', house('coperni'), ' is named after the astronomer Nicolaus Copernicus. At its spring/summer 2023 show in ', 'Paris', ', in 2022, Bella Hadid walked out in her underwear and had a white slip dress sprayed onto her body with Fabrican, a liquid fibre that dries into fabric.');
  add('marni', house('marni'), ' grew out of the fur business of her husband Gianni\'s family when ', designer('consueloCastiglioni'), ' started it in ', 'Milan', ' in 1994. It is named after Gianni\'s sister Marina, whose nickname was Marni.');
  add('harry-cardigan', 'In 2020 Harry Styles wore a patchwork ', house('jwAnderson'), ' cardigan, and so many fans knitted copies on TikTok that the brand published the knitting pattern for free that July. The original cardigan is now in the V&A\'s collection.');
  add('bottega-jeans', 'The first look of ', designer('matthieuBlazy'), '\'s debut ', house('bottegaVeneta'), ' show, in 2022, was a white tank top and blue jeans. Both were actually leather, the jeans printed to look like denim, and they sold for around $6,800.');
  add('double-tour', 'The Apple Watch Hermès, launched in 2015, came with ', house('hermes'), '\'s Double Tour strap, which wraps twice around the wrist. ', designer('martinMargiela'),
    ' designed it in 1998, while he was designing Hermès womenswear, for the Cape Cod watch.');
  add('paraboot', designer('remyAlexisRichard'), ' saw rubber-soled boots on a trip to America in 1926. The next year he registered the name ', house('paraboot'), ': "Para" for Pará, the Amazon port that shipped the latex for his soles, plus "boot".');
  add('11bbs', designer('borisBidjanSaberi'), ' named his second line, ', house('elevenBbs'), ', launched in 2013, after his birthday, 11 September, and his fascination with numerology.');
  add('guidi-matrix', 'For The Matrix Resurrections (2021), costume designer Lindsay Pugh asked the old ', 'Pescia', ' tannery ', house('guidi'), ' to make custom footwear. The boots and shoes worn by Neo, Trinity, Morpheus and Bugs were later sold in small numbers.');
  add('chrome-hearts-film', 'One of ', house('chromeHearts'), '\'s first big jobs was making costumes for a low-budget 1989 horror comedy, Chopper Chicks in Zombietown. The film\'s working title is said to have been Chrome Hearts, and ', designer('richardStark'), ' kept the name for the brand.');
  add('dr-martens-townshend', 'Pete Townshend of The Who started wearing ', house('drMartens'), ' 1460 boots on stage in 1967, as a sign of working-class pride. Until then they had mostly been sturdy, cheap workwear.');
  add('old-navy', 'Gap\'s Mickey Drexler turned down names such as Forklift and Monorail for the company\'s new budget chain. He found the one he wanted on a sign for a Paris bar, Old Navy, and in 1994 the stores became ', house('oldNavy'), '.');
  add('skechers', designer('robertGreenberg'), '\'s children are said to have suggested the name ', house('skechers'), ' in 1992. "Skecher" was Southern California slang for a restless kid with too much energy to sit still.');
  add('havaianas', 'The rice-grain pattern on a ', house('havaianas'), ' footbed is a nod to Japanese zori, the straw sandals that inspired the rubber flip-flop in 1962.');
  add('mugler-zenith', 'For the 10th anniversary of ', house('mugler'), ' in 1984, ', designer('thierryMugler'), ' sold tickets to the public. About 6,000 people filled the Zénith concert hall in ', 'Paris', ' for one of the first fashion shows staged as a spectacle.');
  add('alaia-calendar', designer('azzedineAlaia'), ' refused to follow the fashion calendar. ', house('alaia'), ' showed collections only when they were finished, often days or months after Paris Fashion Week, and the editors came anyway.');
  add('jansport', designer('murrayMcCory'), ' told his girlfriend, ', designer('janisLewis'), ', who sewed the first packs: "If you marry me, I\'ll name the company after you." ', house('janSport'), ', started in ', 'Seattle', ' in 1967, carries her name.');
  add('obey-andre', 'In 1989, as a student at the Rhode Island School of Design, ', designer('shepardFairey'), ' was showing a friend how to cut a stencil and used a newspaper wrestling ad with Andre the Giant\'s face. The "Andre the Giant Has a Posse" sticker campaign became OBEY Giant and, later, the clothing brand ', house('obey'), '.');
  add('sears-homes', 'From 1908 to 1940 you could buy a whole house from the ', house('sears'), ' catalogue. Around 70,000 Sears Modern Homes were shipped by rail as kits of numbered parts, with instructions, for buyers to put up themselves.');
  add('mango-fruit', designer('isakAndic'), ' is said to have named ', house('mango'), ' after tasting the fruit on a trip to the Philippines. He opened the first shop on Barcelona\'s Passeig de Gràcia in 1984.');
  add('herschel-town', house('herschelSupply'), ' is named after Herschel, a hamlet of a few dozen people in Saskatchewan where ', designer('jamieCormack'), ' and ', designer('lyndonCormack'), '\'s great-grandparents settled after leaving Scotland in 1906.');
  add('karrimor', house('karrimor'), ' began with ', designer('maryParsons'), ' and her sister ', designer('graceDavies'), ' sewing bicycle bags for the family\'s cycle shop in Lancashire. The name was simple advice: "carry more".');
  add('warby-parker', 'In 2009 ', designer('davidGilboa'), ' wandered into a Jack Kerouac exhibition at the New York Public Library and spotted two characters in the writer\'s journals, Warby Pepper and Zagg Parker. The founders combined them to name ', house('warbyParker'), '.');
  add('everlast-swim', house('everlast'), ' began in 1910 with swimsuits. Teenage swimmer ', designer('jacobGolomb'), ' was fed up with suits that barely lasted a season and guaranteed his for a full year. In 1917 Jack Dempsey asked him for headgear that would survive 15 rounds, and boxing took over.');
  add('brandy-melville', 'There is no Brandy and no Melville. ', house('brandyMelville'), ' takes its name from a story its founders made up, about an American girl called Brandy and an Englishman called Melville who meet and fall in love in Rome.');
  add('saucony-creek', house('saucony'), ' is named after Saucony Creek, which runs past its first factory in Kutztown, Pennsylvania. Its logo is the creek flowing around three boulders in its bed.');
  add('ellesse-semi-palla', house('ellesse'), ' is how the initials of ', designer('leonardoServadio'), ', L.S., sound in Italian. Its half-ball logo, the "semi-palla", joins the cross-section of a tennis ball with the tips of a pair of skis, the brand\'s first two sports.');
  add('proenza-schouler', house('proenzaSchouler'), ' joins the maiden names of its founders\' mothers: Proenza for ', designer('lazaroHernandez'), '\'s and Schouler for ', designer('jackMcCollough'), '\'s. Barneys bought their 2002 Parsons graduation collection outright.');
  add('russian-doll', 'For their Russian Doll couture show in 1999, ', designer('viktorHorsting'), ' and ', designer('rolfSnoeren'), ' stood Maggie Rizer on a turntable and dressed her in one ', house('viktorAndRolf'), ' layer over another, nine in all, until she looked more like a sculpture than a model.');
  add('elie-saab-halle', 'When Halle Berry became the first Black woman to win the Best Actress Oscar, in 2002, she wore a burgundy ', house('elieSaab'), ' gown with a sheer embroidered bodice. It made ', designer('elieSaab'), ', who had opened his Beirut atelier at 18, famous worldwide.');
  add('palme-dor', 'Since 1998 the Cannes Film Festival\'s Palme d\'Or has been made by ', house('chopard'), '. Co-president ', designer('carolineScheufele'), ' redesigned the palm, and since 2014 every one has been made from certified ethical gold.');
  add('3d-dress', house('irisVanHerpen'), '\'s Crystallization collection of 2010, made with architect Daniel Widrig, included what is often called the first 3D-printed garment ever sent down a runway.');
  add('common-projects', 'The gold numbers on the heel of a ', house('commonProjects'), ' Achilles are not decoration. They are the style number, European size and colour code, the same code the factory already stamped inside each shoe.');
  add('kingsman', 'Director Matthew Vaughn came up with Kingsman, a spy agency hidden behind a Savile Row tailor, during a fitting at ', house('huntsman'), '. Its shop at 11 Savile Row played the agency\'s front in the films, and its fitting room is now the Kingsman Room.');
  add('berluti-champagne', designer('olgaBerluti'), ' liked to say that "the moon burnishes" leather. ', house('berluti'), '\'s Swann Club of devoted customers met for dinners where, legend has it, they polished their shoes with chilled Dom Pérignon on Venetian linen, by moonlight.');
  add('kiton', designer('ciroPaone'), ' named his tailoring house near ', 'Naples', ', a city founded by Greek settlers, ', house('kiton'), ', after the chiton: the tunic of ancient Greece, worn in prayer to the Olympian gods.');
  add('cavalli-leather', 'Around 1970, ', designer('robertoCavalli'), ' invented and patented a way of printing patterns onto leather. ', house('hermes'), ' and ', house('pierreCardin'), ' were among the houses that ordered it, before he used it for his own ', house('robertoCavalli'), ' animal prints.');
  add('allbirds', 'Before ', house('allbirds'), ', ', designer('timBrownAllbirds'), ' was vice-captain of New Zealand\'s football team at the 2010 World Cup. He wondered why a country with so many sheep made no shoes from merino, and tested the idea on Kickstarter.');
  add('allbirds-smartbird', 'In April 2026 the company behind ', house('allbirds'), ' announced it would leave shoes behind and rent out GPU computing power for AI. It sold the Allbirds brand and, in June, renamed itself Smartbird.');
  add('mcm', house('mcm'), ' first stood for Michael Cromer München, after ', designer('michaelCromer'), ', who founded it in 1976. When new owners bought the brand they kept the letters and changed their meaning to Modern Creation München.');
  add('mykita', house('mykita'), '\'s name comes from its first workshop, a former Kita, the German short form for a children\'s daycare centre. The ', 'Berlin', ' eyewear makers called it "my Kita".');
  add('reva', house('toryBurch'), '\'s ballet flat with the big gold double-T, launched in 2006, is named the Reva after ', designer('toryBurch'), '\'s mother. Burch has written that her mother never expected to be famous for a shoe.');
  add('palm-angels', house('palmAngels'), ' began as a photo book. ', designer('francescoRagazzi'), ', then art director at ', house('moncler'), ', spent years photographing skaters in Venice Beach and Manhattan Beach, published them as Palm Angels in 2014 with a foreword by Pharrell Williams, and turned the book\'s look into a label.');
  add('ed-hardy', house('edHardy'), '\'s tigers, koi and skulls are real tattoo flash. ', designer('donEdHardy'), ' studied tattooing in Japan in 1973, and in the 2000s ', designer('christianAudigier'), ' licensed his designs and put them on trucker hats and T-shirts.');
  add('bally-wife', 'On a business trip to Paris around 1850, ', designer('carlFranzBally'), ', whose family made elastic ribbon, went looking for shoes for his wife. They sparked his idea of making shoes himself, and ', house('bally'), ' was founded in 1851.');
  add('merrell-cowboy', designer('randyMerrell'), ' was a custom cowboy-boot maker in Utah whose hand-built hiking boots cost over $500 and took six months to arrive. In 1981 ', house('merrell'), ' was set up to make them for everyone.');
  add('maillot-jaune', 'In 1951 ', house('leCoqSportif'), ' began making the Tour de France\'s yellow jersey. Its rooster, the unofficial symbol of France, appeared on the maillot jaune for decades, and the brand came back to make it again in 2012.');
  add('billabong', designer('gordonMerchant'), ' and ', designer('renaMerchant'), ' started ', house('billabong'), ' in 1973 making boardshorts at home on the ', 'Gold Coast', ' and selling them to local surf shops on consignment, for A$4.50 a pair. Billabong is the Australian word for a pool left behind by a river.');
  add('caroline-kennedy', 'Jacqueline Kennedy Onassis asked her friend ', designer('carolinaHerrera'), ' to make the wedding dress for her daughter Caroline in 1986: silk organza, embroidered with shamrocks for the family\'s Irish roots. ', house('carolinaHerrera'), ' launched a bridal line the following year.');
  add('wacko-maria', designer('atsuhikoMori'), ' and ', designer('keijiIshizuka'), ' played professional football in the J-League before they ran Rock Steady, a music bar in ', 'Tokyo', '. In 2005 they turned their love of records into ', house('wackoMaria'), ', whose clothes carry the motto "Guilty Parties".');
  add('lightning-mcqueen-crocs', 'For years ', house('crocs'), ' made its Lightning McQueen clogs, from Pixar\'s Cars, only for children. After grown-up fans petitioned, adult sizes went on sale in 2019 and sold out within hours. A 2021 restock disappeared almost instantly, and scalpers relisted pairs for hundreds of dollars.');
  add('canada-goose-coyote', 'The fur ruff on ', house('canadaGoose'), '\'s hoods was wild coyote, trapped in Western Canada and the US. In 2021, after years of protests, the brand said it would stop buying fur, and it stopped making coats with it by the end of 2022.');
  add('hector', designer('thomBrowne'), '\'s dachshund, Hector, is all over ', house('thomBrowne'), ': stitched across suits, hats and capes, and since Fall/Winter 2016 turned into the Hector bag, a life-size dachshund in pebbled leather with an engraved dog tag.');
  add('helmut-lang-shredded', 'After leaving fashion to make art on Long Island, ', designer('helmutLangDesigner'), ' nearly lost his archive in a 2010 fire. He shredded about 6,000 surviving ', house('helmutLang'), ' pieces, from leather and fur to feathers and plastic, and pressed them into tall sculptures shown in 2011.');
  add('original-birkin', 'The very first ', house('hermes'), ' Birkin, made for Jane Birkin herself, sold at Sotheby\'s in Paris in July 2025 for €8.6 million (about $10 million) to a Japanese collector. It is the most expensive handbag ever sold at auction, almost 20 times the old record.');
  add('trash-pouch', 'In 2022 ', designer('demna'), '\'s ', house('balenciaga'), ' sold the Trash Pouch, a $1,790 calfskin bag shaped like a bin bag with a drawstring top. "I couldn\'t miss an opportunity to make the most expensive trash bag in the world," he said, "because who doesn\'t love a fashion scandal?"');
  add('britney-balenciaga', 'For ', designer('demna'), '\'s last ', house('balenciaga'), ' collection, in June 2025, the house teamed up with Britney Spears on a 12-piece capsule of caps pierced with jewels and studs, and silk flags. To go with it, "Gimme More" and "Oops!… I Did It Again" were remixed into club tracks.');
  add('bfrnd', 'Every ', house('balenciaga'), ' runway soundtrack since 2017 has been composed by BFRND, the French musician Loïk Gomez. He met ', designer('demna'), ' in 2016, married him the following year, and also made the Britney Spears remixes for Demna\'s final collection.');
  add('coach-turnlock', designer('bonnieCashin'), ', ', house('coach'), '\'s first head designer, added its brass turnlock clasp in 1964. She is said to have copied it from the metal toggle that held down the roof of her convertible.');
  add('kors-name', designer('michaelKorsDesigner'), ' was born Karl Anderson Jr. When his mother married Bill Kors, she let five-year-old Karl choose a new first name, and he picked Michael. Years later he put that name on the label of ', house('michaelKors'), '.');
  add('saint-michael-vintage', house('saintMichael'), ', started in ', 'Tokyo', ' by ', house('readymade'), '\'s ', designer('yutaHosokawa'), ' and the artist ', designer('caliThornhillDeWitt'), ', sells brand-new T-shirts and denim made to look decades old, with cracked prints, stains and holes. Its makers say they aim to be "more vintage than vintage".');
  add('toga-name', designer('yasukoFuruta'), ' chose not to name ', house('toga'), ' after herself. She picked the Roman toga, which she saw as the origin of all clothing, and liked that a Latin word didn\'t tie the brand to any one country.');
  add('kiko-stussy', 'As a student at Central Saint Martins, ', designer('kikoKostadinovDesigner'), ' cut up and rebuilt ', house('stussy'), ' sweatshirts and hats and sold them to help pay for his studies. Official Stüssy capsules followed, then sneakers for ', house('asics'), ' from 2018, two years after he launched ', house('kikoKostadinov'), '.');
  add('apresse-editor', designer('kazumaShigematsu'), ' calls himself an editor rather than a fashion designer, and describes ', house('aPresse'), ', his Tokyo label of reworked vintage classics, as an editorial department. It was founded in 2021, and Hypebeast named it the best new brand of 2025.');
  add('supreme-oreo', 'In 2020 ', house('supreme'), ' sold red Oreo cookies stamped with its logo, three to a pack. Within days, bids for a single pack on eBay passed $10,000.');
  add('palace-descriptions', 'Every ', house('palace'), ' product description, deadpan, rambling and often barely about the product, was written by ', designer('levTanju'), '. In 2022 Phaidon collected more than 3,000 of them in a book.');
  add('phoebe-philo-drop', 'Six years after leaving ', house('celine'), ', ', designer('phoebePhilo'), ' opened her own label, ', house('phoebePhiloLabel'), ', on 30 October 2023, selling only through its website. A silver charm necklace spelling "mum" sold out within the first hour.');
  add('jesus-shoes', 'In 2019 ', house('mschf'), ' customised white ', house('nike'), ' Air Max 97s with 60cc of holy water from the River Jordan sealed in the soles, so wearers could walk on water. The Jesus Shoes cost $1,425 and sold out in about a minute; MSCHF said the joke was on collab culture.');
  add('le-chiquito', house('jacquemus'), '\'s Le Chiquito handbag kept shrinking. The Le Petit Chiquito of 2019 measured about 8.5 by 5 cm, and another of ', designer('simonPorteJacquemus'), '\'s bags, Le Nani, held a single lipstick. Fans and memes asked what else could possibly fit inside.');
  add('millionaire-speedy', 'At his first ', house('louisVuitton'), ' menswear show in 2023, ', designer('pharrellWilliams'), ' unveiled the Millionaire Speedy: a crocodile-leather version of the classic bag with a diamond-set padlock, priced at $1 million.');
  add('nike-mag', 'In 2011 ', house('nike'), ' finally made the Nike Mag, Marty McFly\'s glowing sneakers from Back to the Future Part II, though without their power laces. It sold all 1,500 pairs through eBay auctions, raising about $4.7 million for the Michael J. Fox Foundation.');
  add('mine-shaft-levis', 'A pair of 1880s ', house('levis'), ' found in an abandoned mine shaft in the American West sold at auction in 2022 for $87,400 with fees. Their pocket bag carried a slogan Levi\'s later disowned, "The only kind made by white labor", from the era of the Chinese Exclusion Act.');
  add('last-dance-13s', 'The ', house('jordanBrand'), ' Air Jordan 13s ', designer('michaelJordan'), ' wore and signed in Game 2 of the 1998 NBA Finals, his "Last Dance" season, sold at Sotheby\'s in 2023 for $2.2 million, the most ever paid for a pair of sneakers at auction.');
  add('roblox-gucci', 'In 2021 a virtual ', house('gucci'), ' Dionysus bag, first sold for about $6 in the game Roblox, was resold inside the game for 350,000 Robux, roughly $4,115. That was more than the real bag cost in shops, and it could never leave the game.');
  add('moose-knuckles', house('mooseKnuckles'), ' says its name joins two of Canada\'s greatest things, a moose and a hockey fight, and its logo is a moose hoofprint shaped like brass knuckles. The brand happily admits the name\'s cruder slang meaning makes it memorable too.');
  add('parajumpers', 'Designer ', designer('massimoRossetti'), ' got the idea for ', house('parajumpers'), ' from a chance meeting in an Anchorage bar with a member of Alaska\'s 210th Rescue Squadron. Its jackets borrow rescue-gear details, and the unit\'s motto, "That others may live".');
  add('veilance', house('arcteryxVeilance'), ', ', house('arcteryx'), '\'s tailored city line launched in 2009, takes its name from veiling, covering and surveillance, according to designer ', designer('errolsonHugh'), ': technical clothes that hide how technical they are.');
  add('graphpaper', designer('takayukiMinami'), ' opened ', house('graphpaper'), ' in ', 'Tokyo', ' in 2015 as a shop run like an art gallery. The clothes its staff wore as uniforms became the first pieces of the Graphpaper label.');
  add('hysteric-glamour-sonic', designer('nobuhikoKitamura'), ' picked the words "Hysteric" and "Glamour" because they reminded him of Patti Smith and Debbie Harry. ', house('hystericGlamour'), '\'s first official collaboration was T-shirts with Sonic Youth, and Kurt Cobain is said to have worn one in family photos with Courtney Love.');
  add('s-double', 'After stepping away from fashion, ', designer('shawnStussy'), ' shaped surfboards and made clothes under ', house('sDouble'), '. In July 2024, after almost a decade of silence, he announced its return with a single billboard outside Globe\'s headquarters in Melbourne.');
  add('panda-dunk', 'The black-and-white ', house('nike'), ' Dunk Low "Panda" came out in March 2021 as a sell-out hype shoe. Nike kept restocking it, often almost monthly, until it became one of the most common sneakers on the street.');
  add('zegna-fleece', 'Since 1963 ', house('zegna'), ' has given trophies to Australia\'s finest wool growers. In 2023 its Vellus Aureum award went to a fleece of 9.4 microns, a world record: several times finer than a human hair.');
  add('jamiesons', house('jamiesonsOfShetland'), ' runs the only commercial spinning mill in the Shetland Islands. Its wool is sorted by hand to pick out any stray Merino or Texel fleece, so only pure Shetland goes into more than 400 colours of yarn.');
  add('shein', house('shein'), ' started out as SheInside before shortening its name in 2015. In 2021 it was adding somewhere between 2,000 and 10,000 new styles to its app every day.');
  add('patagonia-vest', 'In 2019 bankers learned that ', house('patagonia'), ' would no longer take new orders for fleece vests embroidered with finance firms\' logos, the "Midtown uniform". Patagonia said it now favoured companies that put the planet first.');
  add('kfc-crocs', 'In 2020 ', house('crocs'), ' sold KFC clogs printed with fried chicken, on a red-and-white striped sole like a chicken bucket. Each pair came with two drumstick charms that smelled of fried chicken, and they sold out in half an hour.');
  add('prada-paperclip', 'In 2017 ', house('prada'), ' sold a sterling silver money clip shaped exactly like a paperclip, with "Prada" etched on it, for $185.');
  add('grass-stains', 'In 2020 ', house('gucci'), ' sold jeans and overalls with grass stains printed on the knees, a look it said blurred the line between vintage and new. The overalls cost around $1,400.');
  add('jobs-new-balance', 'Steve Jobs wore the same outfit almost every day: a black mock turtleneck, jeans and grey ', house('newBalance'), ' sneakers, first the 991 and later the 992, to save himself a decision each morning.');
  add('samba-ice', house('adidas'), ' says the Samba, launched around 1950, was made for football on frozen, icy pitches, and named after Brazil, where that year\'s World Cup was played.');
  add('ugg-generic', 'In Australia "ugg" is an ordinary word for any sheepskin boot. Elsewhere UGG is a trademark of ', house('ugg'), '\'s American owner, which won a US court case against a small Australian maker who used the word.');
  add('barbie-birkenstocks', 'At the end of Barbie (2023), Margot Robbie swaps her pink heels for a pair of ', house('birkenstock'), ' Arizonas, the shoe that stands for the real world. Searches for the sandals jumped more than 100% after the film came out.');
  add('north-face-wikipedia', 'In 2019 ', house('theNorthFace'), '\'s ad agency swapped Wikipedia photos of famous outdoor places for shots of climbers in its gear, to top Google Images. Wikipedia\'s editors took them down, and the brand apologised.');
  add('lumps-and-bumps', 'For spring 1997, ', designer('reiKawakubo'), ' padded stretchy ', house('commeDesGarcons'), ' gingham dresses with down pillows on the hips, back and shoulders. Critics called the collection "Quasimodo", but "Body Meets Dress, Dress Meets Body" now sits in museum collections.');
  add('chanel-boomerang', 'In 2017 ', house('chanel'), ' sold a wood-and-resin boomerang with its interlocking-C logo for $1,325. Many Australians criticised it for borrowing an Aboriginal hunting tool, and Chanel said it regretted any offence.');
  add('jacquemus-cars', 'In April 2023 ', house('jacquemus'), ' posted a video of giant Bambino handbags on wheels driving through the streets of ', 'Paris', '. Half the internet thought they were real, but they were CGI, made by artist Ian Padgham.');
  add('doja-cat', 'At ', designer('danielRoseberry'), '\'s ', house('schiaparelli'), ' couture show in January 2023, Doja Cat sat front row painted red and covered in more than 30,000 ', house('swarovski'), ' crystals. Pat McGrath\'s team took almost five hours to stick them on.');
  add('supreme-metrocard', 'In February 2017 New York\'s subway sold MetroCards with the ', house('supreme'), ' logo from a few station machines. Fans queued for hours and bought them in piles, police broke up some lines, and $5.50 cards resold for $100 or more.');
  add('telfar-security', house('telfar'), '\'s Shopping Bag, nicknamed the "Bushwick Birkin", kept selling out in seconds to resellers, so in 2020 the brand ran a Bag Security Program: for 24 hours anyone could preorder as many as they liked, guaranteed.');
  add('bottega-offline', 'In January 2021 ', house('bottegaVeneta'), ' deleted its Instagram, with 2.5 million followers, and its Twitter, and went quiet on Facebook. Creative director ', designer('danielLee'), ' never had an Instagram account himself, and fans kept tagging the brand anyway.');
  add('lacoste-species', 'In 2018 ', house('lacoste'), ' swapped its crocodile for ten endangered animals on limited-edition polos. It made only as many shirts of each animal as there were left in the wild, 1,775 in all, and they sold out.');
  add('moschino-mcdonalds', 'For his first ', house('moschino'), ' show in 2014, ', designer('jeremyScott'), ' turned the McDonald\'s logo into an M for Moschino, with red-and-yellow dresses and an iPhone case shaped like a carton of fries.');
  add('miu-miu-skirt', house('miuMiu'), '\'s spring 2022 set of a cropped cardigan and a tiny pleated miniskirt with a frayed hem was everywhere that year, from Nicole Kidman\'s Vanity Fair cover to an Instagram account just for its sightings.');
  add('new-balance-grey', 'Grey became ', house('newBalance'), '\'s colour for a practical reason: in the 1980s it was a sensible shade for city runners that hid the grime of the streets. Since 2018 the brand has celebrated it every year with Grey Day.');
  add('margiela-gat', 'The white sneakers of ', house('maisonMargiela'), '\'s Replica line began as real secondhand German army trainers: around 1999 the house bought old Bundeswehr pairs, cleaned them and stamped them with its numbers. Sources still argue over whether ', house('adidas'), ' or ', house('puma'), ' made the original army shoe.');
  add('apc-kanye-tee', 'When ', designer('kanyeWest'), '\'s first capsule with ', house('apc'), ' went on sale in July 2013, it sold out within hours and crashed the website. Its plain white T-shirt cost $120 and was soon reselling for around $300.');
  add('assc-kanye', 'A few weeks after ', house('antiSocialSocialClub'), ' launched, ', designer('kanyeWest'), ' was photographed in one of its hoodies. The brand\'s website reportedly got close to two million visitors that week.');
  add('bbc-astronaut', 'The astronaut logo of ', house('billionaireBoysClub'), ' came from a rough sketch by ', designer('nigo'), ', and the space theme from ', designer('pharrellWilliams'), '\'s love of the TV series In Search of…. Its skate line ', house('icecream'), ' followed in 2004, with shoes made by ', house('reebok'), '.');
  add('js-wings', designer('jeremyScott'), '\'s ', house('adidas'), ' JS Wings, first sold in 2008, came with a pair of wings threaded through the laces. The partnership had begun in 2003 with 100 pairs of a Forum printed with banknotes.');
  add('denim-tears-wreath', 'The cotton wreath on ', house('denimTears'), ' pieces, including its ', house('levis'), ' 501s, is a reminder of cotton\'s place in the history of American slavery. ', designer('tremaineEmory'), ' launched the brand in 2019, 400 years after the first enslaved Africans arrived in Virginia.');
  add('corteiz-bolo', 'In January 2022 ', house('corteiz'), ' invited fans to a west London car park to swap jackets from ', house('theNorthFace'), ', ', house('moncler'), ' or ', house('supreme'), ' for its new Bolo puffer. ', designer('clintOgbenna'), ' said the jackets people gave up went to a charity for the homeless.');
  add('dsquared2-madonna', 'Twins ', designer('deanCaten'), ' and ', designer('danCaten'), ' of ', house('dsquared2'), ' made about 150 outfits for Madonna\'s Drowned World Tour in 2001, many of them cowboy looks. The job helped the menswear label start womenswear in 2003.');
  add('plein-coaster', 'For its Autumn/Winter 2015 show in Milan, ', house('philippPlein'), ' built a working roller coaster indoors, and the models rode it during the show.');
  add('dc-great-wall', 'In July 2005 ', house('dcShoes'), ' skater Danny Way became the first person to jump the Great Wall of China on a skateboard, off a giant ramp and with a broken foot. He was the brand\'s first pro; his brother ', designer('damonWay'), ' had started it with ', designer('kenBlock'), ' in 1994.');
  add('fuct-supreme-court', house('fuct'), ' took its trademark fight all the way to the highest court in the US. In Iancu v. Brunetti (2019), the justices ruled 6–3 for ', designer('erikBrunetti'), ' that the ban on "immoral or scandalous" trademarks broke the First Amendment.');
  add('xgirl-street-show', designer('kimGordon'), ' and ', designer('daisyVonFurth'), ' held ', house('xGirl'), '\'s first show in April 1994 on a downtown Manhattan sidewalk, timed for when the fashion crowd left ', house('marcJacobs'), '\'s show nearby. Sofia Coppola and Spike Jonze produced it, and a pre-fame Chloë Sevigny walked.');
  add('hundreds-adam-bomb', designer('bobbyHundreds'), ' drew Adam Bomb, the nervous cartoon bomb of ', house('theHundreds'), ', about three years after the brand began. Fans named it in a contest, where two people suggested Adam Bomb and ideas like "Kablooey Louie" lost.');
  add('palladium-tyres', 'Before ', house('palladium'), ' made boots, the company made tyres for aircraft. When that demand fell after World War II it turned its canvas-and-rubber know-how to footwear, and its 1947 Pampa was designed for the French Foreign Legion.');
  add('asos-name', house('asos'), ' stands for As Seen On Screen. ', designer('nickRobertson'), ' reportedly got the idea when NBC took thousands of calls asking where to buy a lamp seen on Friends, and the first site sold things "in the style of" stars.');
  add('polo-lo-lifes', 'The Lo Lifes, a crew formed in Brooklyn in 1988, were devoted to ', house('poloRalphLauren'), ' and to stealing as much of it as they could. Their head-to-toe Polo look helped make the brand part of hip-hop style.');
  add('kswiss-ski-boot', 'Swiss brothers and keen skiers ', designer('artBrunner'), ' and ', designer('ernieBrunner'), ' modelled the first ', house('kSwiss'), ' Classic of 1966 on leather ski boots, calling it the first all-leather tennis shoe. One account says its five stripes echo a ski boot\'s side bindings.');
  add('trapstar-trap-phone', house('trapstar'), '\'s founders first printed pictures onto T-shirts at a Snappy Snaps photo shop in west London and took orders by text on a "trap phone". In 2011 Jay-Z\'s Roc Nation got in touch, and later backed the brand.');
  add('bodega-snapple', 'From the street, ', house('bodega'), ' in Boston looks like a scruffy corner shop. To reach the sneaker store you step up to a Snapple vending machine, and a hidden door slides open.');
  add('staple-pigeon-riot', 'Only 150 pairs were made of the Pigeon SB Dunk that ', designer('jeffStaple'), ' of ', house('staple'), ' designed with ', house('nike'), ' for New York in 2005. Fans camped for days outside his Reed Space shop, police were called, and the scramble became known as the "Pigeon Riot".');
  add('liberty-warships', house('libertyLondon'), '\'s Tudor-style building on Great Marlborough Street, finished in 1924, was built from the timbers of two old Royal Navy warships, HMS Impregnable and HMS Hindustan. Its frontage is as long as the Hindustan was.');
  add('opening-ceremony-olympics', designer('humbertoLeon'), ' and ', designer('carolLim'), ' named ', house('openingCeremony'), ' after the Olympics, following a trip to Hong Kong in 2001. Their New York shop, opened in 2002, featured a different guest country each year, like a host nation.');
  add('timex-torture-test', 'In 1950s TV ads, newsman John Cameron Swayze put ', house('timex'), ' watches through "torture tests", like strapping one to a cliff diver jumping 87 feet in Acapulco. Each ended with the line that it "takes a licking and keeps on ticking".');
  add('mitchell-ness-flannel', house('mitchellAndNess'), ' started making throwback jerseys in the 1980s after owner Peter Capolino, looking for fabric to repair two old baseball jerseys, found a stock of old wool flannel in a nearby warehouse. Hip-hop stars later made the replicas a 2000s craze.');
  add('gshock-window', designer('kikuoIbe'), ' began designing the ', house('gShock'), ' after he broke a watch his father had given him. He says he threw more than 200 prototypes out of a bathroom window before the idea of floating the module inside, inspired by a bouncing ball, worked.');
  add('poiret-1002nd-night', 'In 1911 ', designer('paulPoiret'), ' threw "The Thousand and Second Night", a party for about 300 guests who were all asked to come in Persian-style costume. ',
    'He played the sultan and used the night to show off new ', house('poiret'), ' designs, including harem trousers and the lampshade tunic.');
  add('vionnet-doll', designer('madeleineVionnet'), ', the couturier known for the bias cut, rarely worked on live models. She draped and cut her designs on a wooden doll about 80 cm tall. Only once a ',
    house('vionnet'), ' design worked in plain muslin did she choose its fabric.');
  add('charles-james-balenciaga', designer('cristobalBalenciaga'), ' is said to have called ', designer('charlesJames'), ' "the world\'s best and only dressmaker", the one who raised it from an applied art to a pure art form. ',
    'The sculpted ', house('charlesJames'), ' ball gowns of the 1950s were built almost like architecture.');
  add('hartnell-wedding', 'Clothes were still rationed in 1947, so Princess Elizabeth needed clothing coupons for her ', designer('normanHartnell'),
    ' wedding dress. The government gave her extra coupons, and ', house('normanHartnell'), ' decorated the dress with about 10,000 seed pearls.');
  add('treacy-beatrice', 'Princess Beatrice\'s ', house('philipTreacy'), ' hat at the 2011 royal wedding was mocked as looking like a toilet seat. A few weeks later she sold it on eBay for £81,100, split between UNICEF and Children in Crisis.');
  add('harris-tweed-act', 'Real ', house('harrisTweed'), ' is defined by an Act of Parliament: since 1993, it must be handwoven by islanders at their homes in the Outer Hebrides, from pure virgin wool dyed and spun there. ',
    'Its Orb label is the UK\'s oldest certification mark.');
  add('freitag-tarps', 'In 1993 brothers ', designer('markusFreitag'), ' and ', designer('danielFreitag'), ' were cyclists who needed a waterproof bag. Inspired by the lorries passing their flat in ', 'Zurich',
    ', they sewed one in their living room from an old truck tarpaulin, bicycle inner tubes and car seatbelts: the first ', house('freitag'), ' bag.');
  add('moon-boot-apollo', 'After watching the 1969 Moon landing, Italian bootmaker ', designer('giancarloZanatta'), ' was inspired by the astronauts\' boots. The padded, wraparound snow boot he designed became the ',
    house('moonBoot'), '.');
  add('rapha-name', designer('simonMottram'), ' named ', house('rapha'), ' after Rapha, a 1960s cycling team that fed riders into the St Raphaël squad of Jacques Anquetil and Tom Simpson. ',
    'He read about it, liked the ring of the name, and registered it as a trademark.');
  add('66-north-latitude', house('sixtySixNorth'), ' began in 1926 in ', 'Suðureyri', ', a fishing village in Iceland\'s Westfjords, making protective clothing for fishermen braving the North Atlantic. ',
    'It is named after the latitude of the Arctic Circle, which touches the village\'s fjord.');
  add('hamnett-thatcher', 'At a Downing Street reception for London Fashion Week in 1984, ', designer('katharineHamnett'), ' met Margaret Thatcher wearing a T-shirt she had lettered herself: "58% DON\'T WANT PERSHING", against US nuclear missiles in Britain. ',
    'Big-slogan T-shirts became the signature of ', house('katharineHamnett'), '.');
  add('fubu-gap', 'In a 1997 ', house('gap'), ' jeans commercial, LL Cool J wore a ', house('fubu'), ' hat and slipped the line "For Us By Us on the low" into his rap. ',
    'Gap reportedly didn\'t notice for weeks, and ', designer('daymondJohn'), ' said FUBU couldn\'t make enough clothes to keep up.');
  add('harrington-jacket', 'The ', house('baracuta'), ' G9 became known as the Harrington because Ryan O\'Neal\'s character in the 1960s TV series Peyton Place, Rodney Harrington, wore one so often. ',
    'London shopkeeper John Simons put the name on the jacket in his window.');
  add('smedley-lea-mills', house('johnSmedley'), ' knitwear is still made at Lea Mills in Derbyshire, a mill founded in 1784. The company says it is the world\'s oldest manufacturing factory still in operation.');
  add('li-ning-cauldron', 'Gymnast ', designer('liNingFounder'), ' won six medals at the 1984 Los Angeles Olympics, three of them gold, and founded ', house('liNing'), ' after he retired. ',
    'At the 2008 Beijing opening ceremony he was lifted on wires and "ran" around the rim of the stadium to light the Olympic cauldron.');
  add('tilley-elephant', 'A favourite ', house('tilley'), ' story is about an elephant trainer at an Ontario zoo whose Tilley hat was snatched and eaten by an elephant three times. ',
    'Each time he got it back, washed it and wore it again.');
  add('pf-flyers-name', 'The PF in ', house('pfFlyers'), ' stands for Posture Foundation, an arch-support insole patented in 1933 and made by B.F. Goodrich, the tyre company. From 1937 its canvas shoes were simply known as PFs.');
  add('guo-pei-rihanna', 'Rihanna\'s yellow fur-trimmed cape at the 2015 Met Gala was a ', house('guoPei'), ' couture piece weighing about 25 kg, said to have taken two years to make. ',
    'It made ', designer('guoPei'), ' famous in the West almost overnight, and the internet compared it to an omelette.');
  add('hanae-mori-couture', 'In 1977 ', designer('hanaeMori'), ' became the first Asian member of the Chambre Syndicale de la Haute Couture in Paris. Butterflies were the signature of ',
    house('hanaeMori'), ', and the Western press called her "Madame Butterfly".');
  add('bon-marche-zola', 'Émile Zola spent weeks at ', house('leBonMarche'), ' in Paris researching his 1883 novel Au Bonheur des Dames, about the rise of the department store. ',
    'Aristide Boucicaut had turned the shop into one of the world\'s first department stores from 1852.');
  add('harrods-escalator', 'On 16 November 1898 ', house('harrods'), ' opened England\'s first "moving staircase". Staff are said to have waited at the top with brandy and smelling salts for customers shaken by the ride.');
  add('selfridges-bleriot', 'Days after Louis Blériot flew across the English Channel in July 1909, his monoplane went on display at the newly opened ', house('selfridges'),
    ' in London. ', designer('harryGordonSelfridge'), '\'s stunt drew more than 150,000 visitors in four days.');
  add('eastpak-army', house('eastpak'), ' began in 1952 as Eastern Canvas Products, making bags and packs for the US Army. In the 1970s ', designer('markGoldman'),
    ' found it a new market: students on US college campuses.');
  add('veja-no-ads', house('veja'), ' spends nothing on advertising. ', designer('sebastienKopp'), ' and ', designer('francoisGhislainMorillion'),
    ' put that money into materials instead, such as wild rubber bought from Amazon rubber-tapper co-operatives and organic cotton from Brazilian farmers.');
  add('agent-provocateur-parents', house('agentProvocateur'), ' was founded in 1994 by ', designer('josephCorre'), ', the son of ', designer('vivienneWestwood'), ' and Malcolm McLaren, with ', designer('serenaRees'),
    '. Its first shop opened on Broadwick Street in Soho, London.');
  add('hyein-seo-fear', 'In February 2014 ', designer('hyeinSeo'), ' showed her "Fear" collection at a VFiles show in New York. A few weeks later Rihanna wore its fur stole, with FEAR spelled across it, at Paris Fashion Week, and ',
    house('hyeinSeo'), ' launched as a label that year.');
  add('misbhv-parties', designer('nataliaMaczek'), ' was studying law when she began making parody designer T-shirts for friends to wear to the Warsaw parties thrown by DJ ', designer('thomasWirski'),
    '. The side project became ', house('misbhv'), ', and Wirski joined her as co-designer.');
  add('odeur-53', house('cdgParfums'), '\'s Odeur 53 of 1998 was sold as an "anti-perfume", with no flowers or plants in it. Its 53 notes included oxygen, a flash of metal, washing drying in the wind, nail polish and burnt rubber.');
  add('y3-real-madrid', 'In 2014 ', designer('yohjiYamamoto'), ' designed Real Madrid\'s black third kit for ', house('adidas'), ', with two pale dragons across the front. A ', house('y3'),
    ' edition, signed by Yamamoto and with a 3 on the back, was limited to 1,400 shirts.');
  add('number-nine-revolution', house('numberNine'), ' takes its name from "Revolution 9", the sound collage on The Beatles\' White Album. ', designer('takahiroMiyashita'), ', who never went to fashion school, started the label in ', 'Tokyo', ' in 1996.');
  add('jjjjound-blog', house('jjjjound'), ' began in 2006 as ', designer('justinSaunders'), '\'s personal blog. Around 2008 he deleted every word from it, leaving an endless scroll of images, and its first products, enamel pins, helped pay for the site\'s hosting.');
  add('toronto-vs-everybody', house('peaceCollective'), '\'s "Toronto vs Everybody" T-shirt, first sold in 2014, was inspired by the Raptors\' "We The North" slogan. It soon drew a cease-and-desist letter from the Detroit businessman behind "Detroit vs Everybody".');
  add('margiela-hm-archive', 'Every piece in ', house('maisonMargiela'), '\'s 2012 collection for ', house('hm'), ' was a re-edition of an archive design, labelled with the season it first appeared. It included a biker jacket made entirely of leather belts and a coat that looked like a duvet.');
  add('girlie-show', 'For Madonna\'s Girlie Show tour of 1993, ', house('dolceGabbana'), ' made more than 1,500 costumes, from dominatrix boots and a sequinned bra to cut-off denim shorts. She asked the designers to watch Cabaret and My Fair Lady first.');
  add('mcqueen-blow', 'Stylist Isabella Blow bought ', designer('alexanderMcQueen'), '\'s entire 1992 graduate collection, Jack the Ripper Stalks His Victims, for £5,000, paying £100 a week. ',
    'He brought it to her one piece at a time in bin bags, and she became the great champion of ', house('alexanderMcQueen'), ' in its early years.');
  add('westwood-obe', designer('vivienneWestwood'), ', founder of ', house('vivienneWestwood'), ', collected her OBE at Buckingham Palace in 1992 in a grey skirt suit. Twirling for the photographers outside, she showed she had no knickers on.');
  add('vetements-depot', 'For its breakthrough Fall 2015 show, ', house('vetements'), ' took its audience to Le Dépôt, a gay sex club in central ', 'Paris', '. ', designer('demna'), ' said it was one of the few clubs in the city that still felt authentic.');
  add('tachiagari', 'Twice a year, in January and July, ', house('doverStreetMarket'), ' closes for a few days for Tachiagari, Japanese for "beginning". When it reopens, the store has been redecorated and restocked, with new designer spaces built for the season.');
  add('porter-tanker', 'The ', house('porterYoshida'), ' Tanker bag of 1983 borrowed its three-layer nylon from the US Air Force MA-1 flight jacket, down to the bright "rescue orange" lining.');
  add('fostex-riot', 'The bombers in ', designer('rafSimons'), '\'s Fall/Winter 2001 "Riot! Riot! Riot!" collection, now among the most collected ', house('rafSimonsLabel'), ' pieces, were built on MA-1 jackets made by ',
    house('fmcd'), '. In 2021 Fostex reissued the jacket with the same worn-in vintage wash.');
  add('ruperts-land', 'In 1670 King Charles II gave ', house('hudsonsBay'), ' sole trading rights over every river draining into Hudson Bay: Rupert\'s Land, about a third of modern Canada. The company sold the territory to Canada in 1869 for £300,000.');
  add('sears-watches', 'In 1886 ', designer('richardSears'), ', a railway station agent in Minnesota, was left with a shipment of gold watches a local jeweller had refused. He sold them to other station agents, made about $5,000 in six months, and went on to found ',
    house('sears'), ' with watchmaker ', designer('alvahRoebuck'), '.');
  add('kith-treats', 'In 2015 ', designer('ronnieFieg'), ' opened Kith Treats inside a ', house('kith'), ' store, New York\'s first dedicated cereal bar. He said kids who couldn\'t afford new clothes every month could still leave with a taste.');
  add('super-puff', house('aritzia'), ' launched its Super Puff jacket in 2017, then built a whole brand around it. Its longest versions are rated to -30°C, and fans call the first cold weeks of autumn "Super Puff season".');
  add('martine-rose-gloria', 'For his Super Bowl halftime show in February 2025, Kendrick Lamar wore a custom ', house('martineRose'), ' jacket spelling out "GLORIA", a song on his album GNX. ',
    designer('martineRose'), ' had already dressed him for his Big Steppers tour and the "Not Like Us" video.');
  add('rimowa-cases', 'Besides suitcases, ', house('rimowa'), ' has made aluminium cases for a trumpet, a mahjong set, a chess set, and a poker set with 350 chips. ',
    'Its 12-bottle wine case is said to have been prompted by LeBron James, who spotted an old Rimowa case made to carry wine bottles and glasses.');
  add('lv-cafe', house('louisVuitton'), ' opened its first café and restaurant in 2020, on the top floor of its new Osaka store. Le Café V served dishes by chef Yosuke Suga, and a hidden door beside its bar led to his restaurant, Sugalabo V.');
  add('lululemon-ls', designer('chipWilson'), ' has said he put three Ls in ', house('lululemon'), ' because a Japanese marketing firm would never choose a name with an L, so it would sound authentically North American in Japan. ',
    'In 2005 he was quoted as saying it was "funny to watch them try and say it".');
  add('essentials-pacsun', house('essentials'), ' began as F.O.G., a cheaper line that ', designer('jerryLorenzo'), ' sold through the American mall chain PacSun. In 2018 he renamed it Essentials to set it apart from ',
    house('fearOfGod'), ', though many fans still call it "PacSun Essentials".');
  add('duck-boot-backorder', 'In the winter of 2014 the ', house('llBean'), ' Bean Boot suddenly became fashionable, and the waiting list reached about 100,000 pairs. ',
    'The company hired around 100 extra workers and added a night shift, and the boots went on backorder again in the winters that followed.');
  add('visvim-mud', house('visvim'), ' sends some of its clothes to Amami Ōshima, an island in southern Japan, to be dyed in mud. Craftsmen stand knee-deep in iron-rich mud fields, where the iron reacts with local plant dyes and turns the cloth brown-black.');
  add('basquiat-cdg', 'Jean-Michel Basquiat, then 26, walked the runway for ', house('cdgHommePlus'), '\'s Spring/Summer 1987 show in Paris, in a suit with a white shirt and bow tie. ',
    designer('reiKawakubo'), ' is said to have invited him herself.');
  add('hugo-boss-war', designer('hugoBossFounder'), ' joined the Nazi Party in 1931, and party uniform orders saved his ', 'Metzingen', ' factory from bankruptcy. During the war it used about 140 forced labourers, mostly women; in 2011 ',
    house('hugoBoss'), ' published a history it had funded and expressed its "profound regret".');
  add('chanel-war', 'During the German occupation of Paris, ', designer('cocoChanel'), ' lived at the Ritz with a German intelligence officer, Hans Günther von Dincklage, and tried to use Nazi anti-Jewish laws to take ',
    house('chanel'), '\'s perfume business from the Wertheimer family. She failed: the Wertheimers had already handed it to a non-Jewish friend, the aircraft maker Félix Amiot.');
  add('sears-bankruptcy', 'At its peak ', house('sears'), ' was the world\'s largest retailer, and with Kmart it ran nearly 3,500 stores. It filed for bankruptcy in October 2018 with 687 stores left, and by the end of 2025 only a handful of Sears stores were still open in the US.');
  add('barneys-ring', designer('barneyPressman'), ' opened ', house('barneysNewYork'), ' in 1923 with $500 raised by pawning his wife\'s engagement ring. Nearly a century later, after a 2019 bankruptcy, its last stores closed in February 2020.');
  add('viberg-nepenthes', 'For decades ', house('viberg'), ' made heavy boots for loggers in western Canada. In 2003 the Japanese retailer ', house('nepenthes'),
    ' asked it for a custom pair, which set it on a new course: today most Viberg customers aren\'t loggers.');
  add('ovo-october', house('ovo'), ' stands for October\'s Very Own, after ', designer('drake'), '\'s October birthday and a track on his 2006 mixtape Room for Improvement. Its online shop opened on his 26th birthday, in 2012.');
  add('club-monaco-toronto', 'Despite its name, ', house('clubMonaco'), ' began on ', 'Toronto', '\'s Queen Street West in 1985. Its crest-logo sweatshirt became a Canadian staple of the late 1980s, and ',
    house('ralphLauren'), ' bought the company in 1999.');
  add('baby-milo', house('babyMilo'), ', the cartoon ape of ', house('bape'), ', is based on Milo, the baby chimpanzee in the Planet of the Apes films. ', designer('mankey'), ' drew him under ', designer('nigo'), '\'s direction in 1999.');
  add('paul-frank-name', designer('paulFrankSunich'), ' was pushed out of ', house('paulFrank'), ' in 2005 and lost a fight over its monkey, Julius. ',
    'In 2007 a court ruled that he couldn\'t use his own full name on another brand, so he designed as Paul Sunich instead.');
  add('off-white-quotes', designer('virgilAbloh'), ' put words in quotation marks on the very things they named: "SHOELACES" on shoelaces, "SCULPTURE" on a bag for IKEA. He described ', house('offWhite'),
    ' as the grey area between black and white.');
  add('undercover-small-parts', 'Around 1998 ', designer('junTakahashi'), ' made Small Parts for ', house('undercover'), ': clothes built from detachable pieces joined by zips. Wearers could unzip them and swap parts between garments from the same line to make their own combinations.');
  add('undercover-evangelion', 'In March 2021, days after the final Evangelion film opened in Japan, ', house('undercover'), ' showed its Fall/Winter 2021 collection in ', 'Tokyo',
    ' with puffer jackets panelled like the series\' giant robots. When the pieces went on sale that October, they sold out almost instantly online.');
  add('lv-squared', 'For LV² in 2020, ', designer('nigo'), ' teamed up with ', designer('virgilAbloh'), ' at ', house('louisVuitton'), '. The ', house('humanMade'),
    ' logo appears nowhere in it: the pieces say "LV Made" instead, beside Nigo\'s mallard ducks.');
  add('hacker-project', 'In April 2021 ', house('gucci'), '\'s Aria show borrowed ', house('balenciaga'), '\'s logo, and in June Balenciaga answered with a BB-print tote sprayed "THIS IS NOT A GUCCI BAG". ',
    'When their Hacker Project went on sale that November, some shop windows were dressed to look as if Gucci had vandalised Balenciaga.');
  add('guidi-object-dye', house('guidi'), ' dyes many of its boots only once they are fully made, a process called object dyeing. The whole shoe goes into the dye at once, so upper, heel and sole take on one colour, and the leather comes out softer.');
  add('uniqlo-fleece', house('uniqlo'), ' opened in Tokyo\'s Harajuku in November 1998 with a 1,900-yen fleece as its star product. It sold about 2 million fleeces that year, 8.5 million in 1999 and more than 35 million by 2001.');
  add('damn-daniel', 'In February 2016 Josh Holz posted clips of his Riverside high-school friend Daniel Lara, with Holz commenting each time on his outfit: "Damn, Daniel! Back at it again with the white Vans!" ',
    'The videos went viral, and on The Ellen DeGeneres Show ', house('vans'), ' gave Daniel a lifetime supply of its shoes.');
  add('houdini-lock', 'In 1886 ', designer('georgesVuitton'), ' and his father invented a tumbler lock for ', house('louisVuitton'), ' trunks with a single key for all of a customer\'s luggage. ',
    'Georges was so confident in it that he is said to have challenged Harry Houdini to escape from a locked trunk. Houdini never took him up on it.');
  add('supreme-lv', 'In 2000 ', house('supreme'), ' printed the ', house('louisVuitton'), ' monogram on skate decks and beanies, and soon got a cease-and-desist letter. ',
    'In 2017 ', designer('kimJones'), ' made an official collaboration with Supreme for Louis Vuitton, monogram skate decks included.');
  add('dapper-dan-gucci', 'In May 2017 a fur jacket with puffed monogram sleeves in ', designer('alessandroMichele'), '\'s ', house('gucci'), ' Cruise show looked almost identical to one Dapper Dan made in ', 'Harlem',
    ' in 1989, using bootleg Louis Vuitton logos. After the outcry, Gucci went into partnership with Dapper Dan and helped him open a new Harlem atelier.');
  add('just-do-it', house('nike'), '\'s "Just Do It" slogan, first used in 1988, was written by ad man Dan Wieden. He said it was inspired by the last words of Gary Gilmore before his execution in 1977, "Let\'s do it", which he changed slightly.');
  add('the-situation', 'In August 2011 ', house('abercrombieFitch'), ' announced that it had offered to pay Mike "The Situation" Sorrentino of Jersey Shore to stop wearing its clothes on the show, saying the link could be "distressing" to its customers.');
  add('lincoln-coat', 'On the night he was shot in 1865, Abraham Lincoln was wearing a ', house('brooksBrothers'), ' coat made for his second inauguration. ',
    'Its lining was embroidered with an eagle and the words "One Country, One Destiny".');
  add('baguette-mugging', 'In a 2000 episode of Sex and the City, a mugger orders Carrie to hand over her bag. She corrects him: "It\'s a Baguette." ',
    'The purple sequinned ', house('fendi'), ' bag turned up again in the 2021 revival, And Just Like That.');
  add('fendace', 'In September 2021, ', house('fendi'), ' and ', house('versace'), ' swapped designers for one show in ', 'Milan', ': ', designer('kimJones'), ' designed for Versace and ',
    designer('donatellaVersace'), ' for Fendi. The two houses insisted the result, nicknamed "Fendace", wasn\'t a collaboration.');
  add('lays-clutch', 'At its mud-filled Paris show in October 2022, ', house('balenciaga'), ' sent out a leather clutch shaped like a crinkly bag of Lay\'s potato chips. ', designer('demna'),
    ', the brand said, just "loves chips in general". It sold for about $1,500.');
  add('platos-atlantis', 'Shortly before ', house('alexanderMcQueen'), '\'s Plato\'s Atlantis show in October 2009, Lady Gaga tweeted that her new single, "Bad Romance", would premiere on its runway. ',
    'Fans rushed to the show\'s live stream, one of the first ever for a runway show, and crashed the site.');
  add('hm-lagerfeld', 'In November 2004, ', house('hm'), ' sold a one-off collection by ', designer('karlLagerfeld'), ', its first designer collaboration. ',
    'Many stores sold out within the first hour; H&M\'s marketing director said that in 60 years the company had "never seen anything like it".');
  add('missoni-target', 'When ', house('missoni'), '\'s affordable collection for the US chain Target launched on 13 September 2011, so many shoppers rushed online that Target\'s whole website crashed for most of the day, while shelves in stores emptied within minutes.');
  add('forrest-cortez', 'In Forrest Gump (1994), Jenny gives Forrest a pair of red, white and blue ', house('nike'), ' Cortez, which he calls "the best gift anyone could get". ',
    'He wears them to run across America, and Nike fans still call that colourway the "Forrest Gump".');
  add('metabirkins', 'In February 2023 a New York jury ruled that artist Mason Rothschild\'s "MetaBirkins", NFTs of furry ', house('hermes'),
    ' Birkin bags, infringed the house\'s trademark, awarding Hermès $133,000. It was the first trademark trial over NFTs.');
  add('four-bars', designer('thomBrowne'), ' first used three stripes on his clothes, after varsity sweaters. When ', house('adidas'), ' objected around 2007, he switched to four bars, but Adidas sued anyway. ',
    'In January 2023 a jury in ', 'New York', ' decided in favour of ', house('thomBrowne'), ' in under two hours.');
  add('burberry-burning', 'In 2018 ', house('burberry'), '\'s annual report revealed that it had destroyed unsold clothes, accessories and perfume worth £28.6 million in a year, to keep them away from discounters and counterfeiters. ',
    'After the public outcry, it promised to stop.');
  add('snoop-hilfiger', 'In March 1994 Snoop Doggy Dogg performed on Saturday Night Live in an oversized red, white and blue ', house('tommyHilfiger'), ' rugby shirt. ',
    'According to the brand\'s marketing director, the shirt sold out everywhere the next day.');
  add('pink-pp', 'For his Fall/Winter 2022 show, ', designer('pierpaoloPiccioli'), ' dressed almost every look in a single hot pink, Pink PP, that ', house('valentino'),
    ' had developed with Pantone. Even the set was pink, so the eye would only notice the cut.');
  add('chanel-supermarket', 'For its Fall/Winter 2014 show, ', house('chanel'), ' turned the Grand Palais in ', 'Paris', ' into a supermarket, the Chanel Shopping Center, filled with groceries in Chanel-branded packaging. ',
    'When the show ended, guests rushed the shelves to fill their bags.');
  add('fendi-interns', 'In 2009, already famous, ', designer('kanyeWest'), ' and ', designer('virgilAbloh'), ' became interns at ', house('fendi'), ' in ', 'Rome',
    ', reportedly for about $500 a month. Their jobs included making photocopies and fetching coffee.');
  add('lagerfeld-diet', designer('karlLagerfeld'), ' lost about 42 kilos in 13 months around 2001, because he wanted to wear the skinny suits ', designer('hediSlimane'), ' was making for ',
    house('dior'), ' Homme. He later published the diet as a book.');
  add('tabi-swiper', 'In September 2023 a New York woman said on TikTok that a Tinder date had stolen her ', house('maisonMargiela'),
    ' Tabi Mary Janes. The "Tabi Swiper" story was watched millions of times, interest in Tabis soared, and she got her shoes back after confronting him at Grand Central.');
  add('vicious-steppers', 'For his Spring 2014 show, Vicious, ', designer('rickOwens'), ' replaced runway models with American college step teams. ',
    'They stamped and clapped their way down the ', house('rickOwens'), ' runway in Paris, scowling in what steppers call "grit".');
  add('concord-11s', designer('tinkerHatfield'), ' gave ', house('nike'), '\'s Air Jordan XI patent leather because Michael Jordan wanted a basketball shoe he could wear with a tuxedo. ',
    'Jordan wore the samples in the 1995 playoffs before release, and the NBA fined him because they didn\'t match his teammates\' shoes.');
  add('fendi-great-wall', 'In October 2007 ', designer('karlLagerfeld'), ' staged a ', house('fendi'), ' show on the Great Wall of China, outside ', 'Beijing',
    ', the first fashion show held there. It had 88 models, because eight is a lucky number in China, and at the end Fendi logos were projected onto the wall.');
  add('satan-shoes', 'In March 2021 ', house('mschf'), ' and Lil Nas X sold 666 pairs of "Satan Shoes", customised ', house('nike'), ' Air Max 97s said to hold a drop of human blood in the sole. ',
    'Nike, which had nothing to do with them, sued; MSCHF settled by offering to buy back every pair.');
  add('balenciaga-simpsons', 'Instead of a runway, ', house('balenciaga'), '\'s Spring 2022 show in ', 'Paris', ' in October 2021 was a ten-minute Simpsons episode. ',
    'Homer buys Marge a Balenciaga gift, and all of Springfield ends up walking in a Paris fashion show.');
  add('loewe-totoro', 'In January 2021 ', designer('jonathanAnderson'), '\'s ', house('loewe'), ' brought out a collection for Studio Ghibli\'s My Neighbor Totoro. ',
    'Its bags and knits used the house\'s leather marquetry, intarsia and tapestry work to recreate the film\'s drawings.');
  add('birkin-tying', 'In 2024 two Californian shoppers sued ', house('hermes'), ', saying sales staff told them to buy other items first to earn the chance to buy a Birkin. ',
    'In 2025 a judge threw out the case: this way of selling the bag was exclusive, but not against antitrust law.');
  add('rihanna-cfda', 'Rihanna picked up her Fashion Icon award at the 2014 CFDA Awards in a sheer fishnet dress by Adam Selman, covered in about 230,000 ', house('swarovski'),
    ' crystals, with a matching headscarf and gloves.');
  add('arcteryx-fireworks', 'In September 2025 ', house('arcteryx'), ' and artist Cai Guo-Qiang set off a fireworks display, Rising Dragon, at about 5,500 metres in the Himalayas in Tibet. ',
    'There was an outcry over the harm to the fragile mountain landscape, and the brand apologised.');
  add('full-destroyed', 'In May 2022 ', house('balenciaga'), ' sold 100 pairs of its Paris sneaker "full destroyed": ripped, scuffed and dirty-looking, for $1,850, against $625 for a clean pair.');
  add('glass-skin', 'At ', designer('johnGalliano'), '\'s ', house('maisonMargiela'), ' Artisanal show under the Pont Alexandre III in ', 'Paris',
    ' in January 2024, make-up artist Pat McGrath gave the models shiny "glass skin" that made them look like porcelain dolls. The look went viral, and she later sold it as a mask.');
  add('voss', 'The finale of ', house('alexanderMcQueen'), '\'s 2001 show, VOSS, was a glass box in the middle of a mirrored room, made up as an asylum. ',
    'When its walls fell away, it revealed the writer Michelle Olley lying on a chaise, masked and breathing through a tube, with live moths fluttering around her.');
  add('meme-couture', 'For their Spring 2019 couture show, Fashion Statements, ', house('viktorAndRolf'), ' sent out huge tulle gowns with meme slogans like "I\'m not shy I just don\'t like you", "Sorry I\'m late, I didn\'t want to come" and simply "No". ',
    'The dresses became memes themselves.');
  add('pont-neuf', 'For his first ', house('louisVuitton'), ' show, in June 2023, ', designer('pharrellWilliams'), ' covered the Pont Neuf, the oldest bridge in ', 'Paris',
    ', in a gold Damier pattern. Afterwards he and Jay-Z performed for the guests on the bridge.');
  add('kusama-robot', 'In January 2023, to launch its second collaboration with Yayoi Kusama, ', house('louisVuitton'),
    ' put life-size animatronic copies of the artist in its shop windows in New York, Paris, London and Tokyo, seemingly painting polka dots on the glass.');
  add('chanel-iceberg', 'For its Fall/Winter 2010 show, ', house('chanel'), ' brought more than 240 tonnes of ice from northern Sweden to the Grand Palais in ', 'Paris',
    ', where 35 sculptors carved it into an iceberg 8.5 metres high. Afterwards, all the ice had to be shipped back to Sweden.');
  add('gucci-heads', 'At ', designer('alessandroMichele'), '\'s ', house('gucci'), ' Fall/Winter 2018 show in ', 'Milan', ', set up like an operating theatre, some models carried life-like replicas of their own heads. ',
    'Each was cast and 3D-printed by a Rome film-effects studio, which also made the baby dragons others held.');
  add('kaws-uniqlo', 'When ', house('uniqlo'), '\'s KAWS T-shirts went on sale in China on 3 June 2019, online stock was gone in seconds. ',
    'In stores, shoppers raced in as the shutters opened and fought over the 99-yuan shirts, some of which were soon reselling for four times as much.');
  add('kipchoge-prototype', 'When Eliud Kipchoge ran the first marathon under two hours, 1:59:40 in Vienna in October 2019, he wore prototype ', house('nike'),
    ' shoes with carbon plates. Within months, World Athletics capped how thick soles could be and banned shoes that weren\'t on sale.');
  add('burton-bulgari', '"I introduced Liz to beer, she introduced me to ', house('bulgari'), '," Richard Burton is said to have joked while filming Cleopatra in Rome. ',
    'His engagement gift to Elizabeth Taylor was a Bulgari emerald brooch, the start of a huge collection.');
  add('dior-jordans', 'In 2020 around five million people signed up for the chance to buy one of 8,000 public pairs of ', designer('kimJones'), '\'s ', house('dior'), ' Air Jordan 1, made with ',
    house('nike'), '. The High cost $2,200, and resale prices quickly reached five times that.');
  add('gap-logo', 'In October 2010 ', house('gap'), ' replaced its tall blue-box logo with Helvetica and a small square of blue. After an online outcry, it brought back the old one less than a week later.');
  add('pigeon-clutch', house('jwAnderson'), ' made a clutch bag shaped like a London pigeon for Fall/Winter 2022: the bird\'s body holds the essentials, and you carry it by the wings. ',
    'Carrie Bradshaw carried one in And Just Like That, and it sold out.');
  add('diesel-durex', 'In February 2023 ', designer('glennMartens'), ' showed ', house('diesel'), '\'s Fall/Winter collection in ', 'Milan', ' around a mountain of 200,000 Durex condoms. ',
    'The invitations were Diesel-branded condom packets.');
  add('row-no-phones', 'At ', house('theRow'), '\'s Fall 2024 show in ', 'Paris', ', ', designer('maryKateOlsen'), ' and ', designer('ashleyOlsen'),
    ' asked guests not to take photos or videos. Each seat had a notebook and pencil instead, for jotting down what they saw.');
  add('afterwords', 'In ', designer('husseinChalayan'), '\'s Afterwords show in ', 'London', ' in 2000, models took the covers off the chairs in a living-room set and wore them as dresses. ',
    'One stepped into the middle of the wooden coffee table and pulled it up into a skirt; ', house('husseinChalayan'), ' based it on refugees who had to flee their homes in Cyprus.');
  add('red-sole-case', house('christianLouboutin'), ' sued ', house('saintLaurent'), ' in 2011 over its all-red shoes. In 2012 an appeals court upheld the red-sole trademark, ',
    'but only where the sole contrasts with the rest of the shoe, so an all-red shoe was allowed.');
  add('beams-dorm', 'When ', designer('etsuzoShitara'), ' and his son ', designer('yoShitara'), ' opened ', house('beams'), ' in ', 'Tokyo', '\'s Harajuku in 1976, it was a shop of about 21 square metres called American Life Shop BEAMS, ',
    'fitted out like a UCLA student\'s dorm room and stocked with West Coast American goods.');
  add('fujiwara-new-york', 'As a teenager, ', designer('hiroshiFujiwara'), ' went to London to meet Malcolm McLaren, who told him London was boring and he should go to New York. ',
    'There he found hip-hop, and he brought the records and DJ culture back to Tokyo, long before he founded ', house('fragmentDesign'), '.');
  add('undefeated-4', 'In 2005 ', house('undefeated'), ' became the first sneaker shop to make an Air Jordan with ', house('nike'), ': an olive Air Jordan 4 inspired by the MA-1 flight jacket. ',
    'Only 72 pairs were made, and today they are among the rarest Jordans of all.');
  add('danner-light', house('danner'), ' launched the Danner Light in 1979, often called the first hiking boot with a waterproof Gore-Tex lining. At the time, Gore-Tex had been used only in jackets.');
  add('diadora-name', designer('marcelloDanieli'), ' began making mountain and work boots in Caerano di San Marco in 1948. ', house('diadora'), '\'s name is often said to mean "sharing gifts and honours" in Greek, ',
    'though it more likely comes from Diadora, the old name of Zadar on the Dalmatian coast.');
  add('kitsune-fox', house('maisonKitsune'), ' began in ', 'Paris', ' in 2002 as a record label as well as a clothing line. ', designer('gildasLoaec'), ' had managed Daft Punk, and ', designer('masayaKuroki'),
    ' was an architect; the name joins the French for "house" and the Japanese for "fox", an animal said to change its shape.');
  add('gramicci-name', 'In Yosemite, climber ', designer('mikeGraham'), '\'s friends planned an "all-Italian" ascent of Half Dome even though none of them were Italian, and gave each other Italian nicknames. ',
    'His became Gramicci, the name of the climbing-pants brand he founded in 1982: ', house('gramicci'), '\'s pants have a gusseted crotch for high steps and a webbing belt.');
  add('keen-toe', designer('martinKeen'), ' designed a sailing sandal with a rubber toe bumper to protect sailors\' feet on deck. ', house('keen'), ' launched it in 2003 as the Newport, ',
    'named after the Rhode Island town famous for its sailing regattas.');
  add('trickers-oldest', house('trickers'), ', founded by ', designer('josephTricker'), ' in Northampton in 1829, is often called England\'s oldest shoemaker. ',
    'It has held a Royal Warrant since 1989, from the Prince of Wales, now King Charles III.');
  add('loopwheeler-slow', designer('satoshiSuzukiLoopwheeler'), ' founded ', house('loopwheeler'), ' in 1999 to keep Japan\'s old loopwheel knitting machines running. ',
    'They knit slowly, in a seamless tube and with little tension on the yarn, so their sweatshirts are soft and keep their shape for years.');
  add('george-cox-creepers', house('georgeCox'), ' of Wellingborough began making thick crepe-soled shoes commercially in 1949. ',
    'Teddy Boys made them their own as "brothel creepers", and later punks, rockabillies and goths wore them too.');
  add('cpfm-happy-meal', 'In October 2022 ', house('cactusPlantFleaMarket'), ' designed a Happy Meal for adults at McDonald\'s, in a box covered in its doodles and with a four-eyed toy of Grimace, the Hamburglar, Birdie or a new Cactus Buddy. ',
    'Some restaurants sold out within days.');
  add('linda-farrow-archive', 'In 2003 ', designer('simonJablon'), ' found thousands of unsold vintage sunglasses designed by his mother, ', designer('lindaFarrow'), ', in the family warehouse. ',
    'The brand had been dormant for about 20 years; he sold them as ', house('lindaFarrow'), ' Vintage, and they soon led to new designs.');
  add('cabourn-everest', 'For the 50th anniversary of the first ascent of Everest in 2003, ', designer('nigelCabournDesigner'), ' made a collection based on the 1953 expedition. ',
    house('nigelCabourn'), '\'s Cameraman jacket comes from photos of Wilfrid Noyce, a climber on the team.');
  add('realtree-bark', 'In the 1980s ', designer('billJordan'), ' sat in his mother\'s front yard in Columbus, Georgia, sketching the bark of an old oak tree. ',
    'That drawing became the first ', house('realtree'), ' camouflage, which used real bark, and later leaves and branches, in place of blotches.');
  add('oliver-peoples-name', house('oliverPeoples'), ' opened on ', 'Los Angeles', '\'s Sunset Boulevard in 1986 selling a cache of unworn vintage frames from the 1940s to 1960s. ',
    designer('larryLeight'), ' long said the name came from paperwork found with the frames, though it may simply have been invented.');
  add('lewis-leathers-punk', house('lewisLeathers'), ', which began as a London outfitters in 1892, is Britain\'s oldest maker of motorcycle clothing. ',
    'In the punk years its jackets were worn by Joe Strummer, Sid Vicious and Joey Ramone.');
  add('marmot-club', 'Before ', house('marmot'), ' was a company, it was a club. ', designer('davidHuntley'), ' and ', designer('ericReynolds'), ', students on a glacier project in Alaska, made a rule: ',
    'to become a Marmot, you had to climb a glaciated peak with another Marmot. They founded the brand in 1974.');
  add('melissa-scent', house('melissa'), '\'s first plastic sandal, the Aranha of 1979, was inspired by the woven sandals of fishermen on the French Riviera. ',
    'Its shoes are made of a soft PVC with a sweet, bubblegum-like scent.');
  add('corso-como', designer('carlaSozzani'), ' opened ', house('tenCorsoComo'), ' in ', 'Milan', ' in 1990 as an art and photography gallery in a former garage. ',
    'She soon added fashion, books, design, a café and a rooftop garden, and it is often called the first concept store.');
  add('mastermind-end', 'In 2013, at the height of its success, ', designer('masaakiHonma'), ' ended ', house('mastermindJapan'), '\'s collections after 15 years with a final show at Tokyo Fashion Week. ',
    'The skull-and-crossbones brand came back in 2017.');
  add('47-pennants', 'In 1947 twin brothers ', designer('arthurDAngelo'), ' and ', designer('henryDAngelo'), ', who had come to Boston from Italy as boys, began selling Red Sox pennants outside Fenway Park. ',
    'Their business grew into ', house('fortySeven'), ', named after that year.');
  add('noah-relaunch', designer('brendonBabenzien'), ' first ran ', house('noah'), ' from 2002 to 2007, between two stints at ', house('supreme'), '. In 2015 he left his job as Supreme\'s creative director ',
    'to relaunch it in New York with ', designer('estelleBaileyBabenzien'), ', with a focus on the environment.');
  add('howell-jumble', 'In 1970 ', designer('margaretHowellDesigner'), ' found an old pinstriped shirt at a jumble sale and remade it in a more casual way. ',
    'She started making shirts at her kitchen table, and ', house('margaretHowell'), ' grew from there.');
  add('helinox-poles', 'Before ', house('helinox'), ', ', designer('jakeLah'), ' made tent poles: his company DAC supplies poles for ', house('theNorthFace'), ', MSR, Big Agnes and Hilleberg tents. ',
    'With his son he used the same light aluminium for the Chair One of 2012, which snaps together like a tent.');
  add('atmos-elephant', 'In 2007 ', house('atmos'), ' covered a ', house('nike'), ' Air Max 1 in elephant print, the "Elephant" designed by Hirofumi Kojima. ',
    'He said the idea came from a zebra-print retro and a wish to bring animal prints back to sneakers.');
  add('concepts-lobster', house('concepts'), ', a sneaker shop opened in Cambridge, Massachusetts in 1996, made its first ', house('nike'), ' SB collaboration in 2008: the red "Lobster" Dunk. ',
    'The first fifty people in line took theirs home in wooden lobster crates.');
  add('xlarge-vermont', house('xlarge'), ' opened in November 1991 on Vermont Avenue in Los Feliz, ', 'Los Angeles', ', started by two art-school friends, ', designer('eliBonerz'), ' and ', designer('adamSilverman'), '. ',
    'Mike D of the Beastie Boys was an early backer, and in 1994 the shop launched ', house('xGirl'), ' with ', designer('kimGordon'), '.');
  add('alife-buzzer', 'In 2001 ', house('alife'), ' opened the Alife Rivington Club at 158 Rivington Street in ', 'New York', ': a sneaker shop with no sign, where you rang a buzzer to get in. ',
    'It stayed open for twenty years, until 2021.');
  add('union-spring-street', house('unionLosAngeles'), ' began in 1989 as Union, a tiny shop on ', 'New York', '\'s Spring Street run by Mary Ann Fusco and ', designer('jamesJebbia'), ', years before he started ', house('supreme'), '. ',
    'The ', 'Los Angeles', ' store followed in 1991 with ', designer('eddieCruz'), ', and ', designer('chrisGibbs'), ' later bought it.');
  add('brain-dead-cinema', 'In 2020 ', house('brainDead'), ' took over the Silent Movie Theatre on ', 'Los Angeles', '\'s Fairfax Avenue, built in 1942, and reopened it as Brain Dead Studios. ',
    'It shows cult and art-house films and has a café, beside the label\'s clothes.');
  add('ambush-pow', designer('yoonAhn'), ' and ', designer('verbal'), ' started ', house('ambush'), ' with jewellery, including a POW! ring shaped like a comic-book sound effect. ',
    'From 2018 to 2022 Ahn was also head of jewellery at ', house('dior'), ' Men under ', designer('kimJones'), '.');
  add('mihara-clay', designer('miharaYasuhiro'), ' began making shoes in 1996 as a student at Tama Art University, before founding ', house('maisonMiharaYasuhiro'), '. ',
    'The brand\'s "original" sneakers have lumpy, melted-looking soles that are first sculpted by hand in clay.');
  add('originalfake', designer('kaws'), ' and ', house('medicomToy'), ' opened ', house('originalFake'), ' in Minami-Aoyama, ', 'Tokyo', ', in May 2006, selling his Companion figures, clothes and toys. ',
    'It closed on 31 May 2013.');
  add('descente-arrow', house('descente'), ' is French for "downhill". ', designer('takeoIshimoto'), ' founded it in ', 'Osaka', ' in 1935 as a clothing shop, Ishimoto Shoten, and it later turned to skiwear. ',
    'Its three-pronged arrow logo stands for the three basic ski moves: schuss, traverse and sideslip.');
  add('maharishi-dpm', house('maharishi'), ' founder ', designer('hardyBlechman'), ' is a camouflage obsessive. ',
    'He compiled DPM: Disruptive Pattern Material, a huge two-volume encyclopedia of camouflage in nature, war and art with some 5,000 pictures.');
  add('doublet-lvmh', designer('masayukiIno'), ', who founded ', house('doublet'), ' in 2012, won the LVMH Prize in 2018 with his playful, oddball streetwear. ',
    'The prize came with €300,000 and a year of mentoring.');
  add('packer-yonkers', house('packer'), ' opened as Packer Bros. in Yonkers, New York in 1907 and stayed there for about 95 years. ',
    'The family-run shoe shop then moved to Teaneck, New Jersey, and became known for its sneaker collaborations.');
  add('united-arrows', 'In 1989 ', designer('osamuShigematsu'), ', ', designer('yasutoKamoshita'), ' and ', designer('hirofumiKurino'), ' left ', house('beams'), ' to found ', house('unitedArrows'), '. ',
    'The name comes from the samurai lord Mōri Motonari\'s parable of three arrows: one snaps easily, three together don\'t.');
  add('fcrb-club', house('fcRealBristol'), ' is a football club that doesn\'t exist. ', designer('hirofumiKiyonaga'), ' of ', house('sophnet'), ' invented it in 1999 as a fictional team, ',
    'and its kits, tracksuits and training gear are made for it.');
  add('saturdays-coffee', house('saturdaysNyc'), ' opened on Crosby Street in ', 'New York', ' in 2009 as a surf shop with a coffee bar and a back garden. ',
    'Its founders, ', designer('morganCollett'), ', ', designer('colinTunstall'), ' and ', designer('joshRosen'), ', wanted a surf shop in the middle of the city.');
  add('mita-geta', house('mitaSneakers'), ' grew out of Mita Shoten, a shop in ', 'Tokyo', '\'s Ameyoko market that once sold traditional geta and zori sandals. ',
    'It switched to sneakers and became one of Japan\'s best-known sneaker shops.');
  add('chinatown-market-name', designer('mikeCherman'), ' named ', house('market'), ' in 2016 after the bootleg stalls of Canal Street, because "Canal Street Market" was already taken. ',
    'In 2021 it changed its name to MA®KET, and later went back to the original.');
  add('slam-jam-garage', designer('lucaBenini'), ' started ', house('slamJam'), ' in a garage in Ferrara in 1989, and it became the first importer of ', house('stussy'), ' in Italy. ',
    '"We didn\'t even have Air Jordans in Italy in \'89," he later said.');
  add('sns-sodermalm', house('sneakersnstuff'), ' opened on 26 March 1999 in Södermalm, ', 'Stockholm', '. ',
    designer('erikFagerlind'), ' and ', designer('peterJansson'), ' had spent the years before flying to New York to bring back sneakers you couldn\'t buy in Sweden.');
  add('ssense-diesel', designer('ramiAtallah'), ', ', designer('firasAtallah'), ' and ', designer('basselAtallah'), ' founded ', house('ssense'), ' in ', 'Montreal', ' in 2003. ',
    'The idea grew from selling limited-edition ', house('diesel'), ' jeans online; its own online shop followed in 2006.');
  add('soloist-band', designer('takahiroMiyashita'), ' closed ', house('numberNine'), ' in 2009 and started ', house('theSoloist'), ' in 2010. ',
    '"Number (N)ine was a band," he said, and the new name stood for working alone.');
  add('nanamica-seas', house('nanamica'), ' means "house of the seven seas". ', designer('eiichiroHomma'), ' and ', designer('takashiImaki'), ' founded it in 2003 in ', 'Tokyo', '\'s Daikanyama, ',
    'with clothes that work on a sailing boat and in the city.');
  add('head-porter-ramidus', house('headPorter'), ' began in 1998 as a shop and label from ', house('porterYoshida'), ' and ', designer('hiroshiFujiwara'), '. ',
    'When it closed in 2019, its team carried on under a new name, ', house('ramidus'), '.');
  add('gosha-dsm', 'From 2012 ', house('goshaRubchinskiy'), ' was produced and sold by ', house('commeDesGarcons'), '. ',
    'When ', house('doverStreetMarket'), ' first stocked his T-shirts, they sold out in two days.');
  add('predator-ping-pong', 'Former Liverpool player Craig Johnston glued the rubber from a table-tennis bat onto a football boot to give it more grip on the ball. ',
    'The idea became ', house('adidas'), '\'s Predator, launched in 1994.');
  add('vans-checkerboard', 'In the late 1970s, skaters in Southern California started drawing checkerboards on the sides of their ', house('vans'), '. ',
    'Steve Van Doren noticed, the brand began making its own, and it trademarked the checkerboard in 1981.');
  add('balenciaga-crocs', 'In February 2018 ', house('balenciaga'), ' showed platform ', house('crocs'), ' with a 10 cm sole, covered in shoe charms. ',
    'They cost $850 and sold out on pre-order before they reached the shops.');
  add('pucci-air-strip', 'In 1965 ', house('emilioPucci'), ' dressed Braniff International\'s air hostesses, with a clear plastic "bubble helmet" against rain and jet blast. ',
    'The airline\'s "Air Strip" ads showed them taking off layers of the uniform during the flight.');
  add('zip-necklace', house('vanCleefArpels'), '\'s Zip necklace really zips: undone, it is a necklace; zipped, a bracelet. ',
    'The idea is said to have come from the Duchess of Windsor around 1938, but the first was only finished in 1950, and she never owned one.');
  add('halston-penney', 'In 1983 ', designer('halston'), ' signed a deal, reportedly worth $1 billion, to design a cheaper line, Halston III, for J. C. Penney. ',
    house('bergdorfGoodman'), ' dropped his ', house('halston'), ' collection in response.');
  add('kenneth-cole-film', 'In 1982 ', designer('kennethCole'), ' couldn\'t afford a Manhattan showroom, so he got a film permit for "The Birth of a Shoe Company" and sold shoes from a trailer parked by the New York Hilton. ',
    'He sold 40,000 pairs in about two and a half days, and ', house('kennethCole'), ' was long called Kenneth Cole Productions.');
  add('ferragamo-wedge', 'In 1935, sanctions against Italy made steel scarce, and ', designer('salvatoreFerragamo'), ' had no steel to strengthen his shoes. ',
    'He filled the space under the arch with Sardinian cork instead, and ', house('ferragamo'), ' patented the wedge heel in 1937.');
  add('hunter-glastonbury', 'Kate Moss wore a pair of ', house('hunter'), ' wellies at Glastonbury in 2005, and photos of them went around the world. ',
    'Sales took off, and the boots are often said to have saved the struggling company.');
  add('topshop-kate', 'When Kate Moss\'s first collection for ', house('topshop'), ' went on sale on 30 April 2007, she posed in the window of the Oxford Street store. ',
    'Shoppers queued outside for hours.');
  add('nike-air-rejected', 'Aerospace engineer Frank Rudy pitched his air-filled shoe soles to around 23 companies before ', house('nike'), ' said yes. ',
    'The first shoe with Nike Air, the Tailwind, made its debut at the 1978 Honolulu Marathon.');
  add('dee-brown-pump', 'At the 1991 NBA Slam Dunk Contest, Dee Brown pumped up his ', house('reebok'), ' Pumps before each dunk, then won with his eyes covered. ',
    'Reebok ran an advert of the moment in USA Today the following Monday.');
  add('jordan-adidas', 'Michael Jordan wanted to sign with ', house('adidas'), ' and didn\'t want to go to ', house('nike'), '\'s pitch in 1984. His mother, Deloris, made him go. ',
    'The deal he signed became the start of ', house('jordanBrand'), '.');
  add('telstar', house('adidas'), '\'s Telstar, the ball of the 1970 World Cup, was named after the satellite: a "star of television". ',
    'Its 32 black and white panels were made to stand out on black-and-white TV.');
  add('chanel-suntan', 'Pale skin was the fashion until, as the legend goes, ', designer('cocoChanel'), ' came back sunburnt from a cruise on the Duke of Westminster\'s yacht in 1923. ',
    'The suntan became a sign of wealth and leisure, and ', house('chanel'), ' later made its own tanning oil.');
  add('kelly-sling', 'In 1959 Grace Kelly was photographed wearing a silk ', house('hermes'), ' scarf as a sling for a broken arm. ',
    'It is one of the most famous pictures of the house\'s scarves.');
  add('prada-mime', 'Before she took over ', house('prada'), ', ', designer('miucciaPrada'), ' earned a PhD in political science, was a member of the Communist Party ',
    'and studied mime for about five years at Milan\'s Piccolo Teatro.');
  add('dior-saddle', designer('johnGalliano'), '\'s Saddle bag for ', house('dior'), ', shown in 1999, is shaped like a horse\'s saddle, with a D hanging like a stirrup. ',
    'It was an It bag of the early 2000s, and ', designer('mariaGraziaChiuri'), ' brought it back in 2018.');
  add('safety-pin-dress', 'Elizabeth Hurley borrowed a black ', house('versace'), ' dress held together by gold safety pins for the 1994 premiere of Four Weddings and a Funeral. ',
    'Photos of it made her famous overnight, and it is still known simply as "That Dress".');
  add('panthere', designer('jeanneToussaint'), ', ', house('cartier'), '\'s creative director from 1933, was nicknamed "La Panthère". ',
    'In 1948 she made the Duchess of Windsor a gold panther sitting on a 116-carat emerald, Cartier\'s first fully three-dimensional panther.');
  add('top-gun-aviators', 'After Tom Cruise wore ', house('rayBan'), ' Aviators in Top Gun (1986), sales of the glasses reportedly rose about 40% in seven months.');
  add('chouinard-pitons', 'In 1957 ', designer('yvonChouinard'), ' bought a second-hand forge and taught himself blacksmithing to make climbing pitons, which he sold from the back of his car. ',
    'The clothes came later: ', house('patagonia'), ' began as part of his climbing-gear business.');
  add('levis-earthquake', 'The 1906 San Francisco earthquake and fire destroyed ', house('levis'), '\'s headquarters and almost all its records since 1866. ',
    'Only a few ledgers survived, thrown into a vault by staff, so the company still doesn\'t know some of its own early history.');
  add('nuptse', house('theNorthFace'), '\'s Nuptse jacket of 1992 was part of a system of gear for the world\'s highest peaks. ',
    'It is named after Nuptse, the mountain next to Everest, whose name means "west peak" in Tibetan.');
  add('tommy-billboard', 'In 1985 adman George Lois put up a Times Square billboard for the unknown ', designer('tommyHilfiger'), ': "The 4 great American designers for men are:", ',
    'followed by four sets of initials with blanks to fill in. ', house('tommyHilfiger'), '\'s were the only initials few people could guess.');
  add('molly-tea-flower', 'In June 2026 a court in Suzhou ordered the Chinese milk-tea chain Molly Tea to pay ', house('louisVuitton'), ' 10.3 million yuan, about $1.5 million, because its four-petal flower logo infringed the Monogram flower. ',
    'Many people in China protested that the flower came from Chinese patterns such as the Tang dynasty baoxiang, and the hashtag passed 360 million views; Molly Tea said it would appeal.');
  add('supra-skytop', house('supra'), '\'s Skytop, the super-high-top skate shoe that Chad Muska designed in 2007, was never pushed on celebrities. ',
    'By 2009 Lil Wayne, Jay-Z and Kanye West were all wearing it anyway, Wayne even at the BET Awards.');
  add('galliano-zara', 'After leaving ', house('maisonMargiela'), ', ', designer('johnGalliano'), ' came back in 2026 with an unlikely partner: ', house('zara'), '. ',
    'His two-year deal, which grew out of a friendship with Inditex chair Marta Ortega, has him take apart and remake old Zara pieces from its archive with couture techniques.');
  add('sean-john-cfda', 'In 2004 ', designer('seanCombs'), ' won the CFDA\'s Menswear Designer of the Year award for ', house('seanJohn'), ', beating ', house('ralphLauren'), ' and ', house('michaelKors'), '. ',
    'He had been nominated four times before, and he was the first Black designer to win one of the CFDA\'s Designer of the Year awards.');
  add('element-tree', house('element'), ' started in 1992 as Underworld Element, then shortened its name to stand for all four elements. ',
    designer('johnnySchillereff'), ' drew them into the logo: the tree is earth, the shape above it fire, the piece below it water, and the empty space around it wind.');
  add('peter-do-lvmh', designer('peterDo'), ' moved from Vietnam to Philadelphia at 14. In 2014, as a student at FIT, he won the graduate award of the first LVMH Prize, ',
    'which led to a job at ', house('celine'), ' under ', designer('phoebePhilo'), ' before he started ', house('peterDo'), ' in 2018.');
  add('oamc-acronym', house('oamc'), ' first stood for Over All Master Cloth, but ', designer('lukeMeier'), ' gives the letters a new meaning to suit the theme of a collection. ',
    'They have stood for "Oscar Alpha Mike Charlie", "On A Midnight Clouded", "Our Abilities Mostly Constrained" and "Objective and Meticulously Curious".');
  add('fr2-rabbit', house('fr2'), ', short for Fxxking Rabbits, was started in ', 'Tokyo', ' in 2014 by ', designer('ryoIshikawa'), ' of ', house('vanquish'), ', and grew up on Instagram. ',
    'Its mascot is a rabbit photographer with a Leica, and its cheeky graphics include rabbits mating and "Smoking Kills" warnings.');
  add('aeropostale-airmail', house('aeropostale'), ' was started by Macy\'s, which opened the first stores in 1987. ',
    'It took its name from Aéropostale, the French airmail company of the 1920s whose pilots included Antoine de Saint-Exupéry.');
  add('pigalle-duperre', 'In 2009, after a petition started by ', designer('stephaneAshpool'), ', a car park squeezed between apartment buildings on ', 'Paris', '\'s Rue Duperré became a basketball court. ',
    house('pigalleParis'), ' and ', house('nike'), ' have repainted it in bright new colours several times since, and photos of each new version spread far beyond basketball.');
  add('galeries-lafayette-landing', 'On 19 January 1919 the aviator Jules Védrines landed a small Caudron biplane on the roof of ', house('galeriesLafayette'), ' in ', 'Paris',
    ', a space only about 28 metres long, and won a 25,000-franc prize. A monument on the roof terrace still marks the landing.');
  add('kadewe-bomber', house('kadewe'), ' opened in ', 'Berlin', ' in 1907. During the Second World War a shot-down bomber crashed into the store, and the fire that followed left it a ruin until after the war.');
  add('macys-star', 'As a teenager, ', designer('rowlandHMacy'), ' went to sea on the whaling ship Emily Morgan and came home with a red star tattoo, by most accounts on his hand. The red star became the symbol of ', house('macys'), '.');
  add('kansai-bowie', designer('kansaiYamamotoDesigner'), ' was the first Japanese designer to show in London, in 1971. David Bowie wore his clothes as Ziggy Stardust, and ', house('kansaiYamamoto'),
    ' made costumes for his 1973 Aladdin Sane tour, including a striped vinyl jumpsuit known as "Tokyo Pop".');
  add('ksubi-rats', 'At Australian Fashion Week in 2001, the ', 'Sydney', ' label then called Tsubi let well over a hundred live rats loose on its runway. A trademark dispute with the shoe company Tsubo later led it to become ', house('ksubi'), '.');
  add('not-a-plastic-bag', 'In 2007 ', house('anyaHindmarch'), ' made a £5 canvas tote printed "I\'m Not A Plastic Bag" to cut plastic waste. Shoppers queued outside Sainsbury\'s supermarkets from the early hours, and the bags sold out within an hour.');
  add('lobb-gold', designer('johnLobbFounder'), ', a Cornish farm boy turned bootmaker, set up in Australia during the gold rush. He is said to have made boots with hollow heels where prospectors could hide their gold, before his work for the Prince of Wales earned ',
    house('johnLobb'), ' a royal warrant in 1863.');
  add('callot-rolls-royces', designer('madeleineVionnet'), ' ran a workroom at ', house('callotSoeurs'), ' in the early 1900s before opening ', house('vionnet'),
    '. She later said that without the Callot sisters she would have gone on making Fords: "It is because of them that I have been able to make Rolls-Royces."');
  add('bogner-bond', designer('willyBognerJr'), ', a ski racer and son of the founder of ', house('bogner'), ', filmed the ski chases of the 1969 James Bond film On Her Majesty\'s Secret Service on skis, camera in hand. He went on to shoot ski scenes for several more Bond films.');
  add('rodarte-black-swan', 'Natalie Portman recommended sisters ', designer('kateMulleavy'), ' and ', designer('lauraMulleavy'), ' of ', house('rodarte'), ' to director Darren Aronofsky, and they designed ballet costumes for Black Swan (2010), including its feathered tutus.');
  add('weejuns', 'In 1936 ', house('ghBass'), ' began making loafers based on a Norwegian slip-on and called them Weejuns, short for "Norwegians". The name "penny loafer" is usually traced to students who tucked a coin into the slot across the strap.');
  add('pattern-recognition', 'In William Gibson\'s 2003 novel Pattern Recognition, the heroine wears a black ', house('buzzRicksons'), ' MA-1 flight jacket, a colour the brand had never made. Readers went looking for one, so the brand made it for real.');
  add('still-free', 'In 2006 an online video seemed to show vandals spray-painting "Still Free" on Air Force One. It was a stunt by ', house('eckoUnltd'), ': ', designer('marcEcko'),
    ' had rented a 747 and painted one side to look like the president\'s plane, and the Air Force had to confirm its own jet was untouched.');
  add('greatest-hoodie', 'In December 2012 Slate called ', house('americanGiant'), '\'s full-zip sweatshirt "the greatest hoodie ever made". Orders poured in so fast that customers waited months for one.');
  add('castaner-wedge', 'Around 1970, ', designer('yvesSaintLaurent'), ' asked ', house('castaner'), ', a family espadrille maker from Catalonia, for an espadrille with a wedge heel. It is credited as the first wedge espadrille, and the wedge became Castañer\'s signature.');
  add('henry-poole-tuxedo', house('henryPoole'), ' made a short evening jacket for the Prince of Wales to wear at informal dinners at Sandringham. The story goes that an American guest took one home to Tuxedo Park, New York, in 1886, giving the tuxedo its name, though Poole\'s own ledgers have no record of him.');
  add('penny-bazaar', 'In 1884 ', designer('michaelMarks'), ', a Jewish immigrant from Slonim in the Russian Empire, opened a Penny Bazaar stall in Leeds Kirkgate Market with a £5 loan. Its slogan, "Don\'t ask the price, it\'s a penny", let shoppers browse freely; ten years later he went into partnership with Thomas Spencer, the start of ', house('marksAndSpencer'), '.');
  add('arruga-bella', 'In 1982 ', house('adolfoDominguez'), ' ran ads with the slogan "La arruga es bella" ("wrinkles are beautiful"), celebrating the creases of natural fabrics like linen. It became one of the best-known lines in Spanish advertising.');
  add('tous-bear', 'In 1985 ', designer('rosaOriol'), ' saw a teddy bear in a toy shop window in Milan that reminded her of her childhood, and wondered: why not make one in gold? The pendant became the emblem of ', house('tous'), ', which grew from a family watch-repair shop in Manresa.');
  add('fusalp-name', house('fusalp'), '\'s name is short for "fuseau des Alpes": the slim, stirrup-footed stretch ski trousers that tailors ', designer('georgesRibola'), ' and ', designer('reneVeyrat'), ' began making in Annecy in 1952, later worn by France\'s ski teams.');
  add('byblos-hotel', house('byblos'), ' began in 1973 as a young line of ', house('genny'), ' and took its name from the Hôtel Byblos in Saint-Tropez, itself named after the ancient Lebanese port. ', designer('gianniVersace'), ' designed its first collections.');
  add('siriano-leslie-jones', 'In June 2016 the comedian Leslie Jones tweeted that no designers would dress her for the Ghostbusters premiere. ', designer('christianSirianoDesigner'), ' offered to make her one, and two weeks later she walked the red carpet in a red ', house('christianSiriano'), ' gown.');
  add('diamond-bikini', 'In 2000 ', designer('fatimaLopes'), ' walked her own catwalk in Paris in a bikini of gold and diamonds, billed by ', house('fatimaLopes'), ' as the most expensive in the world, valued at about a million.');
  add('ecoalf-oceans', 'Since 2015 ', house('ecoalf'), '\'s Upcycling the Oceans project has had thousands of Spanish fishermen bring the plastic caught in their nets back to port, where it is sorted and recycled into yarn for its clothes.');
  add('ferre-architect', designer('gianfrancoFerre'), ' qualified as an architect before turning to fashion, and was nicknamed "the architect of fashion". In 1989 he became the first designer from outside France to lead ', house('dior'), '; the crisp white shirt, reworked every season, was his own label\'s signature.');
  add('hestra-lumberjacks', 'In 1936 ', designer('martinMagnusson'), ' began sewing riveted leather work gloves for the lumberjacks around the Swedish village of Hestra. When a ski slope opened at nearby Isaberg, he started making ski gloves, and ', house('hestra'), ' is still run by his family there.');
  add('two-veronicas', house('veronicaBeard'), ' is named after its two founders, ', designer('veronicaMieleBeard'), ' and ', designer('veronicaSwansonBeard'), ', two Veronicas who married brothers and became sisters-in-law. Their first hit was a tailored blazer worn with zip-in "dickeys" that change its look.');
  add('sanjo-hats', 'As fewer people wore hats in the 1930s, a hat factory in São João da Madeira turned to rubber and began ', house('sanjo'), ', named after the town. With imports restricted under Portugal\'s Estado Novo, its canvas sneakers became almost a national uniform.');
  add('pronovias-lace', house('pronovias'), ' began in 1922 as El Suizo, a ', 'Barcelona', ' shop selling lace, embroidery and silk. In 1964 it launched ready-to-wear wedding dresses, among the first in Spain.');
  add('hope-diamond-mail', 'In November 1958 ', designer('harryWinston'), ' gave the Hope Diamond to the Smithsonian, and sent it from New York by registered mail in a plain brown-paper package. The postage was $2.44; insuring it for $1 million brought the bill to $145.29. ', house('harryWinston'), ' kept the wrapper, which the Smithsonian now has too.');
  add('rolex-gleitze', 'In October 1927 the swimmer Mercedes Gleitze wore a ', house('rolex'), ' Oyster around her neck during more than ten hours in the cold English Channel. The watch still kept time, and ', designer('hansWilsdorf'), ' celebrated with a full-page advert in the Daily Mail.');
  add('moonwatch', 'NASA put watches through heat, cold, shock and vacuum tests and qualified the ', house('omega'), ' Speedmaster for spaceflight in 1965. On 21 July 1969 Buzz Aldrin wore his on the Moon; Neil Armstrong had left his inside the lunar module as a backup timer.');
  add('royal-oak-overnight', 'On the eve of the 1970 Basel watch fair, ', house('audemarsPiguet'), ' rang designer Gérald Genta asking for a steel sports watch nobody had seen before. He sketched the octagonal Royal Oak overnight, its screwed bezel inspired by an old diving helmet.');
  add('reverso-polo', 'The story goes that British army officers playing polo in India kept smashing their watch glasses, and asked César de Trey for a watch that could survive a match. His answer, patented in 1931, was the ', house('jaegerLeCoultre'), ' Reverso, whose case flips over to hide the glass.');
  add('monaco-le-mans', 'Filming Le Mans in 1970, Steve McQueen wanted to look like his friend, the racing driver Jo Siffert, and wore a race suit with a Heuer patch. That ruled out an ', house('omega'), ' Speedmaster, so he strapped on a blue ', house('tagHeuer'), ' Monaco, and the square watch has been linked to him ever since.');
  add('montblanc-4810', 'The white star on a ', house('montblanc'), ' pen is the snowy summit of Mont Blanc seen from above, its emblem since 1913. Every Meisterstück nib is engraved 4810, the mountain\'s height in metres.');
  add('swatch-second-watch', 'By the late 1970s cheap quartz watches from Asia had pushed the Swiss watch industry into crisis. ', house('swatch'), ', launched in 1983, fought back with a plastic watch made of just 51 parts, sold as a fun "second watch", which is where its name is usually said to come from.');
  add('patek-generations', 'Since 1996 ', house('patekPhilippe'), ' has run one of advertising\'s best-known lines: "You never actually own a Patek Philippe. You merely look after it for the next generation." The campaign shows parents and children rather than the watches.');
  add('astron-corolla', 'On Christmas Day 1969 ', house('seiko'), ' put the Quartz Astron, the world\'s first quartz wristwatch, on sale in ', 'Tokyo', '. It cost 450,000 yen, about the price of a new Toyota Corolla.');
  add('mikimoto-pearl', designer('kokichiMikimoto'), ', the son of a noodle-shop owner in Toba, spent years trying to make oysters grow pearls. On 11 July 1893, close to bankruptcy, he found the first semi-spherical cultured pearl, and ', house('mikimoto'), ' went on to make pearls affordable around the world.');
  add('spanx-feet', 'Getting ready for a party, ', designer('saraBlakely'), ' wanted to wear white trousers with no visible lines, so she cut the feet off a pair of control-top tights. She turned the idea into ', house('spanx'), ' in ', 'Atlanta', ' in 2000, with $5,000 of her savings.');
  add('wrap-dress', designer('dianeVonFurstenberg'), ' launched her jersey wrap dress in 1974. By 1976 a million had been sold, and Newsweek put her on its cover, calling her "the most marketable woman since Coco Chanel". The dress is still the heart of ', house('dianeVonFurstenberg'), '.');
  add('asics-name', house('asics'), ' is an acronym of the Latin "Anima Sana In Corpore Sano": a sound mind in a sound body. The name came in 1977, when ', designer('kihachiroOnitsuka'), '\'s Onitsuka Co. merged with two other Japanese sporting goods makers.');
  add('hummel-bumblebee', house('hummel'), ' is German for bumblebee. The brand, founded in Hamburg in 1923, took the bee as its emblem because, as the old saying goes, by the laws of aerodynamics it shouldn\'t be able to fly, and it flies anyway.');
  add('kipling-monkeys', house('kipling'), ' was founded in ', 'Antwerp', ' in 1987 and named after Rudyard Kipling, author of The Jungle Book. That is why its bags come with a furry monkey keyring, and every monkey is named after someone who works for the company.');
  add('boucheron-sun', 'In 1893 ', designer('fredericBoucheron'), ' became the first of the great jewellers to move to the Place Vendôme in Paris. Legend says he picked number 26 because it was the sunniest corner of the square, so the diamonds in his windows would sparkle more; ', house('boucheron'), ' is still there.');
  add('chaumet-napoleon', 'Legend has it that ', designer('marieEtienneNitot'), ', a Paris jeweller, came to the aid of Napoleon Bonaparte when his horse ran into trouble outside the shop. Nitot became his official jeweller and made the sword set with the Regent diamond for the 1804 coronation; his firm became ', house('chaumet'), '.');
  add('geox-holes', 'On a business trip to Reno, Nevada, ', designer('marioMorettiPolegato'), ' went walking in the desert heat and cut holes in the rubber soles of his shoes with a knife to cool his feet. He patented a sole that breathes but keeps water out, and when no shoemaker would license it, founded ', house('geox'), '.');
  add('gres-tricolour', designer('madameGres'), '\'s name was a partial anagram of the first name of her husband, the painter Serge Czerefkov. During the Occupation, ', house('gres'), ' was closed by the German authorities in 1944 for using too much fabric, and she showed collections in the red, white and blue of the French flag.');
  add('rainbow-sandal', 'In 1938 ', designer('salvatoreFerragamo'), ' made a platform sandal stacked with layers of cork, each covered in a different colour of suede. The ', house('ferragamo'), ' Rainbow sandal is said to have been made with Judy Garland in mind, a year before she sang "Over the Rainbow".');
  add('shocking-pink', 'In 1937 ', designer('elsaSchiaparelli'), ' launched the perfume Shocking and the bright colour of its box, shocking pink. ', house('schiaparelli'), '\'s bottle, by the artist Leonor Fini, was a dressmaker\'s bust shaped on the curves of her client Mae West.');
  add('oscar-balmain', 'In 1993 ', designer('oscarDeLaRenta'), ', born in the Dominican Republic, became the first American to design the couture of a Paris house, at ', house('balmain'), '. He kept the role for a decade alongside his own ', house('oscarDeLaRentaHouse'), ' label in New York.');
  add('snap-cardigan', designer('agnesTrouble'), ' was always wearing sweatshirts and wanted one that opened like the cardigans she wore to school. In 1979 she made a cotton-fleece cardigan fastened with a row of press studs, and the snap cardigan is still the best-known piece of ', house('agnesB'), '.');
  add('ventura-elvis', 'In 1957 ', house('hamilton'), ', then based in ', 'Lancaster, Pennsylvania', ', launched the Ventura, the world\'s first battery-powered wristwatch, in a triangular case that looked like nothing else. Elvis Presley wore one in Blue Hawaii (1961), and it is often called the Elvis watch.');
  add('gucci-feud', 'The ', house('gucci'), ' family feud got so bitter that Paolo Gucci, sued by his father Aldo for trying to start his own label, handed US tax authorities documents about Aldo\'s offshore companies. In 1986 Aldo, then 81, was jailed for a year and a day for tax evasion.');
  add('air-rift', 'A decade before the Tabi craze reached sneakers, ', house('nike'), ' released the split-toe Air Rift in 1996. It was named after Kenya\'s Great Rift Valley, and Nike says its gap between the big and second toes was inspired by Kenya\'s barefoot distance runners.');
  add('ami-name', house('amiParis'), ' is "friend" in French, which suited ', designer('alexandreMattiussi'), '\'s plan in 2011 to dress himself and his friends. The name also comes from his own name: the A and M of Alexandre Mattiussi plus the last letter, I. Its heart-topped A logo is the "Ami de Cœur".');
  add('helmut-lang-taxi', 'In 1998 ', house('helmutLang'), ' became the first fashion house to advertise on the roofs of New York\'s yellow taxis. It also ran its ads in National Geographic and Artforum rather than fashion magazines.');
  return tips;
}
