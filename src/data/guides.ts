// Canonical Courses, 9 Preserved Legacy Collections, 6 Regional British Sausage/Pub Traditions,
// Regional Pub Plate Blueprints, Potato Cultivar Physics Data & Sausage-Gravy Pairing Tables (v2.2.0-gm).

export const COURSE_HUBS = [
  {
    slug: 'classic-bangers-and-regional-sausages',
    titleEn: 'Classic Bangers & Regional Sausages',
    titleRegional: 'Cumberland, Lincolnshire & Whole-Pan Searing',
    eyebrow: 'Course 01 · Never-Prick Casing Physics',
    summary:
      'Traditional Cumberland, Lincolnshire, breakfast, slow-braised, and Scotch-egg sausage mastery governed by cold-pan slow fat rendering, mandatory 75 °C (167 °F) UK FSA core verification, and a 5-minute resting window.',
    ogSlug: 'course-bangers',
  },
  {
    slug: 'potato-mash-architectures',
    titleEn: 'Potato Mash Architectures & Crisps',
    titleRegional: 'Pomme Purée, Champ, Colcannon, Roasties & Bubble',
    eyebrow: 'Course 02 · High-Starch Dry-Steam Craft',
    summary:
      'Velvet butter-emulsified Maris Piper and King Edward mash, 4-minute steam-dry protocol, ricing physics, crisp beef-dripping Sunday roast potatoes, bubble-and-squeak, and double-cooked chippy chips.',
    ogSlug: 'course-mash',
  },
  {
    slug: 'onion-gravies-ale-jus-and-liquor',
    titleEn: 'Onion Gravies, Ale Jus & Parsley Liquor',
    titleRegional: '35-Minute Maillard Reductions & Heritage Sauces',
    eyebrow: 'Course 03 · Emulsion, Bone Stock & Ale',
    summary:
      'Deep amber caramelised onion gravy, malty bitter ale reductions, East End parsley liquor, clove-studded medieval bread sauce, mint sauce, horseradish cream, and homemade breakfast condiments.',
    ogSlug: 'course-gravy',
  },
  {
    slug: 'toad-in-the-hole-bakes-and-pies',
    titleEn: 'Toad-in-the-Hole, Bakes, Roasts & Pies',
    titleRegional: 'Smoking Dripping, Hot-Water Crust, Suet & Sunday Roasts',
    eyebrow: 'Course 04 · Two-Clock Oven & Pastry Discipline',
    summary:
      'Rested Yorkshire batter rising tall in 220 °C smoking beef dripping around butcher bangers, Steak & Ale pie, Cornish pasties, hand-raised Melton Mowbray pork pies, Shepherd’s & Cottage pie, and Sunday roasts.',
    ogSlug: 'course-pies',
  },
  {
    slug: 'pub-sides-peas-and-pickles',
    titleEn: 'Pub Sides, Seafood, Soups & Pickles',
    titleRegional: 'Mushy Peas, Red Cabbage, Coastal Plates & Starters',
    eyebrow: 'Course 05 · Acid Cuts & Warming Bowls',
    summary:
      'Overnight-soaked northern mushy peas, braised red cabbage with Bramley apple, piccalilli, cauliflower cheese, coastal kippers, potted shrimps, Welsh rarebit, and measured-temp chicken liver pâté.',
    ogSlug: 'course-sides',
  },
  {
    slug: 'puddings-and-pint-side-desserts',
    titleEn: 'Puddings, Teatime Bakes & Pint-Side Desserts',
    titleRegional: 'Steamed Suet, Sticky Toffee, Victoria Sponge & Scones',
    eyebrow: 'Course 06 · Baking, Fruit & Real Custard',
    summary:
      'Lake District sticky toffee pudding, steamed spotted dick and jam roly-poly with real egg custard, Yorkshire parkin, Treacle Tart, Victoria sponge, Bakewell tart, scones, and flaming Christmas pudding.',
    ogSlug: 'course-puddings',
  },
];

