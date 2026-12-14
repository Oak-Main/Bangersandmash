// Eight US/Global Expat British Butcher, Potato Cultivar & Gastropub Pantry Counter Spec Cards (v2.2.0-gm).

export const BUTCHER_AND_MARKET_SPECS = [
  {
    key: 'cumberland-pgi-coil',
    kind: 'Butcher Counter Spec',
    ukName: 'Traditional Cumberland Sausage (PGI)',
    specCode: '>=80% Coarse-Cut Pork Collar & Belly · Rusk · Hog Casing Coil',
    counterRequestTitle: 'Uncured Coarse-Chopped Pork Sausage in Unlinked Natural Hog Casing',
    criticalSpec:
      'Ask for >=80% coarsely chopped (not fine-emulsified) pork shoulder/collar with ~20% belly fat, 10% traditional biscuit rusk binder, cracked black and white pepper, nutmeg, mace, cayenne, and sage, spun in a continuous coiled natural hog casing.',
    weightOrPackTarget: '450–600 g (1–1.3 lb) continuous coil or 6–8 thick bangers',
    prepAndThermalRule:
      'Start in a cold or barely warm cast-iron pan (150–160 °C / 300–320 °F) with never-pricked casings for 16–20 min; probe 75 °C (167 °F) for 30s (or 70 °C / 2 min) and rest 5 minutes off the heat before serving.',
    avoidLabel:
      'Avoid finely emulsified hot-dog pork paste, collagen casings (split violently), and sweet American maple or fennel Italian links.',
    counterScript:
      'Could I have coarse-minced pork shoulder (~80% lean / 20% fat) seasoned simply with salt, cracked black pepper, mace, and bread rusk — stuffed loosely into natural hog casings (unlinked coil or 6–8 thick bangers), never sweet maple or Italian fennel?',
    relatedRecipeSlugs: ['bangers-and-mash', 'toad-in-the-hole', 'sausage-casserole', 'full-english-breakfast'],
  },
  {
    key: 'lincolnshire-sage-bangers',
    kind: 'Butcher Counter Spec',
    ukName: 'Lincolnshire Sage & Rusk Sausages',
    specCode: '75–85% Coarse Pork Shoulder · Rubbed Dalmatian Sage · Rusk',
    counterRequestTitle: 'Coarse Sage-Forward British Pork Breakfast & Pub Links',
    criticalSpec:
      'Built on coarse-ground pork shoulder and belly (~20% fat) lifted by generous dried/fresh rubbed sage, white pepper, and traditional British pinhead biscuit rusk so gravy and meat juices bind inside the casing.',
    weightOrPackTarget: '450–500 g (1 lb) · 8 thick pub links',
    prepAndThermalRule:
      'Render slowly at 150–160 °C (300–320 °F) turning every 3 minutes without pricking; rest 5 minutes off the pan once core hits 75 °C (167 °F).',
    avoidLabel:
      'Avoid sweet maple links or rosemary-garlic continental sausages that overpower pub onion gravy.',
    counterScript:
      'Do you make coarse-ground pork breakfast bangers seasoned predominantly with sage, white pepper, and breadcrumb binder in natural pork casings — unsweetened without maple syrup?',
    relatedRecipeSlugs: ['bangers-and-mash', 'toad-in-the-hole', 'sausage-casserole', 'roast-goose'],
  },
  {
    key: 'maris-piper-king-edward',
    kind: 'Produce & Mash Physics Spec',
    ukName: 'Maris Piper / King Edward Floury Potatoes',
    specCode: 'High Dry-Matter (~21–23% Starch) · White/Cream Flesh · Thin Skin',
    counterRequestTitle: 'High-Starch Floury Potatoes (UK Maris Piper / US Russet + Yukon Blend)',
    criticalSpec:
      'Pub mash, dripping roasties, and crisp bubble-and-squeak demand high-dry-matter floury potatoes that fluff dry after draining. Abroad, blend 65% Russet Burbank (fluff) + 35% Yukon Gold (buttery gold finish) or select Sebago/Agria.',
    weightOrPackTarget: '1.0–1.5 kg (2.2–3.3 lb) even-sized medium tubers',
    prepAndThermalRule:
      'Start in COLD 1.2% salted water (12 g salt per litre), simmer 16–18 min until knife-tender, drain and STEAM DRY in hot pan 4 full minutes before ricing—add cold diced butter BEFORE warm whole milk.',
    avoidLabel:
      'Avoid waxy new/salad potatoes (Charlotte, Red Bliss) for mash—heavy whipping breaks fragile cell walls into glue.',
    counterScript:
      'For high-starch floury mash and dripping roasties: Maris Piper or King Edward in the UK, or US Russet Burbank blended 2:1 with Yukon Gold (avoid waxy red or small boiling potatoes).',
    relatedRecipeSlugs: ['bangers-and-mash', 'roast-potatoes', 'shepherds-pie', 'cottage-pie'],
  },
  {
    key: 'beef-dripping-roasting',
    kind: 'Butcher & Larder Spec',
    ukName: 'Clarified Beef Dripping & Shredded Suet',
    specCode: 'Rendered Kidney-Knob Suet / Roast Beef Dripping · 220 °C Smoke Point',
    counterRequestTitle: 'Pure Rendered Beef Tallow / Dripping & Shredded Beef Kidney Suet',
    criticalSpec:
      'Traditional Yorkshire puddings, Toad-in-the-Hole, chippy chips, and Sunday roast potatoes rely on pure clarified beef dripping for its 220 °C+ flash heat and crisp crust. Steamed puddings use dry-grated beef kidney suet (Atora).',
    weightOrPackTarget: '250–500 g tub pure rendered tallow / 200 g shredded suet',
    prepAndThermalRule:
      'Preheat tin with dripping at 220–230 °C (425–445 °F) for 8–10 minutes until shimmering before batter hits; keep suet cold until grating.',
    avoidLabel: 'Avoid salted beef stock cubes dissolved in butter or soft vegetable shortening.',
    counterScript:
      'Do you carry unseasoned rendered beef tallow / dripping for Yorkshire puddings and roasting, or dry-shredded kidney suet at the butcher counter?',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'yorkshire-pudding', 'toad-in-the-hole', 'steak-kidney-pudding'],
  },
  {
    key: 'sirloin-braising-skirt',
    kind: 'Butcher Counter Spec',
    ukName: 'Dry-Aged Sirloin Roast, Braising Chuck & Beef Skirt',
    specCode: 'UK Forequarter Chuck / Flat-Iron Skirt · 21–28 Day Dry-Aged Wing Rib',
    counterRequestTitle: 'Bone-In Wing Rib / Sirloin Roast, Marble Chuck Blade & Hangar/Skirt',
    criticalSpec:
      'Roast Beef & Yorkshire demands 21–28 day dry-aged bone-in wing rib or sirloin roast. Steak & Ale Pie demands collagen-rich UK featherblade / chuck steak (not lean round). Cornish Pasty demands raw diced skirt (chuck/flank abroad).',
    weightOrPackTarget: '1.8–2.0 kg roast / 900 g marbling chuck / 450 g skirt',
    prepAndThermalRule:
      'Temper beef roasts 1–2 hrs before blasting at 240 °C, probe 50–52 °C (medium-rare) or 63 °C USDA safe pull, and ALWAYS rest 30–40 min under loose foil. Braise pie chuck 2+ hrs and chill filling before lidding.',
    avoidLabel: 'Avoid super-lean eye-round or topside for stews and pies (fibres chalk dry).',
    counterScript:
      'Could I have well-marbled beef chuck blade (collagen-rich for slow Steak & Ale braising) or raw skirt steak (for traditional Cornish pasties), and a bone-in dry-aged rib/sirloin roast?',
    relatedRecipeSlugs: ['roast-beef-yorkshire', 'steak-ale-pie', 'cornish-pasty', 'beef-ale-casserole'],
  },
  {
    key: 'bury-black-pudding-chub',
    kind: 'Butcher & Deli Spec',
    ukName: 'Bury Black Pudding & Traditional Pork Rusk',
    specCode: 'Whole 500 g Ring / Chub + Pinhead Biscuit Rusk',
    counterRequestTitle: 'Whole Black Pudding Ring (For Thick 2 cm Rounds) & Butcher Pinhead Rusk',
    criticalSpec:
      'Buy whole Bury or Stornoway black pudding rings chilled so you cut thick 1.5–2.0 cm medallions that sear crisp outside yet yield tender barley/oat grains within. Homemade bangers use coarse dry biscuit rusk to absorb meat juices.',
    weightOrPackTarget: '300–500 g whole chub / 250 g coarse rusk',
    prepAndThermalRule:
      'Sear cold-sliced rounds 3 min per side over medium-high heat in bacon/sausage fat until internal probe reaches UK FSA 75 °C (167 °F) for 30s.',
    avoidLabel: 'Avoid vacuum-packed <8 mm pre-sliced supermarket discs or raw rolled porridge oats inside sausages.',
    counterScript:
      'Do you stock whole black pudding chubs/rings (Bury, Stornoway, or Irish Clonakilty) and coarse-grade butcher sausage rusk?',
    relatedRecipeSlugs: ['full-english-breakfast', 'black-pudding-egg-toast', 'lancashire-hotpot', 'scotch-egg'],
  },
  {
    key: 'british-bitter-ale-malt',
    kind: 'Pub Larder & Gravy Spec',
    ukName: 'Dark English Bitter Ale, Malt Vinegar & Mushy Peas',
    specCode: 'Malty Traditional Bitter (Non-Citrus) + Marrowfat Peas + Barley Malt Vinegar',
    counterRequestTitle: 'Malty English Amber/Dark Ale, Dried Marrowfat Peas & Brewed Malt Vinegar',
    criticalSpec:
      'Pub onion gravy and Steak & Ale Pie require low-hop malty bitter, mild, or London porter—modern heavily hopped IPAs turn fiercely bitter when reduced by half. Chippy mushy peas require dried marrowfat peas + bicarb.',
    weightOrPackTarget: '500 ml bottle malty ale · 250 g dried marrowfat peas · Sarson’s malt vinegar',
    prepAndThermalRule:
      'Caramelise sliced onions 35–40 min before deglazing with ale so starches and maltose emulsify cleanly without burning; soak marrowfat peas 12 hrs.',
    avoidLabel: 'Never cook gravy with grapefruit-forward NEIPA/double-IPA craft beer or distilled white vinegar over chips.',
    counterScript:
      'Could you point me to malty low-IBU English ale/porter (such as Fuller’s London Pride, Samuel Smith Nut Brown, or Guinness), brewed barley malt vinegar, and dried/tinned marrowfat peas?',
    relatedRecipeSlugs: ['steak-ale-pie', 'onion-gravy', 'bangers-and-mash', 'mushy-peas', 'fish-and-chips'],
  },
  {
    key: 'glamorgan-caerphilly-expat',
    kind: 'Dairy & Cheese Spec',
    ukName: 'Caerphilly, Lancashire & Mature Farmhouse Cheddar',
    specCode: 'Crumbly Lactic Curd Cheeses + Aged Clothbound Cheddar',
    counterRequestTitle: 'Crumbly Caerphilly / Lancashire (Or Aged Gouda/Feta Blend) & Clothbound Cheddar',
    criticalSpec:
      'Traditional Cheese & Onion Pie relies on tangy, crumbly Tasty Lancashire (or farmhouse cheddar) while Welsh rarebit demands sharp aged Cheddar. Where Caerphilly is unavailable abroad, substitute young crumbly farmhouse Wensleydale or un-brined goat-cow Toma.',
    weightOrPackTarget: '250–300 g clothbound wedge',
    prepAndThermalRule:
      'Grate cold cheese directly into warm (off-boil) ale roux so proteins emulsify silky for rarebit instead of splitting greasy.',
    avoidLabel: 'Avoid pre-shredded bagged cheddar coated in anti-caking potato starch for cheese sauce or rarebit.',
    counterScript:
      'I’m looking for authentic block clothbound English Cheddar, crumbly Lancashire or Wensleydale — whole blocks without anti-caking cellulose.',
    relatedRecipeSlugs: ['welsh-rarebit', 'cheese-onion-pie', 'cauliflower-cheese', 'ploughmans-lunch'],
  },
];

export const BUTCHER_SPEC_BY_KEY = new Map(BUTCHER_AND_MARKET_SPECS.map((s) => [s.key, s]));
