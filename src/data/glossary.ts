// Canonical 54-Term British Sausage, Potato Mash & Gastropub Cookery Glossary (v2.2.0-gm).
// Powers /glossary/, /glossary.md, DefinedTermSet JSON-LD, and WebMCP Tool #8 (define_british_pub_culinary_term).

export const GLOSSARY_CATEGORIES = [
  { id: 'sausages-and-meat', label: 'Sausages, Meat & Roasting' },
  { id: 'mash-and-potatoes', label: 'Potato Mash & Starch Physics' },
  { id: 'gravies-and-pastry', label: 'Onion Gravies, Batter & Pastry' },
  { id: 'pub-culture-and-fsa', label: 'Pub Classics, Larder & UK FSA' },
];

export const GLOSSARY_TERMS = [
  // 1. Sausages, Meat & Roasting (14)
  {
    slug: 'bangers-and-casing-physics',
    termEn: 'Bangers (Never-Prick Casing Physics)',
    termLocal: 'WWI Low-Water Sausage Slang',
    category: 'sausages-and-meat',
    pronunciationEn: '[BANG-erz]',
    definition:
      'World War I slang for high-moisture, high-cereal British sausages that burst violently in hot pans. Modern coarse-cut butcher sausages stay juicy and intact only when started cold at 150–160 °C without pricking the natural hog casing.',
    expatTakeaway: 'Never stab raw sausages with a fork to release fat—gentle heat slowly renders the interior while pinhead rusk holds meat juices inside.',
    relatedRecipeSlugs: ['bangers-and-mash', 'toad-in-the-hole', 'sausage-casserole'],
  },
  {
    slug: 'cumberland-pgi-coil',
    termEn: 'Cumberland Sausage (PGI Spiral)',
    termLocal: 'Coarse-Cut Cumbrian Collar Pork',
    category: 'sausages-and-meat',
    pronunciationEn: '[KUM-ber-luhnd SAW-sij]',
    definition:
      'Protected geographical indication sausage from historic Cumberland made with >=80% coarsely chopped (never emulsified) pork collar and belly, white and black pepper, mace, and nutmeg packed into continuous unlinked hog casings.',
    expatTakeaway: 'Abroad, ask a butcher for coarsely minced pork shoulder (~20% belly fat), dry rusk, pepper, and mace stuffed into an unlinked natural casing coil.',
    relatedRecipeSlugs: ['bangers-and-mash', 'full-english-breakfast', 'toad-in-the-hole'],
  },
  {
    slug: 'lincolnshire-sage-sausage',
    termEn: 'Lincolnshire Sage Sausage',
    termLocal: 'Rubbed Sage & Pinhead Rusk Link',
    category: 'sausages-and-meat',
    pronunciationEn: '[LING-kuhn-sheer]',
    definition:
      'Coarse-minced eastern English pork sausage defined by dominant green sage seasoning, white pepper, and traditional biscuit rusk that blooms fragrant against slow-caramelised onion gravy.',
    expatTakeaway: 'Distinct from peppery Cumberland sausages—choose sage-heavy Lincolnshire links when pairing with cider-mustard or roast shallot gravies.',
    relatedRecipeSlugs: ['bangers-and-mash', 'sausage-casserole', 'scotch-egg'],
  },
  {
    slug: 'pinhead-butcher-rusk',
    termEn: 'Pinhead Butcher’s Rusk',
    termLocal: 'Dry Baked Cereal Binder',
    category: 'sausages-and-meat',
    pronunciationEn: '[PIN-hed rusk]',
    definition:
      'Crushed, twice-baked unsweetened wheat biscuit crumbs used across traditional British sausage-making to trap melted pork fat and meat stock uniformly as core temperature rises to 75 °C.',
    expatTakeaway: 'Never substitute soft supermarket breadcrumbs or instant oats; dry-bake unsweetened white crumbs 15 min at 120 °C if UK butcher rusk is unavailable.',
    relatedRecipeSlugs: ['bangers-and-mash', 'roast-goose', 'scotch-egg'],
  },
  {
    slug: 'five-minute-sausage-rest',
    termEn: 'Five-Minute Off-Heat Sausage Rest',
    termLocal: 'Resting & Juice Redistribution',
    category: 'sausages-and-meat',
    pronunciationEn: '[SAW-sij rest]',
    definition:
      'Transferring thick pork sausages from the frying pan to a warm platter for 5 minutes after probing 75 °C (167 °F) so high thermal pressure relaxes and melted fat re-emulsifies inside the rusk binder instead of squirting out on the fork.',
    expatTakeaway: 'Deglaze the empty sausage pan with caramelised onion gravy during those 5 minutes so every browned fond bit enriches the sauce.',
    relatedRecipeSlugs: ['bangers-and-mash', 'toad-in-the-hole', 'sausage-casserole'],
  },
  {
    slug: 'dry-brine-temper',
    termEn: 'Sunday Roast Temper & Dry Brine',
    termLocal: 'Pre-Blast Beef Seasoning',
    category: 'sausages-and-meat',
    pronunciationEn: '[drai brain]',
    definition:
      'Drawing a bone-in sirloin or rib joint from the fridge 1–2 hours prior to roasting and rubbing flaky sea salt onto uncovered surfaces so osmotic moisture dissolves, seasons deep muscle, and dries cleanly before the 240 °C blast.',
    expatTakeaway: 'Always count tempering + 30–40 min carryover resting inside passive timing so Sunday dinner lands hot beside tall Yorkshires.',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'beef-wellington', 'roast-pork-crackling'],
  },
  {
    slug: 'carryover-resting-window',
    termEn: 'Carryover Heat & Foil Tent Rest',
    termLocal: 'Roast Juice Equilibrium',
    category: 'sausages-and-meat',
    pronunciationEn: '[KAR-ee-oh-ver]',
    definition:
      'Resting a roasted joint 15–40 minutes beneath loose foil and a tea towel so internal core heat climbs 4–5 °C by conduction while muscle fibres relax and hold their juices on the carving board.',
    expatTakeaway: 'Use loose foil rather than airtight wrapping, which traps steam and softens roasted beef crust or crispy pork crackling.',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'roast-chicken-bread-sauce', 'roast-lamb-mint', 'roast-goose'],
  },
  {
    slug: 'beef-dripping-rendering',
    termEn: 'Beef Dripping (Clarified Roast Tallow)',
    termLocal: 'UK Roasting & Pudding Fat',
    category: 'sausages-and-meat',
    pronunciationEn: '[beef DRIP-ing]',
    definition:
      'Pure rendered fat skimmed from beef roasting joints, valued for its >220 °C smoke tolerance in Yorkshire pudding tins, shattering Sunday roast potatoes, and authentic crisp fried bread.',
    expatTakeaway: 'US/global cooks can ask for grass-fed rendered beef tallow or clarify solid suet gently over low heat before straining.',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'roast-potatoes', 'yorkshire-pudding', 'fish-and-chips'],
  },
  {
    slug: 'shredded-suet-crust',
    termEn: 'Shredded Beef Kidney Suet',
    termLocal: 'Hard Melting Steaming Fat',
    category: 'sausages-and-meat',
    pronunciationEn: '[SOO-it]',
    definition:
      'Hard white fat surrounding cattle loins and kidneys with a higher melting point (45–50 °C) than butter; grated cold and tumbled through flour, it creates hollow steam pockets across Steak & Kidney Pudding and Spotted Dick.',
    expatTakeaway: 'Keep suet fridge-cold and never substitute spreadable tub margarine in steamed British pudding basins.',
    relatedRecipeSlugs: ['steak-kidney-pudding', 'spotted-dick', 'jam-roly-poly', 'christmas-pudding'],
  },
  {
    slug: 'bury-black-pudding',
    termEn: 'Bury Black Pudding',
    termLocal: 'Lancashire Barley & Pork Ring',
    category: 'sausages-and-meat',
    pronunciationEn: '[BER-ee blak PUD-ing]',
    definition:
      'Northern English blood pudding bound with pearl barley, oats, pork fat, and pennyroyal/onion spices; cut cold in thick 1.5–2 cm rounds and seared in rendered dripping until crisp-edged and probing 75 °C core.',
    expatTakeaway: 'Thick slices hold structural body in the pan—thin supermarket discs turn hard and brittle before the centre warms.',
    relatedRecipeSlugs: ['full-english-breakfast', 'black-pudding-egg-toast'],
  },
  {
    slug: 'dry-cured-back-bacon',
    termEn: 'Dry-Cured British Back Bacon',
    termLocal: 'Pork Loin + Streaky Tail Rasher',
    category: 'sausages-and-meat',
    pronunciationEn: '[bak BAY-kuhn]',
    definition:
      'Dry-salted British breakfast rashers uniting the tender lean loin eye with an attached belly fat tail, started in a cold cast-iron pan so the edge fat crisp-renders without weeping white water foam.',
    expatTakeaway: 'Outside the UK, look for Irish/British dry-cured loin rashers—avoid water-injected brine or sweet maple streaky bacon.',
    relatedRecipeSlugs: ['full-english-breakfast', 'bacon-butty', 'hunters-chicken', 'liver-onions-bacon'],
  },
  {
    slug: 'skirt-and-featherblade',
    termEn: 'Cornish Skirt & Braising Chuck/Featherblade',
    termLocal: 'Traditional Pasty & Pub Pie Cuts',
    category: 'sausages-and-meat',
    pronunciationEn: '[skurt / FETH-er-blayd]',
    definition:
      'Collagen-rich British beef cuts: flat raw skirt goes uncooked inside crimped Cornish pasties to steam-braise in pastry, while feathered blade chuck turns spoon-tender inside 2-hour Steak & Ale Pie.',
    expatTakeaway: 'Avoid lean eye-round in slow British braises—well-marbled beef chuck supplies essential silky gelatin texture to pie gravy.',
    relatedRecipeSlugs: ['cornish-pasty', 'steak-ale-pie', 'beef-ale-casserole', 'steak-kidney-pie'],
  },
  {
    slug: 'pork-crackling-scoring',
    termEn: 'Overnight-Dried Crackling Scoring',
    termLocal: 'Blistered Rind Chemistry',
    category: 'sausages-and-meat',
    pronunciationEn: '[KRAK-ling]',
    definition:
      'Drying scored pork shoulder rind uncovered overnight in the refrigerator before salting and blasting at 240 °C so collagen explodes into glassy, shattering bubbles rather than leathery damp skin.',
    expatTakeaway: 'Never prick deeper than the fat layer into red meat when scoring, or wet meat juices will flood onto the rind surface and inhibit crisping.',
    relatedRecipeSlugs: ['roast-pork-crackling'],
  },
  {
    slug: 'gammon-soak-glaze',
    termEn: 'Unsmoked Gammon Soak & Clove Glaze',
    termLocal: 'Cured Hind-Leg Simmer',
    category: 'sausages-and-meat',
    pronunciationEn: '[GAM-uhn]',
    definition:
      'Wet-cured hind-leg pork boiled gently 20 min per 500 g before scoring the trimmed fat cap into diamond checks studded with cloves, honey, and fiery English mustard for a high-heat oven burnish.',
    expatTakeaway: 'In North America, unsmoked uncured-style lightly salted fresh picnic shoulder or low-salt cured ham roast comes closest.',
    relatedRecipeSlugs: ['honey-glazed-gammon', 'gammon-egg-chips', 'pea-ham-soup'],
  },

  // 2. Potato Mash & Starch Physics (13)
  {
    slug: 'maris-piper-floury',
    termEn: 'Maris Piper & King Edward (Floury Potatoes)',
    termLocal: 'High Dry-Matter Pub Mash Tuber',
    category: 'mash-and-potatoes',
    pronunciationEn: '[MA-ris PY-per]',
    definition:
      'High-starch British maincrop potatoes (~21–23% dry matter) prized for breaking into fluffy particles after steam-drying so pub mash absorbs abundant butter cleanly and roasties shatter outside.',
    expatTakeaway: 'Outside the UK, combine 65% US Russet Burbank (maximum fluff) with 35% Yukon Gold (rich gold creaminess).',
    relatedRecipeSlugs: ['bangers-and-mash', 'roast-potatoes', 'shepherds-pie', 'cottage-pie'],
  },
  {
    slug: 'colander-steam-dry',
    termEn: 'Four-Minute Colander Steam-Dry',
    termLocal: 'Essential Mash Water Evaporation',
    category: 'mash-and-potatoes',
    pronunciationEn: '[KOL-uhn-der steem drai]',
    definition:
      'Draining boiled floury potatoes completely, returning them off-heat to the residual warmth of their pan or colander for 4 full minutes until surfaces look chalk-white so excess steam escapes prior to adding dairy.',
    expatTakeaway: 'Skipping this 4-minute rest traps watery brine inside mash cells, diluting flavour and preventing butter from binding.',
    relatedRecipeSlugs: ['bangers-and-mash', 'roast-potatoes', 'shepherds-pie', 'fish-pie'],
  },
  {
    slug: 'potato-ricer-physics',
    termEn: 'Potato Ricer Extrusion (Never Food-Processor)',
    termLocal: 'Intact Amylose-Cell Mashing',
    category: 'mash-and-potatoes',
    pronunciationEn: '[puh-TAY-toh RY-ser]',
    definition:
      'Pressing hot, steam-dried potatoes gently once through 2.5 mm steel perforated holes rather than spinning mechanical blades, keeping starch cell membranes intact so mash turns fluffy rather than gummy wallpaper paste.',
    expatTakeaway: 'Beaters and food processors shear potato cells in three seconds flat, liberating sticky free amylose chains.',
    relatedRecipeSlugs: ['bangers-and-mash', 'shepherds-pie', 'fishcakes'],
  },
  {
    slug: 'butter-first-emulsion',
    termEn: 'Cold Butter Before Warm Milk Order',
    termLocal: 'Fat-Coated Mash Silkiness',
    category: 'mash-and-potatoes',
    pronunciationEn: '[BUT-er furst]',
    definition:
      'Folding cold diced unsalted butter into piping-hot riced potatoes FIRST so milkfat coats individual starch granules before warm milk or double cream whisks in to form a velvet pub emulsion.',
    expatTakeaway: 'Cold milk poured directly onto hot mash drops temperature unevenly and forces over-stirring.',
    relatedRecipeSlugs: ['bangers-and-mash', 'cottage-pie', 'fish-pie'],
  },
  {
    slug: 'pomme-puree-tamis',
    termEn: 'Gastropub Pomme Purée & Drum Sieve (Tamis)',
    termLocal: 'Satin-Passed Rich Mash',
    category: 'mash-and-potatoes',
    pronunciationEn: '[pom pyoor-AY]',
    definition:
      'Luxury modern British pub mash enriching floury potatoes with 30–35% butterfat by weight and pushing riced purée through a fine wire drum sieve for a glossy satin ribbon texture.',
    expatTakeaway: 'Warm milk gradually at 65 °C and beat off low heat with a firm wooden spatula rather than electric mixers.',
    relatedRecipeSlugs: ['bangers-and-mash', 'beef-wellington'],
  },
  {
    slug: 'chaffing-roasties',
    termEn: 'Colander Rattle (Chaffing for Roasties)',
    termLocal: 'Fluffy Slurry Surface Crust',
    category: 'mash-and-potatoes',
    pronunciationEn: '[CHAF-ing]',
    definition:
      'Parboiling Maris Piper chunks 8 minutes, steam-drying, and vigorously shaking them inside the covered colander with plain flour so ruffled starchy paste adheres to sizzling hot beef dripping at 220 °C.',
    expatTakeaway: 'Wait until the oven tin oil shimmers violently before laying the potatoes down to prevent sticking.',
    relatedRecipeSlugs: ['roast-potatoes', 'roast-beef-yorkshire'],
  },
  {
    slug: 'bubble-and-squeak',
    termEn: 'Bubble & Squeak Cake',
    termLocal: 'Crisp Leftover Cabbage & Mash Fry',
    category: 'mash-and-potatoes',
    pronunciationEn: '[BUB-uhl and skweek]',
    definition:
      'Pressed breakfast cake of cold roast or mashed potato and chopped Savoy cabbage or sprouts fried slowly in dripping until mahogany beneath; strictly reheated once to UK FSA 75 °C/30s.',
    expatTakeaway: 'Use leftover mash chilled <=2 days and avoid pressing flat with greasy spatulas until bottom crust forms cleanly.',
    relatedRecipeSlugs: ['bubble-and-squeak'],
  },
  {
    slug: 'double-cooked-chips',
    termEn: 'Two-Temperature Chippy Chips',
    termLocal: '130 °C Confit + 190 °C Crisp',
    category: 'mash-and-potatoes',
    pronunciationEn: '[DUBL-kukt chips]',
    definition:
      'Thick 1.5 cm potato batons soaked 30 minutes to shed excess surface sugar, gently blanched soft at 130 °C until tender inside, rested cool, then flash-crisped at 190 °C for audible crackle.',
    expatTakeaway: 'One-temperature deep frying burns pale potato exteriors before starch cores turn fluffy inside.',
    relatedRecipeSlugs: ['fish-and-chips', 'gammon-egg-chips', 'scampi-chips', 'ham-egg-chips'],
  },
  {
    slug: 'champ-and-colcannon',
    termEn: 'Scallion Champ & Buttered Colcannon',
    termLocal: 'Celtic Isles Heritage Mashes',
    category: 'mash-and-potatoes',
    pronunciationEn: '[champ / kol-KAN-uhn]',
    definition:
      'Ulster and Scottish-border sibling mashes: Champ infuses finely sliced spring onions directly in simmering milk before beating into mash, while Colcannon folds slowly wilted Savoy cabbage and leeks through buttered potato.',
    expatTakeaway: 'Keep wilted cabbage completely dry of steaming liquid before folding so the mash maintains tall plate structure.',
    relatedRecipeSlugs: ['bangers-and-mash', 'bubble-and-squeak'],
  },
  {
    slug: 'tattie-scones',
    termEn: 'Scottish Griddled Tattie Scones (Farls)',
    termLocal: '5:1 Potato-to-Flour Dry Griddle',
    category: 'mash-and-potatoes',
    pronunciationEn: '[TAT-ee skon]',
    definition:
      'Triangular griddle flatbreads kneading warm floury mash with roughly one-fifth plain flour and butter until cohesive (never overworked), rolled 5 mm thin, and cooked dry until dark blisters bloom.',
    expatTakeaway: 'Warm leftover mash before mixing in flour—cold potato absorbs excess flour and turns rubbery.',
    relatedRecipeSlugs: ['full-english-breakfast', 'staffordshire-oatcakes'],
  },
  {
    slug: 'waxy-versus-floury',
    termEn: 'Floury vs. Waxy Potato Cultivars',
    termLocal: 'Dry-Matter Starch Selection',
    category: 'mash-and-potatoes',
    pronunciationEn: '[FLOW-ree / WAK-see]',
    definition:
      'Choosing varieties strictly by dry-matter solids: floury cultivars (Maris Piper, King Edward, Russet) swell airy for mash and chips, whereas waxy salad tubers (Charlotte, Red Bliss) hold intact cubes inside soups and dressed salads.',
    expatTakeaway: 'Never force waxy red potatoes into a masher beside sausages—the cell pectin turns slick and watery.',
    relatedRecipeSlugs: ['bangers-and-mash', 'roast-potatoes', 'leek-potato-soup'],
  },
  {
    slug: 'lancashire-hotpot-lid',
    termEn: 'Shingled Lancashire Potato Lid',
    termLocal: 'Butter-Brushed Overlapping Crown',
    category: 'mash-and-potatoes',
    pronunciationEn: '[LANG-kuh-sheer HOT-pot]',
    definition:
      'Thin 3 mm unpeeled or peeled potato discs overlapped concentrically across slow lamb and kidney stew, steamed covered 90 minutes before uncovering at 200 °C so upper discs turn golden crisp.',
    expatTakeaway: 'Keep slices uniformly 3 mm thick with a mandoline so the upper edge browns crispy rather than drying stiff.',
    relatedRecipeSlugs: ['lancashire-hotpot'],
  },
  {
    slug: 'furrowed-pie-topping',
    termEn: 'Fork-Furrowed Shepherd’s Pie Crust',
    termLocal: 'Egg-Yolk Enriched Mash Peaks',
    category: 'mash-and-potatoes',
    pronunciationEn: '[FUR-ohd]',
    definition:
      'Folding egg yolks and salted butter into cool Maris Piper mash before piping or raking tines into raised ridges over cooled lamb mince so peaks catch crisp caramelised heat in a 200 °C oven.',
    expatTakeaway: 'Chill savoury mince gravy slightly before spreading potato topping so ridges never sink.',
    relatedRecipeSlugs: ['shepherds-pie', 'cottage-pie', 'fish-pie'],
  },

  // 3. Onion Gravies, Batter & Pastry (14)
  {
    slug: 'maillard-onion-gravy',
    termEn: '35-Minute Maillard Onion Gravy',
    termLocal: 'Slow Amber Pub Reduction',
    category: 'gravies-and-pastry',
    pronunciationEn: '[ON-yuhn GRAY-vee]',
    definition:
      'Transforming thinly sliced brown onions gently in salted butter for 25–30 minutes until evenly mahogany before dusting in plain flour and deglazing with dark bitter ale, beef stock, and Worcestershire acidity.',
    expatTakeaway: 'Add a teaspoon of caster sugar ONLY if onions remain pale; never crank to high heat which scorches onion tips black.',
    relatedRecipeSlugs: ['onion-gravy', 'bangers-and-mash', 'toad-in-the-hole'],
  },
  {
    slug: 'fond-deglazing',
    termEn: 'Roasting Tin Fond & Sandy Flour Roux',
    termLocal: 'Tin-Built Pan Gravy Method',
    category: 'gravies-and-pastry',
    pronunciationEn: '[fond dee-GLAY-zing]',
    definition:
      'Leaving dark caramelised meat proteins clinging to the beef roasting tin after pouring away excess fat, cooking plain flour directly in hot pan residue for 2 minutes until sandy before whisking warm stock smooth.',
    expatTakeaway: 'Never rinse or scrub browned roasting tin patches before gravy prep—those Maillard deposits supply authentic Sunday gravy depth.',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'roast-pork-crackling', 'roast-lamb-mint'],
  },
  {
    slug: 'nape-consistency-test',
    termEn: 'The Nape (Back-of-Spoon) Gravy Test',
    termLocal: 'Gravy Glaze Viscosity Check',
    category: 'gravies-and-pastry',
    pronunciationEn: '[nap]',
    definition:
      'Dipping a clean metal spoon into simmering onion or roast gravy and drawing a fingertip cleanly across the back—properly reduced gravy holds a crisp gap without running together.',
    expatTakeaway: 'Season with fine sea salt and resting meat juices ONLY at the final nape stage so reduction never concentrates over-salty.',
    relatedRecipeSlugs: ['onion-gravy', 'roast-beef-yorkshire', 'bangers-and-mash'],
  },
  {
    slug: 'parsley-liquor',
    termEn: 'East End Parsley Liquor',
    termLocal: 'Non-Alcoholic Pie & Mash Sauce',
    category: 'gravies-and-pastry',
    pronunciationEn: '[PAHR-slee LIK-er]',
    definition:
      'Vivid green London sauce built from butter, flour, fish or light eel-poaching liquor, and a lavish mountain of finely chopped flat-leaf parsley sharpened with malt vinegar—zero alcohol involved.',
    expatTakeaway: 'Stir raw chopped parsley off the heat at the last second so chlorophyll stays bright emerald against pale mash.',
    relatedRecipeSlugs: ['pie-and-mash', 'fish-pie'],
  },
  {
    slug: 'yorkshire-batter-rest',
    termEn: 'Yorkshire Pudding Batter Hydration Rest',
    termLocal: '30-Min Gluten Relaxation Window',
    category: 'gravies-and-pastry',
    pronunciationEn: '[YORK-sher BAT-er]',
    definition:
      'Resting equal-part egg, plain flour, and whole milk batter at room temperature for at least 30 minutes (or overnight chilled then tempered) so starch granules hydrate evenly and spring high in 220–230 °C beef dripping.',
    expatTakeaway: 'Cold refrigerated batter dumped into lukewarm oil stays dense and rubbery—always smoke the dripping first and keep oven door shut.',
    relatedRecipeSlugs: ['yorkshire-pudding', 'toad-in-the-hole', 'roast-beef-yorkshire'],
  },
  {
    slug: 'no-peeking-oven-rule',
    termEn: 'No-Door-Opening Yorkshire Discipline',
    termLocal: 'Steam-Spring Thermal Seal',
    category: 'gravies-and-pastry',
    pronunciationEn: '[no PEEK-ing]',
    definition:
      'Refraining from cracking the oven door during the first 20 minutes of baking Yorkshire puddings or Toad-in-the-Hole, preventing a sudden 20 °C steam collapse before egg-protein walls set crisp.',
    expatTakeaway: 'Check progress solely through glass with oven lights—Wait until tall hollow golden walls form.',
    relatedRecipeSlugs: ['yorkshire-pudding', 'toad-in-the-hole', 'roast-beef-yorkshire'],
  },
  {
    slug: 'hot-water-crust-pastry',
    termEn: 'Hand-Raised Hot-Water Crust',
    termLocal: 'Melton Mowbray Lard Dough',
    category: 'gravies-and-pastry',
    pronunciationEn: '[hot WAW-ter krust]',
    definition:
      'Pouring boiling pork lard and water directly into strong flour to melt gluten into an elastic, sculptable pastry jacket hand-raised around a jar without any pie tin for freestanding Melton Mowbray pork pies.',
    expatTakeaway: 'Work swiftly while dough remains comfortably warm—chilling before shaping locks it rigid.',
    relatedRecipeSlugs: ['pork-pie'],
  },
  {
    slug: 'cold-pie-filling-rule',
    termEn: 'Cool Filling Before Lidding Pie Rule',
    termLocal: 'Preventing Soggy Shortcrust Lids',
    category: 'gravies-and-pastry',
    pronunciationEn: '[kohld FIL-ing]',
    definition:
      'Letting braised Steak & Ale, Chicken & Mushroom, or Cheese & Onion pie fillings cool completely to room temperature before covering with shortcrust or puff pastry so escaping steam never melts pastry butter layers.',
    expatTakeaway: 'Always leave 20–40 minutes passive cooling inside pie prep workflows for crisp laminated puff crusts.',
    relatedRecipeSlugs: ['steak-ale-pie', 'steak-kidney-pie', 'chicken-mushroom-pie', 'cheese-onion-pie'],
  },
  {
    slug: 'rope-crimped-pasty',
    termEn: 'Miner’s Handle Pasty Crimp',
    termLocal: 'Side-Crimped Cornish Pastry Rim',
    category: 'gravies-and-pastry',
    pronunciationEn: '[MAY-nerz krimp]',
    definition:
      'Folding rolled 22 cm strong-flour pastry discs in half over raw beef skirt, swede, and potato and twisting a sturdy rolled seam down the side crust—leaving a safe clean handle for tin-miners’ hands.',
    expatTakeaway: 'Authentic Cornish crimps always curve along the side perimeter, never across the top ridge.',
    relatedRecipeSlugs: ['cornish-pasty'],
  },
  {
    slug: 'bread-sauce-clove-infusion',
    termEn: 'Medieval Onion & Clove Bread Sauce',
    termLocal: 'Infused Breadcrumb Milk Sauce',
    category: 'gravies-and-pastry',
    pronunciationEn: '[bred saws]',
    definition:
      'Steeping a whole peeled onion studded with whole cloves and bay leaves inside warm milk for 30 minutes off-heat before straining and whisking fresh white breadcrumbs until thick and velvet beside roast poultry.',
    expatTakeaway: 'Use fresh crustless white bloomer crumbs—dried crisp panko never produces the same spoon-soft texture.',
    relatedRecipeSlugs: ['bread-sauce', 'roast-chicken-bread-sauce'],
  },
  {
    slug: 'mushroom-ketchup',
    termEn: 'Traditional Fermented Mushroom Ketchup',
    termLocal: 'Georgian English Umami Essence',
    category: 'gravies-and-pastry',
    pronunciationEn: '[MUSH-room KETCH-up]',
    definition:
      'Concentrated Georgian English table condiment extracted by salting chopped chestnut mushrooms overnight, simmering dark juice with cider vinegar, shallots, ginger, and allspice before straining thin as soy-free umami.',
    expatTakeaway: 'Keep Geo Watkins Mushroom Ketchup or homemade batch beside sausages, mushrooms, and dark ale gravy.',
    relatedRecipeSlugs: ['bangers-and-mash', 'onion-gravy', 'steak-ale-pie'],
  },
  {
    slug: 'worcestershire-tamarind',
    termEn: 'Aged Worcestershire Sauce Splash',
    termLocal: 'Anchovy & Tamarind Gravy Lift',
    category: 'gravies-and-pastry',
    pronunciationEn: '[WUS-ter-sher saws]',
    definition:
      'Fermented Worcester pantry staple pairing malt vinegar, tamarind, garlic, and cured anchovy to sharpen richness across savoury onion gravy, Welsh rarebit, minced pies, and steak & kidney.',
    expatTakeaway: 'Use genuine fermented Lea & Perrins brewed in malt vinegar rather than quick unfermented substitutes.',
    relatedRecipeSlugs: ['onion-gravy', 'welsh-rarebit', 'cottage-pie', 'shepherds-pie'],
  },
  {
    slug: 'marmite-umami-spoon',
    termEn: 'Yeast-Extract (Marmite) Stock Booster',
    termLocal: 'Plant-Friendly Umami Base',
    category: 'gravies-and-pastry',
    pronunciationEn: '[MAHR-myt]',
    definition:
      'Concentrated brewer’s yeast paste dissolved by the half-teaspoon into cottage pie or vegetarian bangers onion gravy to supply roasted-beef amino depth with zero meat broth.',
    expatTakeaway: 'Start strictly at ½ tsp per 500 ml sauce so yeasty salt complements rather than dominates onion caramelisation.',
    relatedRecipeSlugs: ['cottage-pie', 'onion-gravy'],
  },
  {
    slug: 'bechamel-mustard-mornay',
    termEn: 'English Mustard Cheddar Sauce',
    termLocal: 'Cauliflower Cheese Base',
    category: 'gravies-and-pastry',
    pronunciationEn: '[BAY-shuh-mel]',
    definition:
      'Simmered white flour-butter roux whisked smooth with warm whole milk, sharpened off-heat with grated vintage cheddar, fresh nutmeg, and fiery English mustard powder before grilling blistered.',
    expatTakeaway: 'Melt cheddar OFF the boil—boiling cheese turns grain-stringy and splits fat.',
    relatedRecipeSlugs: ['cauliflower-cheese', 'welsh-rarebit', 'fish-pie'],
  },

  // 4. Pub Classics, Larder & UK FSA (13)
  {
    slug: 'uk-fsa-75c-rule',
    termEn: 'UK FSA 75 °C (167 °F) Core Safety Rule',
    termLocal: 'Calibrated Probe Thermal Floor',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[ef-es-AY sev-uhn-tee fyv]',
    definition:
      'Official UK Food Standards Agency guideline requiring minced pork sausages, meat puddings, poultry joints, and reheated leftovers to reach at least 75 °C for 30 seconds (or 70 °C for 2 full minutes) with clear juices and zero pinkness.',
    expatTakeaway: 'Always verify thick Cumberland coils and baked Toad sausages in the dead centre rather than judging skin colour.',
    relatedRecipeSlugs: ['bangers-and-mash', 'toad-in-the-hole', 'roast-chicken-bread-sauce', 'sausage-casserole'],
  },
  {
    slug: 'fsa-70c-offal-rule',
    termEn: 'UK FSA 70 °C / 2-Minute Liver & Pâté Standard',
    termLocal: 'Zero-Pink Offal Safety Endpoint',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[sev-uhn-tee for too min-its]',
    definition:
      'Public-health benchmark for calves’ liver and chicken liver pâté demanding the thickest centre reaches 70 °C and holds there for 2 minutes by clean probe—never timed sear duration or pink visual cues.',
    expatTakeaway: 'Check multiple thick liver pieces away from pan heat rather than searing by stopwatch.',
    relatedRecipeSlugs: ['liver-onions-bacon', 'chicken-liver-pate'],
  },
  {
    slug: 'goose-four-point-probe',
    termEn: 'Roast Goose Four-Point Thermometer Check',
    termLocal: 'UK FSA / Stuffing 74 °C Verification',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[for poynt prohb]',
    definition:
      'Probing stuffed roast goose BEFORE the 30-minute resting window across all four thermal zones—thickest breast, innermost thigh, wing crease, and exact stuffing centre—until every spot hits >=74 °C (165 °F).',
    expatTakeaway: 'Never rest poultry before probing the cold-lagging stuffing core.',
    relatedRecipeSlugs: ['roast-goose'],
  },
  {
    slug: 'lamb-70c-pierced-rule',
    termEn: 'Studded Lamb Roast 70 °C / 2-Min Check',
    termLocal: 'Non-Surface Pierced Joint Safety',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[peerst lam]',
    definition:
      'Piercing whole leg of lamb deeply to insert garlic slivers and rosemary pushes surface flora inward, requiring the thickest inner muscle away from bone to hold >=70 °C for 2 minutes rather than unmeasured timing.',
    expatTakeaway: 'Wait until multiple internal readings hit 70 °C before lifting out onto foil for 20-minute carryover rest.',
    relatedRecipeSlugs: ['roast-lamb-mint'],
  },
  {
    slug: 'four-scale-uk-oven',
    termEn: '4-Scale UK Oven Conversion (°C / °F / Fan / Gas Mark)',
    termLocal: 'British Stove Calibration',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[gas mark]',
    definition:
      'Translating British recipes cleanly across Gas Mark tiers (1–9), conventional electric °C, fan-assisted °C (-20 °C reduction for fan blowers), and US Fahrenheit so batters and roasts bake evenly in any kitchen.',
    expatTakeaway: 'Drop conventional recipes by 20 °C (35 °F) whenever running a Fan/Convection oven setting.',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'yorkshire-pudding', 'victoria-sponge', 'scones-clotted-cream'],
  },
  {
    slug: 'marrowfat-bicarb-soak',
    termEn: 'Bicarbonate-Soaked Marrowfat Peas',
    termLocal: 'Authentic Chippy Mushy Peas',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[MA-roh-fat peez]',
    definition:
      'Large field-dried green peas soaked 12 hours in cold water with 1 tsp bicarbonate of soda to soften tough cellulose skins so simmering collapses them effortlessly into creamy northern pub mushy peas.',
    expatTakeaway: 'Drain and rinse soaked bicarbonate water thoroughly before fresh-water simmering for clean savoury pea flavour.',
    relatedRecipeSlugs: ['mushy-peas', 'fish-and-chips', 'cheese-onion-pie'],
  },
  {
    slug: 'braised-red-cabbage',
    termEn: 'Sweet-Sour Spiced Red Cabbage',
    termLocal: 'Pub Roast & Sausage Acid Cut',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[brayzd red KAB-ij]',
    definition:
      'Thinly shredded red cabbage slow-braised with tart Bramley apples, red wine vinegar, brown sugar, cloves, and cinnamon until silky—cutting rich pork sausage and fatty gravy with crisp berry acidity.',
    expatTakeaway: 'Reheat chilled red cabbage once gently 24 hours later; flavours deepen markedly overnight.',
    relatedRecipeSlugs: ['braised-red-cabbage', 'toad-in-the-hole'],
  },
  {
    slug: 'piccalilli-mustard-pickle',
    termEn: 'Crunchy Mustard Piccalilli',
    termLocal: 'Turmeric & Malt-Vinegar Pub Preserve',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[pik-uh-LIL-ee]',
    definition:
      'Anglo-Indian British pub pickle suspended in thick glossy yellow turmeric, dry mustard, flour, and malt vinegar sauce alongside crunchy cauliflower, green beans, and pearl onions.',
    expatTakeaway: 'Brine crunchy vegetables in salted water overnight so they keep snappy bite weeks after jarring.',
    relatedRecipeSlugs: ['piccalilli', 'scotch-egg', 'ploughmans-lunch', 'pork-pie'],
  },
  {
    slug: 'malty-english-bitter',
    termEn: 'Low-Hop English Bitter & Mild in Gravy',
    termLocal: 'Braises & Onion Jus Ale Choice',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[BIT-er ayl]',
    definition:
      'Traditional amber English cask-style ale (low citrus/pine bitterness, toasted caramel malt notes) ideal for slow-reducing Steak & Ale Pie gravies and onion reductions.',
    expatTakeaway: 'Avoid heavily dry-hopped IPA craft beers when reducing sauces—hop iso-alpha acids turn harshly bitter.',
    relatedRecipeSlugs: ['steak-ale-pie', 'beef-ale-casserole', 'welsh-rarebit', 'onion-gravy'],
  },
  {
    slug: 'malt-vinegar-sarsons',
    termEn: 'Brewed Barley Malt Vinegar',
    termLocal: 'Chippy, Pie & Mushy Pea Acid',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[mawlt VIN-ih-ger]',
    definition:
      'Amber vinegar brewed from malted barley mash giving fish & chips, pickled onions, East End liquor, and northern pies an unmistakable nutty sharpness impossible to match with white vinegar.',
    expatTakeaway: 'Check bottle labels abroad: choose genuine brewed barley malt vinegar rather than spirit-coloured "non-brewed condiment".',
    relatedRecipeSlugs: ['fish-and-chips', 'mushy-peas', 'pie-and-mash', 'piccalilli'],
  },
  {
    slug: 'clotted-cream-scald',
    termEn: 'Cornish & Devon Clotted Cream',
    termLocal: '55%+ Fat Scalded Teatime Cream',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[KLOT-id kreem]',
    definition:
      'Traditional West Country dairy spread made by gently heating full-fat unhomogenised cream until golden crusted skin rises, delivering rich nutty spreadability over warm scones alongside strawberry jam.',
    expatTakeaway: 'Whisk 50/50 mascarpone and lightly whipped chilled double cream for emergency scone table spread outside the UK.',
    relatedRecipeSlugs: ['scones-clotted-cream', 'dorset-apple-cake', 'summer-pudding'],
  },
  {
    slug: 'real-egg-custard',
    termEn: 'Crème Anglaise / Real Pouring Egg Custard',
    termLocal: 'Proper Pudding Companion',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[KUS-terd]',
    definition:
      'Gentle stovetop emulsion of whole milk, egg yolks, sugar, and vanilla stirred strictly below 82 °C until velvety enough to coat a wooden spoon beside steamed suet puds and apple crumble.',
    expatTakeaway: 'Lift off heat immediately before simmering, or keep an emergency splash of cold milk handy to rescue overheating.',
    relatedRecipeSlugs: ['sticky-toffee-pudding', 'spotted-dick', 'jam-roly-poly', 'apple-crumble', 'trifle'],
  },
  {
    slug: 'british-lion-mark-eggs',
    termEn: 'British Lion Mark Egg Guidance (UK FSA)',
    termLocal: 'Soft-Yolk & Scotch Egg Safety',
    category: 'pub-culture-and-fsa',
    pronunciationEn: '[LY-uhn mark eg]',
    definition:
      'UK Food Standards Agency salmonella vaccination scheme certifying stamped British Lion eggs safe to enjoy with runny yolks (such as crispy fried eggs and warm Scotch eggs) even for vulnerable groups.',
    expatTakeaway: 'Outside UK Lion certification, use pasteurised shell eggs for jammy Scotch egg centres served to pregnant or immunocompromised diners.',
    relatedRecipeSlugs: ['scotch-egg', 'full-english-breakfast', 'smoked-haddock-poached-egg', 'egg-custard-tart'],
  },
];