export const LEGACY_COLLECTIONS = [
  { id: 'breakfast', label: 'Breakfast & Brunch', strap: 'Fry-ups, kippers and griddle cakes', canonicalCourse: 'classic-bangers-and-regional-sausages' },
  { id: 'roasts', label: 'The Sunday Roast', strap: 'Roast joints, Yorkshires and all the trimmings', canonicalCourse: 'toad-in-the-hole-bakes-and-pies' },
  { id: 'pies', label: 'Pies & Savoury Puddings', strap: 'Suet crusts, pasties and proper pies', canonicalCourse: 'toad-in-the-hole-bakes-and-pies' },
  { id: 'pub', label: 'Pub Classics', strap: 'Gastropub and coaching-inn favourites', canonicalCourse: 'classic-bangers-and-regional-sausages' },
  { id: 'seafood', label: 'Fish & Seafood', strap: 'From Dover sole to jellied eels', canonicalCourse: 'pub-sides-peas-and-pickles' },
  { id: 'soups', label: 'Soups & Starters', strap: 'Warming bowls and heritage starters', canonicalCourse: 'pub-sides-peas-and-pickles' },
  { id: 'sides', label: 'Sides & Sauces', strap: 'Roasties, bread sauce, gravy and mushy peas', canonicalCourse: 'onion-gravies-ale-jus-and-liquor' },
  { id: 'baking', label: 'Baking & Afternoon Tea', strap: 'Sponges, scones and tea-time bakes', canonicalCourse: 'puddings-and-pint-side-desserts' },
  { id: 'desserts', label: 'Puddings & Desserts', strap: 'Sticky, steamed, spiced and trifled', canonicalCourse: 'puddings-and-pint-side-desserts' },
];

export const REGION_HUBS = [
  {
    slug: 'cumbria-and-northern-fells',
    title: 'Cumbria & Northern Fells',
    shortLabel: 'CUMBRIA & NORTH',
    territory: 'Cumbria, Lancashire, Yorkshire & Northumberland',
    signatureAnchor: 'Cumberland PGI Spiral, Lancashire Hotpot, Bury Black Pudding, Yorkshire Pudding & Sticky Toffee Pudding',
    summary:
      'Defined by coarse black-pepper Cumberland coils, pearl-barley black pudding, towering Yorkshire puddings cooked in smoking beef dripping, northern mushy peas, and Cartmel toffee.',
  },
  {
    slug: 'lincolnshire-and-midlands',
    title: 'Lincolnshire & Midlands',
    shortLabel: 'MIDLANDS & LINCS',
    territory: 'Lincolnshire, Derbyshire, Leicestershire & Staffordshire',
    signatureAnchor: 'Lincolnshire Sage Sausages, Melton Mowbray Pork Pie, Bakewell Tart, Staffordshire Oatcakes & Crumpets',
    summary:
      'Rooted in sage-perfumed Lincolnshire pork bangers bound with pinhead rusk, hand-raised hot-water crust Melton Mowbray pork pies, griddled yeast crumpets, Potteries oatcakes, and Bakewell frangipane.',
  },
  {
    slug: 'east-anglia-and-newmarket',
    title: 'East Anglia & Newmarket',
    shortLabel: 'EAST ANGLIA & COAST',
    territory: 'Suffolk, Norfolk & Coastal Channels',
    signatureAnchor: 'Newmarket Spice Sausages, Cromer Dressed Crab, Fish & Chips, Smoked Haddock Kedgeree',
    summary:
      'Anchored around coastal flatfish, sweet Cromer crab, brisk smoked haddock breakfasts, Newmarket herb-spiced pork sausages, crisp dripping chips, and seaside vinegar condiments.',
  },
  {
    slug: 'west-country-and-gloucester',
    title: 'West Country & Gloucester',
    shortLabel: 'WEST COUNTRY',
    territory: 'Cornwall, Devon, Dorset, Somerset & Wiltshire',
    signatureAnchor: 'Cornish Pasty (PGI), Clotted Cream Scones, Dorset Apple Cake, Wiltshire Lardy Cake & Cider Gravy',
    summary:
      'Rich in cider-braised pork and orchard fruit sauces, crimped raw-filled Cornish pasties, crisp crackling pork shoulders, clotted cream scones, and orchard cakes.',
  },
  {
    slug: 'scotland-and-borders',
    title: 'Scotland, Wales & Borders',
    shortLabel: 'BORDERS & CELTIC',
    territory: 'Borders, Glasgow, Craster Coast & Wales Border',
    signatureAnchor: 'Chicken Tikka Masala, Roast Leg of Lamb with Mint Sauce, Welsh Rarebit, Smoked Haddock Poached Eggs & Oatmeal Porridge',
    summary:
      'Spans Borders ale rarebit, coastal smoked haddock and Craster kippers, rosemary-studded roast lamb with sharp mint sauce, pinhead oatmeal porridge, and Glasgow curry-house classics.',
  },
  {
    slug: 'london-pie-mash-and-pub-classics',
    title: 'London Pie, Mash & Pub Classics',
    shortLabel: 'LONDON & PUBS',
    territory: 'East London, Westminster & Coaching Inns Across England',
    signatureAnchor: 'Bangers & Mash with Onion Gravy, East End Pie, Mash & Liquor, Steak & Ale Pie, Scotch Eggs & Roast Beef',
    summary:
      'The flagship home of pub-counter classics: uncasing-intact bangers on silky riced Maris Piper mash, 35-minute caramelised onion gravy, vivid green parsley liquor, Steak & Ale pie, Fortnum Scotch eggs, and Sunday roast beef.',
  },
];

export const REGIONAL_BLUEPRINTS = [
  {
    slug: 'friday-gastropub-bangers-and-mash',
    title: 'Friday Gastropub Bangers, Riced Mash & 35-Min Onion Gravy',
    region: 'london-pie-mash-and-pub-classics',
    serves: '4 diners',
    leadTime: 'Start 55 min before table time',
    summary: 'Synchronises slow caramelised onion gravy, cold-pan unpricked Cumberland sausages, 4-minute steam-dried riced Maris Piper mash, and crisp buttered peas.',
    recipeSlugs: ['bangers-and-mash', 'onion-gravy', 'mushy-peas'],
    milestones: [
      { offsetMin: -55, task: 'Peel & cut 1 kg Maris Piper potatoes evenly; place onions in 40 g butter + tsp sugar on low flame to begin 25–30 min deep amber caramelisation.' },
      { offsetMin: -30, task: 'Submerge potatoes in cold 1.2% salted water; lay 8 thick Cumberland or Lincolnshire sausages into a cold 30 cm cast-iron pan with a smear of dripping.' },
      { offsetMin: -25, task: 'Bring potatoes to a gentle boil (16–18 min until knife-tender). Turn heat under sausages to medium-low (150–160 °C); never prick casings.' },
      { offsetMin: -12, task: 'Stir flour into caramelised onions, cook 1 min, then whisk in 500 ml hot beef stock, dark ale/vinegar, and thyme for the glossy gravy simmer.' },
      { offsetMin: -8, task: 'Drain potatoes thoroughly, return to hot dry pot off flame and steam-dry 4 FULL minutes until chalky; warm 100 ml milk gently.' },
      { offsetMin: -5, task: 'Verify sausages hit UK FSA 75 °C (167 °F) for 30s and lift onto a warm platter to REST 5 minutes while juices redistribute.' },
      { offsetMin: -4, task: 'Rice potatoes straight into pan, fold cold diced butter in first until glossy, then whip in warm milk and sea salt; fold resting sausage pan drippings into gravy.' },
      { offsetMin: 0, task: 'Plate hot onto pre-warmed dishes: swoosh riced mash, lean 2–3 rested sausages proudly, flood with onion gravy, and ladle buttered peas alongside.' },
    ],
  },
  {
    slug: 'sunday-roast-beef-and-yorkshire-table',
    title: 'Two-Clock Sunday Roast Beef, Dripping Yorkshires & Gravy Table',
    region: 'cumbria-and-northern-fells',
    serves: '6 diners',
    leadTime: 'Start 3 hr before table time (includes 1 hr temper & 35 min rest)',
    summary: 'Uses the mandatory 35-minute beef resting period so smoking-hot beef-dripping Yorkshire puddings, crisp roasties, and roasting-tin gravy finish simultaneously.',
    recipeSlugs: ['roast-beef-yorkshire', 'roast-potatoes', 'yorkshire-pudding', 'cauliflower-cheese'],
    milestones: [
      { offsetMin: -180, task: 'Pull 1.8–2.0 kg dry-aged sirloin roast from fridge to temper; dry-brine with flaky salt; whisk 140g/4-egg/200ml Yorkshire batter and rest hydrated.' },
      { offsetMin: -120, task: 'Blast roast at 240 °C / Fan 220 °C / Gas 9 for 20 min, then moderate to 180 °C / Fan 160 °C / Gas 4 with halved gravy onions around the tin.' },
      { offsetMin: -80, task: 'Parboil Maris Piper roast potatoes 8 min, drain and steam-dry 3 min, rattle rough with flour, and slide into smoking dripping tray.' },
      { offsetMin: -40, task: 'Probe beef muscle centre (50–52 °C medium-rare or 63 °C USDA minimum); pull out, tent LOOSELY with foil + tea towel for mandatory 35–40 min rest.' },
      { offsetMin: -32, task: 'Crank oven to 230 °C / Fan 210 °C / Gas 8; preheat beef dripping in Yorkshire tin 8 min until shimmering hot; bake cauliflower cheese in residual heat first if single-oven.' },
      { offsetMin: -24, task: 'Pour rested batter 2/3 full into smoking pudding tin and bake 20–24 min — DO NOT OPEN DOOR; build sandy-flour gravy in beef roasting tin on hob.' },
      { offsetMin: 0, task: 'Carve 1 cm thick roast slices across grain, add resting board juices to hot gravy, and rush towering Yorkshires onto warm plates immediately.' },
    ],
  },
  {
    slug: 'toad-in-the-hole-and-steamed-pud-supper',
    title: 'Autumn Toad-in-the-Hole, Braised Red Cabbage & Spotted Dick Night',
    region: 'lincolnshire-and-midlands',
    serves: '4 diners',
    leadTime: 'Start 2 hr before serving (steaming & batter rest included)',
    summary: 'Pairs crisp smoking-dripping Toad-in-the-Hole with slow braised red cabbage, dark bitter onion gravy, and real custard steamed pudding.',
    recipeSlugs: ['toad-in-the-hole', 'braised-red-cabbage', 'onion-gravy', 'spotted-dick'],
    milestones: [
      { offsetMin: -115, task: 'Wrap suet pudding log loosely in pleated buttered foil and set steaming on hob (90 min); put braised red cabbage in low oven or casserole.' },
      { offsetMin: -60, task: 'Whisk Toad batter (plain flour, eggs, milk, salt) smooth and leave to rest hydrated at room temperature for 30+ minutes.' },
      { offsetMin: -45, task: 'Preheat oven to 220 °C / Fan 200 °C / Gas 7; slice onions and begin 30-min caramelisation on hob.' },
      { offsetMin: -38, task: 'Brown 8 Lincolnshire sausages in 3 tbsp dripping in roasting tin for 10 min until dripping is smoking hot and sausages begin colouring.' },
      { offsetMin: -28, task: 'Pour rested batter swiftly around scorching sausages and bake 26–30 min without opening the oven door; finish ale/balsamic onion gravy.' },
      { offsetMin: 0, task: 'Probe sausages >= 75 °C, rest 3 min on trivet, carve crisp Yorkshire crags into squares with onion gravy and spiced cabbage; warm vanilla custard for pud.' },
    ],
  },
  {
    slug: 'pub-pie-mushy-peas-and-sticky-toffee',
    title: 'Coaching-Inn Steak & Ale Pie, Mash, Mushy Peas & Sticky Toffee Table',
    region: 'west-country-and-gloucester',
    serves: '6 diners',
    leadTime: 'Soak marrowfats & bake chilled pie filling cleanly (Day-Before Prep)',
    summary: 'Separates collagen braise cooling (mandatory for crisp shortcrust pastry) from effortless evening bake-off, riced mash, and warm Lake District sticky toffee.',
    recipeSlugs: ['steak-ale-pie', 'mushy-peas', 'sticky-toffee-pudding', 'cauliflower-cheese'],
    milestones: [
      { offsetMin: -720, task: 'Soak 250 g dried marrowfat peas overnight in cold water + bicarb; braise chuck beef in dark ale 2 hrs and cool completely so pie lid stays shatteringly crisp.' },
      { offsetMin: -60, task: 'Fill pie dish with cold meat gravy, lid with butter shortcrust, crimp, cut steam vent, and egg-glaze; soak dates & prep Sticky Toffee sponge tin.' },
      { offsetMin: -45, task: 'Bake Steak & Ale pie 35 min at 200 °C / Fan 180 °C / Gas 6; simmer soaked marrowfat peas 35 min until softly slumping.' },
      { offsetMin: -20, task: 'Boil peeled Maris Pipers in cold salted water; pull pie out of oven to REST 10 full minutes so molten gravy thickens inside crust.' },
      { offsetMin: -8, task: 'Steam-dry drained potatoes 4 min, pass through ricer, whip in cold butter + warm milk; slide Sticky Toffee sponge into still-hot oven for dessert.' },
      { offsetMin: 0, task: 'Serve deep crust triangles over riced mash beside buttered mushy peas; simmer warm toffee sauce during main course for dessert service.' },
    ],
  },
];

// Deterministic Potato Cultivar Mash Chemistry Data (shared by SSR widget, kitchen.js, and WebMCP Tool #3)
export const POTATO_CULTIVARS = {
  'maris-piper': {
    name: 'Maris Piper (UK Gold Standard)',
    starchProfile: 'High Dry-Matter Floury (~22%)',
    boilMinutes: 17,
    steamDryMinutes: 4,
    toolRule: 'Pass hot steam-dried cubes ONCE through a fine-mesh potato ricer (never blitz).',
  },
  'king-edward': {
    name: 'King Edward (UK Traditional Velvet)',
    starchProfile: 'Creamy Floury (~21.5%)',
    boilMinutes: 16,
    steamDryMinutes: 4,
    toolRule: 'Rice gently while piping hot; absorbs high butter percentage with snow-white fluff.',
  },
  'russet-yukon-blend': {
    name: 'US Expat Blend (65% Russet + 35% Yukon Gold)',
    starchProfile: 'Balanced Fluff + Buttery Structure',
    boilMinutes: 17,
    steamDryMinutes: 4,
    toolRule: 'Russets provide Maris Piper fluff while Yukon Gold keeps natural gold-cream gloss.',
  },
  'yukon-gold': {
    name: 'Yukon Gold / Desiree (Medium Starch)',
    starchProfile: 'Waxy-Floury Hybrid (~18%)',
    boilMinutes: 15,
    steamDryMinutes: 3,
    toolRule: 'Cut dairy liquid by 15% and fold with a wooden spoon after ricing—overworking turns stretchy.',
  },
};

export const MASH_STYLES = {
  'classic-pub': {
    label: 'Classic Pub Butter Mash',
    butterPct: 0.12, // 120g butter per kg
    dairyPct: 0.14,  // 140ml warm milk per kg
    finishNote: 'Beat cold diced unsalted butter in BEFORE pouring warmed whole milk; season with white pepper.',
  },
  'pomme-puree': {
    label: 'Gastropub Rich Pomme Purée (35% Butter)',
    butterPct: 0.35,
    dairyPct: 0.16,
    finishNote: 'Push riced mash through a fine drum sieve (tamis), fold cold diced Normandy/West Country butter over barely warm heat until satin-smooth.',
  },
  'mustard-horseradish': {
    label: 'Wholegrain Mustard & Horseradish Mash',
    butterPct: 0.12,
    dairyPct: 0.13,
    finishNote: 'Stir 1.5 tbsp wholegrain mustard + 1 tsp creamed horseradish + chopped chives per kg off-heat.',
  },
  'champ': {
    label: 'Ulster / Borders Scallion Champ',
    butterPct: 0.14,
    dairyPct: 0.18,
    finishNote: 'Infuse sliced spring onions directly into the simmering milk for 3 minutes before beating into riced mash.',
  },
  'colcannon': {
    label: 'Buttered Savoy Cabbage Colcannon',
    butterPct: 0.15,
    dairyPct: 0.14,
    finishNote: 'Wilt shredded Savoy cabbage + spring onions slowly in butter separately, then fold softly through hot mash.',
  },
  'dairy-free-olive': {
    label: 'Dairy-Free Roasted Garlic & Olive Oil Mash',
    butterPct: 0.10, // EVOO grams
    dairyPct: 0.14,  // hot potato cooking water
    finishNote: 'Use extra-virgin olive oil + reserved hot starchy potato water (100 ml/kg) and roasted garlic cloves.',
  },
};

export const SAUSAGE_GRAVY_PAIRS = {
  'cumberland-pgi': {
    name: 'Cumberland PGI Pork Coil',
    searMinutes: 18,
    searTempC: 155,
    searTempF: 310,
    restMinutes: 5,
    fsaRule: 'UK FSA: 75 °C (167 °F) for 30s or 70 °C (158 °F) for 2 min; never prick natural hog casings.',
    recommendedGravy: 'Dark Bitter Ale & 35-Minute Amber Onion Gravy',
    whyItWorks: 'Cracked black pepper, mace, and pork collar richness cut sharply against bitter roasted malts and balsamic-deglazed onion fond.',
  },
  'lincolnshire-sage': {
    name: 'Lincolnshire Sage Bangers',
    searMinutes: 17,
    searTempC: 155,
    searTempF: 310,
    restMinutes: 5,
    fsaRule: 'UK FSA: 75 °C (167 °F) for 30s; render slowly over medium-low cast iron so sage spice oils bloom cleanly.',
    recommendedGravy: 'Roasted Shallot, Sage & Warm Bone-Stock Gravy',
    whyItWorks: 'Dalmatian sage inside coarse biscuit rusk blooms harmoniously alongside rosemary-thyme beef stock without sweet sugar clash.',
  },
  'gloucester-apple': {
    name: 'West Country Gloucester Pork & Herb',
    searMinutes: 16,
    searTempC: 155,
    searTempF: 310,
    restMinutes: 5,
    fsaRule: 'UK FSA: 75 °C (167 °F) core probe; rest 5 min before plating over hot champ or colcannon.',
    recommendedGravy: 'Dry Somerset Cider & Wholegrain Mustard Onion Jus',
    whyItWorks: 'Crisp West Country cider acidity deglazes rich heritage-pork shoulder fat while wholegrain mustard echoes pub pickles.',
  },
  'newmarket-herb': {
    name: 'Newmarket East Anglian Spice Links',
    searMinutes: 16,
    searTempC: 160,
    searTempF: 320,
    restMinutes: 5,
    fsaRule: 'UK FSA: 75 °C (167 °F) core check; leave undisturbed 4 min per turn to blister evenly.',
    recommendedGravy: 'Mushroom Ketchup, Thyme & Red Onion Pub Gravy',
    whyItWorks: 'Nutmeg, white pepper, and parsley in Newmarket seasoning thrive under umami mushroom-ketchup beef gravy.',
  },
  'venison-game': {
    name: 'Wild Boar / Venison & Juniper Sausages',
    searMinutes: 14,
    searTempC: 150,
    searTempF: 300,
    restMinutes: 6,
    fsaRule: 'Lean game sausages tighten fast—gentle 150 °C sear + calibrated thermometer check to 75 °C + 6-min warm rest.',
    recommendedGravy: 'Redcurrant, Port & Caramelised Shallot Game Jus',
    whyItWorks: 'Tart redcurrant acidity and ruby port mirror rich juniper venison alongside celeriac-spiked Maris Piper purée.',
  },
  'glamorgan-veg': {
    name: 'Glamorgan Caerphilly, Leek & Breadcrumb Sausages',
    searMinutes: 10,
    searTempC: 175,
    searTempF: 350,
    restMinutes: 3,
    fsaRule: 'Vegetarian egg-bound breadcrumb cylinders sear golden at 175 °C until steaming 75 °C core; drain briefly 3 min.',
    recommendedGravy: 'Charred Leek, Mushroom & Marmite Vegetable Gravy',
    whyItWorks: 'Savoury Marmite and roasted mushroom liquor supply classic umami backbone without meat stock.',
  },
};
