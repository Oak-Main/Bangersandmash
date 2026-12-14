// Bespoke Gastropub-Precision Editorial Enrichment: Batch 1 (001 - 031)
// Zero AI-slop, 90-140w headnotes, structured sensory steps, UK FSA thermal parity, and 3-row rescue tables.

export const EDITORIAL_BATCH_1 = {
  'full-english-breakfast': {
    spoSummary:
      'A proper Full English breakfast cooks thick coarse-cut pork sausages slowly from a cool cast-iron pan to reach 75 °C (167 °F) without splitting their hog casings, crisps dry-cured back bacon alongside Bury black pudding, sears halved plum tomatoes in the rendered dripping, and finishes British Lion eggs last onto preheated 80 °C plates.',
    headnote:
      'Born in Victorian country houses and honed inside British transport cafés, the Full English succeeds on thermal sequence rather than kitchen speed. Thick Cumberland or Lincolnshire sausages must start in a gentle, unpricked cast-iron pan around 155 °C (310 °F) so pork collagen melts gradually inside intact hog casings until probing 75 °C (167 °F) for 30 seconds, followed by a brief warming rest. Dry-cured back bacon then enters without boiling out grey brine foam, while 2 cm Bury black pudding discs blister crusted edges without turning chalky. Seared tomatoes, sautéed mushrooms, crisp dripping-fried bread, and British Lion eggs cooked in the final two minutes land onto preheated plates together. Outside the UK, source unlinked coarse pork bangers with traditional biscuit rusk and ask for loin-and-belly back bacon instead of thin streaky slices.',
    steps: [
      { phaseTitle: 'Cool-Pan Sausage Render', instruction: 'Warm a heavy 30 cm frying pan with half the beef dripping over medium-low heat (155 °C / 310 °F). Lay in the unpricked sausages and roll gently for 14–16 minutes until evenly burnished and holding a 75 °C (167 °F) internal core temperature for 30 seconds.', timerMinutes: 15, sensoryCue: 'Skins turn taut chestnut bronze with clear sputtering fat rather than burst seam juice.' },
      { phaseTitle: 'Back Bacon & Black Pudding', instruction: 'Push the cooked sausages onto a warm platter inside an 80 °C (175 °F) oven for a 5-minute warming rest. Lay dry-cured back bacon rashers and 2 cm Bury black pudding rounds into the rendered pork dripping; fry 3 minutes per side before transferring to rest warm.', timerMinutes: 6, sensoryCue: 'Bacon fat turns lacy amber while black pudding surfaces crust crisp without drying inside.' },
      { phaseTitle: 'Tomatoes, Mushrooms & Beans', instruction: 'Set halved tomatoes cut-side down alongside whole chestnut or button mushrooms; sear undisturbed 4 minutes until caramelised while warming baked beans gently over low heat so their tomato liquor thickens rather than splits.', timerMinutes: 4, sensoryCue: 'Tomato cut faces blister deep red-brown and absorb toasted savoury pork fond.' },
      { phaseTitle: 'Fried Bread & Last-Minute Eggs', instruction: 'Crisp day-old white bread 90 seconds per side in the remaining dripping, lift onto preheated plates, then crack in British Lion eggs last and spoon hot butter over the set whites.', timerMinutes: 3, sensoryCue: 'Egg whites set clean opaque-gold underneath while yolks remain glossy and liquid.' },
    ],
    troubleshooting: [
      { symptom: 'Sausage skins split violently in the pan', rootCause: 'High starter heat rapidly boiled water inside the casing before collagen softened, or skins were pricked with a fork.', immediateFix: 'Drop burner to medium-low immediately, stop pricking links, and baste gently with pan dripping.' },
      { symptom: 'White milky scum pools around cooking bacon', rootCause: 'Wet brine-injected supermarket bacon steamed instead of frying.', immediateFix: 'Pat rashers dry on kitchen towel before hitting heat and spoon out pooled liquid once it evaporates.' },
      { symptom: 'Beans and fried bread turn lukewarm before plating', rootCause: 'Eggs were fried too early and held while heavy meats finished.', immediateFix: 'Hold seared sausages and bacon at 80 °C (175 °F) while bread fries and eggs cook in the last 90 seconds.' },
    ],
    chefTips: [
      'Preheat dinner plates at 80 °C (175 °F) for 10 minutes; a cold ceramic plate steals heat from eggs and beans within sixty seconds.',
      'Only fry un-toasted day-old white bread in clear bacon/sausage dripping—stale crumb absorbs half as much grease as soft loaf slices.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Combine Canadian back bacon with pork belly or substitute British coarse bangers with butcher coarse-ground sage-pepper hog-casing links.',
      structuralBreakers: 'Never substitute sweet maple-flavoured breakfast links or water-pumped turkey bacon; both skew caramelisation and fat depth.',
    },
  },
  'bacon-butty': {
    spoSummary:
      'A proper British bacon butty starts dry-cured back or smoky streaky rashers in a cold heavy skillet so fat renders crisp before protein dries, resting briefly inside a thickly buttered white Lancashire bap or morning roll.',
    headnote:
      'Across Lancashire transport cafés and Midlands market bakeries, the bacon butty respects minimalism: crusty-crisp cured pork, soft floury breadcoat, salted English butter, and zero lettuce. Placing bacon rashers into a cold frying pan before lighting the burner gives thick streaks time to melt out clear dripping as heat rises toward 165 °C (330 °F), basting lean medallions crisp instead of curling dry around scorched edges. Allowing the sandwich to sit 60 seconds after closing softens generous cold salted butter straight into hot bacon ridges without collapsing the chewy white bap crumb. In North America, choose dry-cured rind-on back rashers or uncured thick-cut centre rashers on soft Kaiser or brioche-free white flour rolls.',
    steps: [
      { phaseTitle: 'Cold-Pan Fat Render', instruction: 'Arrange bacon rashers flat in a cold cast-iron skillet with zero extra oil, then set burner to medium heat.', timerMinutes: 4, sensoryCue: 'Pale ribbons turn translucent and begin pooling clear sizzling dripping across the pan floor.' },
      { phaseTitle: 'Crisp & Caramelise', instruction: 'Turn rashers once fat edges bronze and fry 4–5 minutes further until mahogany lace forms on both sides; drain 30 seconds on warm paper.', timerMinutes: 5, sensoryCue: 'Fat crackles crisply without dark acrid charring.' },
      { phaseTitle: 'Thick Butter & Press', instruction: 'Split soft floury white baps, spread generous salted butter right to the rims, pile hot rashers inside, drizzle brown sauce if desired, and pause 60 seconds to steam-melt.', timerMinutes: 1, sensoryCue: 'Cold salted butter softens into glossy golden puddles around steaming crisp edges.' },
    ],
    troubleshooting: [
      { symptom: 'Bacon curls tightly with soggy grey fat', rootCause: 'Cold pan step was skipped and high flame curled lean meat before fat rendered.', immediateFix: 'Press curled strips briefly with a heavy pan weight and lower heat immediately.' },
      { symptom: 'White roll turns soggy and falls apart', rootCause: 'Excess wet dripping was poured onto bread directly without draining.', immediateFix: 'Drain rashers cleanly for 30 seconds and choose sturdy soft oven-bottom baps over airy cotton rolls.' },
      { symptom: 'Dry chalky lean loin medallion', rootCause: 'Rashers overcooked after fat had finished crisping.', immediateFix: 'Pull rashers once fat turns translucent gold; residual pan heat finishes crunch.' },
    ],
    chefTips: [
      'A 1:1 mix of crisp streaky rashers and meaty back bacon gives unmatched crunch and bite.',
      'Serve alongside a brewed mug of hot Yorkshire or Assam builder’s tea with cold whole milk.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use thick-cut uncured dry-rubbed bacon alongside sturdy flour-dusted Kaiser rolls or soft English morning baps.',
      structuralBreakers: 'Avoid wafer-thin pre-cooked microwave bacon or crusty artisan sourdough batons that tear the filling out on first bite.',
    },
  },
  'kippers-butter': {
    spoSummary:
      'Northumberland oak-smoked kippers require brief 7-minute high-grill searing (or 6-minute boiling-water jug steeping) dotted generously with salted butter and lemon to stay moist and flaky rather than dry.',
    headnote:
      'From coastal Craster smokehouses on the Northumberland cliffs to Edwardian railway breakfast cars, whole butterflied Atlantic herring cured overnight in oak and white-wood sawdust cooks in minutes. High radiant overhead grill heat at 240 °C (465 °F) blisters silver skins cleanly while salted butter melts deep into oily, mineral-rich fillets without drying flaky flesh. Turning once midway keeps edges succulent; alternatively, Britain’s ingenious jug-steep method immerses whole kippers tail-up in boiling kettle water for 6 minutes, delivering spotless moisture with almost zero kitchen smoke. Serve piping hot after a brief 2-minute butter-pool rest beside crusty wholemeal brown bread, cayenne dust, and bright lemon wedges. Abroad, buy whole frozen undyed oak-smoked Craster or Scottish kipper fillets.',
    steps: [
      { phaseTitle: 'Line Grill Pan & Butter Dot', instruction: 'Preheat overhead grill to 240 °C (465 °F) and line the tray with double foil. Arrange whole kippers skin-side down first or up according to sear choice and dot evenly with half the salted butter.', timerMinutes: 2, sensoryCue: 'Butter softens softly across cold oak-smoked herring fillets.' },
      { phaseTitle: 'Flash-Grill or Jug-Steep', instruction: 'Grill 4 minutes until butter foams briskly, turn gently, dot with remaining butter, and broil 3–4 minutes more (or stand upright in a tall jug under boiling water for 6 minutes).', timerMinutes: 7, sensoryCue: 'Edges blister lightly and clear flesh separates cleanly off backbone pin-bones.' },
      { phaseTitle: 'Rest & Lemon-Cayenne Serve', instruction: 'Lift carefully onto preheated plates and rest 2 minutes so melted smoky pan butter pools before dusting with cayenne and serving alongside buttered granary bread.', timerMinutes: 2, sensoryCue: 'Glossy golden smoke-perfumed butter bathes flaky warm fillets.' },
    ],
    troubleshooting: [
      { symptom: 'Kipper flesh turns dry, tough, and salty', rootCause: 'Grilled over 10 minutes or dried out under weak oven bake rather than fierce direct grill.', immediateFix: 'Swirl hot salted butter + lemon juice generously across top and serve immediately on toasted granary.' },
      { symptom: 'Persistent smokehouse odour lingers indoors', rootCause: 'Broiled uncovered under high fan without grease-catching foil.', immediateFix: 'Use the traditional boiling-water jug method for zero oil-smoke aerosol.' },
      { symptom: 'Fillets crumble apart during flip', rootCause: 'Lifted from tail end with a narrow fork rather than wide fish slice.', immediateFix: 'Slide a wide slotted fish spatula right beneath the collar/spine to invert intact.' },
    ],
    chefTips: [
      'Avoid bright orange dyed kippers; seek naturally pale oak-amber Craster or Manx smoked herring.',
      'A heavy splash of lemon cuts oily richness dramatically without disguising oak smoke.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Substitute whole frozen UK oak-smoked kippers or natural hot-smoked Atlantic mackerel fillets heated quickly with salted butter.',
      structuralBreakers: 'Never substitute cold-smoked Scandinavian pickled herring or artificially yellow-dyed canned kipper snacks.',
    },
  },
  'black-pudding-egg-toast': {
    spoSummary:
      'Thick 2 cm slices of Bury or Stornoway black pudding sear in beef dripping 3 minutes per side until blistered crisp outside and yielding inside, reaching UK FSA 75 °C (167 °F) before sitting atop buttered toast under a runny egg.',
    headnote:
      'Lancashire market stalls in Bury established the gold standard for black pudding: pearl barley, crisp pork backfat cubes, oatmeal groats, and warm pimento spices encased in a firm ring. Buying a chilled whole chub lets you cut 2 cm thick discs that survive furious cast-iron searing without shattering into crumbs; wafer-thin supermarket slices dry crisp straight through like biscuits. A sizzling smear of clear beef dripping seals outer oat starches in 3–4 minutes per side until the core hits 75 °C (167 °F) for 30 seconds under UK FSA guidance, preserving yielding spoon-soft texture underneath. Rest slices briefly on hot salted butter toast while frying British Lion eggs in residual pan fat so amber yolks flood the grain cleanly.',
    steps: [
      { phaseTitle: 'Cut Thick 2 cm Medallions', instruction: 'Slice a chilled Bury or Stornoway black pudding ring into chunky 2 cm discs and heat beef dripping in a cast-iron skillet to 175 °C (350 °F).', timerMinutes: 2, sensoryCue: 'Fat shimmers evenly cleanly across skillet before pudding touches metal.' },
      { phaseTitle: 'Undisturbed Sear & 75°C Core', instruction: 'Fry pudding rounds undisturbed 3–4 minutes per side until edges turn crunchy bronze and a thermometer probe reaches 75 °C (167 °F) for 30s.', timerMinutes: 7, sensoryCue: 'Outer oat groats crust mahogany crisp while pressing yields softly.' },
      { phaseTitle: 'Toast Butter Melt & Runny Egg Crown', instruction: 'Transfer pudding onto thick hot buttered sourdough toast to rest 3 minutes while frying free-range eggs sunny-side up in the pan; slide eggs on top and crack generous black pepper.', timerMinutes: 3, sensoryCue: 'Set glossy whites surround unbroken deep yellow yolks ready to break across crisp crust.' },
    ],
    troubleshooting: [
      { symptom: 'Black pudding crumbles into mush during flip', rootCause: 'Sliced too thin (<1 cm) or flipped prematurely before starch crust formed.', immediateFix: 'Chill chub 20 min before cutting 2 cm slices and wait full 3.5 min before sliding thin palette knife beneath.' },
      { symptom: 'Burnt bitter outer edge with cold middle', rootCause: 'Burner held smoking-high instead of steady medium-high.', immediateFix: 'Step flame down slightly and lid pan for last 60s so core reaches 75 °C safely.' },
      { symptom: 'Eggs stick onto dark pudding crumbs in pan', rootCause: 'Dry burnt crust bits left behind.', immediateFix: 'Wipe charred crumbs swiftly with paper and add a clean tsp butter before cracking eggs.' },
    ],
    chefTips: [
      'Whole black pudding rings freeze cleanly wrapped in clingfilm; slice slightly semi-thawed for razor edges.',
      'A tiny dollop of Bramley apple sauce or tamarind brown sauce cuts rich pork fat effortlessly.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use Scottish Stornoway black pudding, Irish Clonakilty black pudding, or whole blood sausage chubs containing oat/barley groats.',
      structuralBreakers: 'Avoid slim >3-week vacuum supermarket wafer packs or soft Spanish blood-rice morcilla that falls liquid in a flat skillet.',
    },
  },
  'kedgeree': {
    spoSummary:
      'Authentic Anglo-Indian kedgeree poaches undyed oak-smoked haddock gently in milk for 7 minutes, uses a ladle of smoky milk to glaze butter-caramelised curry basmati rice, and folds flaky fish and double cream gently over low heat with soft 6.5-minute eggs.',
    headnote:
      'Carried home from Bengal by Victorian British officers, kedgeree swaps spiced lentil khichri for North Sea oak-smoked haddock gently poached in whole milk—creating an unforgettable slow-weekend breakfast table dish. Two structural rules prevent dry, broken rice and mushy fish: poach fillets barely below a boil for 6–8 minutes and keep the smoky milk to rehydrate steamed basmati; and rest boiled eggs immediately in cold water after 6 minutes 30 seconds so yolks set fudgy amber without chalky grey rims. Tempering sweet onions 8 minutes in butter before blooming medium Madras curry powder prevents bitter raw spice dust. Gently fold haddock, cream, and parsley off fierce flame so glossy flakes stay chunky and jewel-bright. Abroad, use cold-smoked sustainable cod, pollock, or undyed Scottish finnan haddie.',
    steps: [
      { phaseTitle: 'Gentle Milk Poach & 6.5-Min Eggs', instruction: 'Barely simmer smoked haddock in whole milk for 6–8 minutes until flaking cleanly, lifting out onto a warm tray while straining the smoky milk. Soft-boil eggs 6.5 minutes, then plunge straight into iced water to chill and peel.', timerMinutes: 8, sensoryCue: 'Fish turns translucent pearl-white and splits effortlessly along natural flakes.' },
      { phaseTitle: 'Basmati Steam & Onion-Curry Tempering', instruction: 'Simmer rinsed basmati in salted water until al dente, drain thoroughly, and rest covered 5 minutes. Meanwhile soften finely chopped onions in butter 8 minutes until sweet gold, then stir curry powder 60 seconds until fragrant.', timerMinutes: 14, sensoryCue: 'Grains separate distinct and fluffy; toasted spice oils scent whole kitchen.' },
      { phaseTitle: 'Glossy Rice Fold & Gentle Fish Finish', instruction: 'Stir drained rice and one ladle of warm smoky poaching milk through spiced onions, gently fold chunky flaked haddock, double cream, and chopped flat parsley 2 minutes over low heat, then top with quartered jammy eggs and lemon.', timerMinutes: 5, sensoryCue: 'Rice looks satin-glazed with large pale fish flakes completely intact.' },
    ],
    troubleshooting: [
      { symptom: 'Fish breaks into tiny dry shreds', rootCause: 'Vigorously stirred rice and fish together over high burner.', immediateFix: 'Turn burner to lowest setting and fold fish gently with a silicone spatula just twice at end.' },
      { symptom: 'Sticky, wet porridge-like rice grains', rootCause: 'Basmati wasn’t rinsed pre-boil or overcooked past al dente before adding cream.', immediateFix: 'Spread hot rice out onto wide sheet tray for 3 min steam-dry before tossing into spiced butter.' },
      { symptom: 'Harsh raw chalky curry bitterness', rootCause: 'Curry powder dumped onto liquid rather than bloomed in butter.', immediateFix: 'Briefly fry a little butter and mild spice in a corner pan and swirl through warm dish.' },
    ],
    chefTips: [
      'Save remaining smoked haddock poaching milk for an impromptu soup starter or creamy parsley fish pie.',
      'Adding a pinch of turmeric boosts authentic golden warmth naturally without artificial yellow haddock dyes.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Substitute undyed Finnan Haddie with lightly cold-smoked Atlantic cod, hot-smoked sea trout, or poached salmon + tiny pinch smoked salt.',
      structuralBreakers: 'Do not use canned tuna or un-rinsed short-grain pudding rice, both ruining texture and smoky coastal flavour.',
    },
  },
  'porridge-honey': {
    spoSummary:
      'Proper pinhead or coarse rolled oat porridge simmers slowly over the lowest flame for 18 minutes in whole milk with sea salt, followed by a 3-minute lidded off-heat rest that turns coarse oatmeal velvet-creamy before swirling cold cream and English heather honey.',
    headnote:
      'Long before instant microwave packets turned breakfast oats into watery wallpaper paste, upland British and Borders kitchens relied on steel-cut pinhead oats cooked patiently over glowing hob heat. Heating whole milk slowly with coarse oats allows beta-glucan starches to hydrate smoothly without bursting starchy hulls onto the pot floor, while an early pinch of crisp sea salt sharpens creamy sweetness right from the grain core. Equally vital is the off-heat resting beat: pulling the heavy saucepan off the burner with its lid clamped for 3 minutes softens residual chalkiness into silky falling ribbons. In Britain and abroad, finish piping bowls with cold whole milk or cream forming a contrasting moat plus bright floral English honey.',
    steps: [
      { phaseTitle: 'Cold Combine & Gradual Heat', instruction: 'Add oats, whole milk (or 50/50 milk-water), and fine sea salt into a cold heavy-bottomed saucepan; bring gradually up to a slow trembling simmer.', timerMinutes: 5, sensoryCue: 'Gentle tiny rim bubbles form cleanly without scalding dairy skin.' },
      { phaseTitle: 'Patient Low Simmer', instruction: 'Cook over lowest flame for 15–18 minutes, stirring continuously with a wooden spurtle or spoon across the pan base so starches thicken velvet smooth.', timerMinutes: 17, sensoryCue: 'Mixture drops from tilted wooden spoon in slow satin-creamy sheets.' },
      { phaseTitle: '3-Min Rest & Cold Moat Serve', instruction: 'Clamp lid on and rest 3 full minutes off the hob so residual steam completes starch hydration. Ladle into warm bowls, drizzle English honey, and pour a ring of cold cream around.', timerMinutes: 3, sensoryCue: 'Warm velvet grain contrasts sharply against cool fresh dairy and golden honey.' },
    ],
    troubleshooting: [
      { symptom: 'Oatmeal sticks and scorches on the pot bottom', rootCause: 'Boiled hard at medium heat or used thin stainless pan.', immediateFix: 'Do not scrape dark pan crust—ladle clean top portion into fresh pot and stir slowly.' },
      { symptom: 'Porridge sets solid like concrete once ladled', rootCause: 'Too few liquids cooked too fiercely; rolled oats absorbed quickly.', immediateFix: 'Whisk 4 tbsp cold milk softly off-heat until loosened back to lazy ripple.' },
      { symptom: 'Tastes flat and starchy despite lots of honey', rootCause: 'Omitted early pinch of sea salt during simmering.', immediateFix: 'Stir a crisp flaky salt pinch straight through hot spoonful to wake dairy sweetness.' },
    ],
    chefTips: [
      'Pre-soak tough steel-cut pinhead oats overnight in fridge milk-water mix to cut morning simmering to 10 minutes.',
      'Traditional wood spurtle stirring prevents crushing oat hulls while keeping bottom layer silky.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use coarse Scottish steel-cut pinhead oats or thick-rolled stone-milled porridge oats (organic jumbo oats work well).',
      structuralBreakers: 'Never use quick-cook dust-fine 1-minute sachet oats—they break immediately into mushy wallpaper paste.',
    },
  },
  'bubble-and-squeak': {
    spoSummary:
      'Authentic bubble and squeak presses dry-wringed leftover cabbage and fluffy cold roast potato mash tightly into smoking beef dripping until each face fries undisturbed 8–10 minutes into a shattering golden skillet cake.',
    headnote:
      'Named strictly in 18th-century Georgian London kitchens for the cheerful hiss of wet green cabbage hitting boiling tallow, bubble and squeak represents post-Sunday roast thrift at peak culinary form. The single non-negotiable physics rule is eliminating stray moisture: chop cold boiled cabbage or sprouts finely and wring firmly inside a clean tea towel before folding gently with coarse lumps of dry Sunday mash. Pressing the cake smoothly 3 cm thick into shimmering beef dripping and resisting the urge to stir lets raw starch sugars caramelise uninterrupted for a solid 8–10 minutes per side into a self-supporting crust. Flip smoothly using a flat dinner plate, cut crisp golden wedges, and serve topped with lacy-edged fried eggs or cold Boxing Day gammon.',
    steps: [
      { phaseTitle: 'Wring Greens Dry & Coarse Fold', instruction: 'If using onion, sweat 5 minutes in half the beef dripping. Squeeze cold cooked cabbage completely dry in clean linen, then fold roughly with lumpy chilled mash, generous black pepper, and salt.', timerMinutes: 6, sensoryCue: 'Mixture clumps loosely with zero damp wet smears inside the bowl.' },
      { phaseTitle: 'Smoking Dripping & Unmoved Crust', instruction: 'Melt remaining dripping in heavy cast iron until smoking hot (185 °C / 365 °F). Press cake flat 3 cm deep and sear undisturbed 8–10 minutes until deep nutty crust lifts clean around pan rim.', timerMinutes: 9, sensoryCue: 'Savoy cabbage scents intensify while underside crust turns crisp dark gold.' },
      { phaseTitle: 'Plate Invert Flip & 2-Min Rest', instruction: 'Place a flat dinner plate atop skillet, invert cleanly with oven gloves, slide upside-down back into pan for 8 minutes more until crisped through, rest 2 minutes, and cut into generous hot wedges.', timerMinutes: 10, sensoryCue: 'Crackling blistered exterior breaks open cleanly to fluffy steaming hot potato.' },
    ],
    troubleshooting: [
      { symptom: 'Cake tears cleanly in half during attempted flip', rootCause: 'Flipped too early before crust welded starches or pan lacked sufficient lubricating fat.', immediateFix: 'Press scrambled cake straight down again cleanly into 2 tbsp fresh butter/dripping for crisp hash.' },
      { symptom: 'Soggy mush inside despite burnt outside edges', rootCause: 'Cabbage held wet steaming water from boiling pot or leftover roast mash used cream-soaked puree.', immediateFix: 'Break flat onto wide baking tray and finish under blazing 220 °C grill for 4 min.' },
      { symptom: 'Bland starchy flavour despite crispy colour', rootCause: 'Mash lacked sharp freshly ground black pepper and flaky sea salt crust.', immediateFix: 'Season generously with coarse black pepper and dash cold HP brown sauce or pickled walnut.' },
    ],
    chefTips: [
      'Rough, un-smashed roast potato trimmings create superior craggy crunch over whipped creamy pomme purée.',
      'Fry two crisp eggs in leftover residual dripping directly after sliding the cake onto warm platter.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Substitute Savoy cabbage with blanched drained Brussels sprouts, Tuscan cavolo nero, or spring greens alongside dry Russet mash.',
      structuralBreakers: 'Never use raw shredded cabbage directly unless sautéed thoroughly dry first—raw brassica bleeds water mid-fry.',
    },
  },
  'crumpets-butter': {
    spoSummary:
      'Homemade Midlands crumpets ferment strong white bread flour and warm milk with yeast for a full 60 minutes before thin warm water and bicarbonate of soda open distinctive open-top steam holes on a gently heated iron ring.',
    headnote:
      'Emerging across nineteenth-century West Midlands industrial potteries and bakehouses, proper crumpets differ sharply from folded pikelets by balancing yeast chew against chemical carbonation. Whisking strong bread flour vigorously creates gluten elasticity needed to hold tall vertical walls inside greased steel rings, while a full 60-minute warm rise builds bubbly airy honeycomb beneath. Beating in a secondary slurry of bicarbonate of soda and cold-warm water moments before griddling creates thousands of upward steam chimneys that pop cleanly open without ever needing to be cooked dark on the top surface. Always rest batter cleanly and griddle at patient low-medium heat (150 °C / 300 °F) so bottoms brown crisp without sealing top holes shut. Toast piping crisp before soaking generous salted English butter straight through to the plate.',
    steps: [
      { phaseTitle: 'Gluten Whisk & 60-Min Yeast Ferment', instruction: 'Vigorously whisk strong white bread flour, sugar, dried yeast, and warm milk 3–4 minutes until velvety smooth and elastic. Cover cleanly and prove warm 60 minutes until doubled and foamy.', timerMinutes: 60, sensoryCue: 'Batter rises domed with fragrant ale-yeast bubbles breaking across surface.' },
      { phaseTitle: 'Bicarbonate Aeration & Ring Prep', instruction: 'Whisk bicarbonate of soda and salt smoothly with 100 ml lukewarm water, beating fast through frothy dough to make smooth thick pouring batter. Thoroughly grease metal crumpet rings and heavy frying pan.', timerMinutes: 3, sensoryCue: 'Batter fizzes briskly lighter and pours smoothly off ladle like thick cream.' },
      { phaseTitle: 'Slow Chimney Bake & Toast Anoint', instruction: 'Set pan over low-medium heat (150 °C / 300 °F), fill greased rings 1.5 cm deep, and bake 7–8 minutes until top dries matte dotted with open holes. Slip rings off, flip 60s pale-gold, cool slightly, then toast crisp before drowning in salted butter.', timerMinutes: 10, sensoryCue: 'Dozens of neat honeycomb tunnels stay hollow right down through chewy elastic crumb.' },
    ],
    troubleshooting: [
      { symptom: 'No holes open—surface sets blind smooth', rootCause: 'Batter stayed too thick or pan ran too cold/hot sealing skin before steam vented.', immediateFix: 'Beat 2 extra tbsp tepid water into remaining bowl batch and tune griddle precisely so base browns gently over 7 min.' },
      { symptom: 'Crumpet bottoms burn dark bitter black while middles stay raw', rootCause: 'Burner flame ran high instead of steady low-medium simmer heat.', immediateFix: 'Drop burner straight to minimum and use heavy diffuser or thick cast-iron plate.' },
      { symptom: 'Sticky rims tear off when pulling rings', rootCause: 'Metal cutter rings weren’t slickly brushed with neutral oil/melted lard.', immediateFix: 'Rub warm rings generously with neutral rapeseed oil and wait until edges pull slightly loose before lifting.' },
    ],
    chefTips: [
      'Always slice or toast freshly griddled crumpets a second time before serving—they need dry heat crunch underneath hot butter.',
      'Apply salted butter straight out of toaster so fat drains deep through volcanic craters before strawberry jam or Marmite.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use high-protein bread flour (12%+ protein) and sturdy 9 cm greased metal biscuit cutters or egg rings.',
      structuralBreakers: 'Never substitute soft pastry flour or cake flour—low gluten allows tunnels to burst flat into soggy pancakes.',
    },
  },
  'staffordshire-oatcakes': {
    spoSummary:
      'Authentic North Staffordshire oatcakes ferment a 50/50 fine oatmeal and plain wheat batter with yeast for 45 minutes until bubbly, then griddle thin lacy crepes ready to wrap bubbling aged cheddar, smoky bacon, and sautéed mushrooms.',
    headnote:
      'Nothing connects Stoke-on-Trent potters and industrial Midlands families like savoury yeasted oatcakes—completely unrelated to Scottish biscuit snaps. Pairing fine stoneground oatmeal with equal weight plain white flour gives smoky nutty warmth alongside flexible, tear-proof elasticity once the yeast sponge ferments full of tiny carbon bubbles over a mandatory 45-minute rest. Ladled thinly across a lightly oiled cast-iron skillet or baking stone, warm yeast gas pops into miniature dimpled pores inside 2 minutes, catching melted cheese cleanly when folded piping hot. Wrap baked rounds in a damp tea towel as they stack so every flexible pancake folds neatly round crispy dry-cured bacon, aged Cheddar, and fried eggs. Abroad, blend rolled oats finely in a dry spice grinder.',
    steps: [
      { phaseTitle: '45-Min Bubbly Yeast Batter Rest', instruction: 'Whisk fine oatmeal, plain flour, yeast, salt, sugar, and warm milk-and-water into smooth double-cream batter; cover tightly and leave in a warm spot for 45 minutes until lively frothy foam forms.', timerMinutes: 45, sensoryCue: 'Earthy warm toasted oat scent rises beneath fine yeast pin-bubbles.' },
      { phaseTitle: 'Hot Thin Swirl Griddle', instruction: 'Lightly swipe oiled heavy frying pan over medium heat. Give batter crisp stir and ladle thin film, tilting briskly like a French crêpe; cook 2.5 minutes until golden dimples freckle underneath.', timerMinutes: 3, sensoryCue: 'Upper surface turns matte-spotted with tiny dry craters ready for one swift flip.' },
      { phaseTitle: 'Stack Warm & Cheese-Bacon Fold', instruction: 'Flip for 90 seconds, slide into dampened clean tea towel while batch finishes, then pile mature cheddar and hot bacon across one half and fold warm back onto the skillet 60 seconds to melt cleanly.', timerMinutes: 5, sensoryCue: 'Cheddar pools silky inside pliable, nutty, freckled oatmeal wraps.' },
    ],
    troubleshooting: [
      { symptom: 'Oatcake tears stiffly when folding round cheese', rootCause: 'Oatmeal was over-thickened or fried cakes cooled bare in open air.', immediateFix: 'Wrap stack promptly inside warm clean tea towel so residual steam softens pliable fold.' },
      { symptom: 'Gritty raw mealy oat texture on palate', rootCause: 'Steel-cut coarse oats used instead of flour-fine oatmeal or resting cut under 20 min.', immediateFix: 'Whiz coarse porridge oats briskly in dry spice/coffee mill before soaking batter full 45 min.' },
      { symptom: 'Gummy doughy thick pancake', rootCause: 'Too much batter poured per pan without quick circular tilting.', immediateFix: 'Pour barely 60 ml ladle per 22 cm pan and thin batter slightly with 2 tbsp warm milk.' },
    ],
    chefTips: [
      'A classic Potteries market order layers fried dry-cured back bacon, mushrooms, mature cheddar, and baked beans.',
      'Reheat chilled stacked oatcakes cleanly inside lightly damp foil or directly under melting cheese grill.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use organic fine Scottish oatmeal (or freshly milled quick oats sieved fine) + standard all-purpose flour.',
      structuralBreakers: 'Never use whole coarse steel-cut groats un-milled—they stay raw and shatter thin crepes cleanly.',
    },
  },
  'roast-beef-yorkshire': {
    spoSummary:
      'Roast Beef & Yorkshire Pudding pairs a room-tempered dry-aged wing rib or sirloin blasted at 220 °C then dropped to 180 °C until probing 52 °C (or 63 °C USDA minimum), utilizing the mandatory 35-minute beef rest window to bake dripping Yorkshire puddings crisp.',
    headnote:
      'Nothing defines the Sunday English dinner table like dry-aged beef roasted over root aromatics alongside billowing dripping Yorkshire puddings. Two operational clocks rule this roast: first, tempering salted beef out of refrigeration for 60 minutes prior to blasting at 220 °C (425 °F) creates deep golden-crusted outer cap fat before lowering to 180 °C; second, resting the finished joint loosely tented under foil for a non-negotiable 35 minutes relaxes compressed muscle fibres so crimson juices redistribute cleanly instead of flooding your carving board. That exact 35-minute beef rest doubles as your blazing 230 °C oven window to crisp parboiled Maris Pipers and puff 30-minute hydrated batter inside smoking tallow tins. Reserve every meat drop on the carving board to stir straight into nutty roasting-tin gravy.',
    steps: [
      { phaseTitle: '1-Hr Beef Temper & Batter Hydrate', instruction: 'Remove sirloin or bone-in wing rib from fridge 60 minutes before roasting; whisk plain flour, eggs, milk, and salt smooth and let batter hydrate cleanly at room temperature. Preheat oven to 220 °C / 425 °F (fan 200 °C, gas 7).', timerMinutes: 60, sensoryCue: 'Batter sits glassy ribbon-smooth with flour lumps completely dissolved.' },
      { phaseTitle: 'Two-Clock Sear & Root Tray', instruction: 'Coat beef lightly in beef dripping, English mustard powder, and cracked pepper atop halved onions and carrot; blast 20 min at 220 °C then drop to 180 °C / 350 °F (fan 160 °C, gas 4) roasting ~15–20 min per 450 g until probe hits 50–52 °C (medium-rare) or 63 °C (USDA safe).', timerMinutes: 65, sensoryCue: 'Roasting tin renders aromatic chestnut fat over sweated onions without scorching pan bottom.' },
      { phaseTitle: 'Mandatory 35-Min Rest & Smoking Yorkshires', instruction: 'Lift beef onto warm board, tent loosely with foil for 35 full minutes while cranking oven to 230 °C / 445 °F. Parboil and bake rough dripping roasties; heat dripping inside Yorkshire tin 8 min smoking hot, pour batter 2/3 full and bake 20 min untouched.', timerMinutes: 35, sensoryCue: 'Yorkshires triple in crisp airy height; beef cuts succulent rosy slices shedding tasty gravy juices.' },
      { phaseTitle: 'Tin Gravy & Carving Board Jus', instruction: 'On hob heat over beef roasting tray, stir plain flour 60s into pan fat, whisk hot beef stock and resting board juices gradually until rich shiny gravy coats a spoon; serve thickly sliced beside horseradish and steamed Savoy.', timerMinutes: 8, sensoryCue: 'Dark nutty meat gravy coats blade without grease slick.' },
    ],
    troubleshooting: [
      { symptom: 'Yorkshires squat flat and doughy in the middle', rootCause: 'Dripping didn’t reach smoking flash temperature or oven door opened inside first 15 minutes.', immediateFix: 'Confirm tin heats empty full 8–10 minutes until faint smoke curls before pouring cold/ambient rested batter.' },
      { symptom: 'Dry chalky grey outer beef ring with bloody board leak', rootCause: 'Roasted ice-cold straight from fridge and carved immediately with zero rest.', immediateFix: 'Always allow 60 min room temper pre-heat and enforce strict 35-minute tented carving rest.' },
      { symptom: 'Scorched bitter gravy base on roasting tray', rootCause: 'Dry metal tray bottom lacked halved onions and splash of water/stock underneath joint.', immediateFix: 'Always elevate roast over onions/carrots and skim excess pure tallow leaving only 2 tbsp for flour roux.' },
    ],
    chefTips: [
      'Use a digital instant-read thermometer rather than minutes-per-pound estimation; shape variation changes bone conductivity.',
      'Save pure rendered beef dripping drained off into a chilled clean ceramic pot for all midweek chippy fries and bubble cakes.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Choose 28-day dry-aged prime bone-in ribeye roast (standing rib) or strip-loin roast with generous dorsal fat cap.',
      structuralBreakers: 'Never roast ultra-lean supermarket eye-round or silver-side naked in dry oven heat; it turns sawdust dry.',
    },
  },
  'roast-chicken-bread-sauce': {
    spoSummary:
      'Herb-butter roasted free-range chicken probes 75 °C (167 °F) at the innermost thigh before a 15-minute rest, paired inseparably with medieval English bread sauce steeped 20 minutes off-heat with clove-studded onion, bay leaf, white pepper, and fresh crustless breadcrumbs.',
    headnote:
      'Paired with England’s surviving medieval white sauce ("sops in milke"), Sunday roast chicken reaches quiet elegance through dairy spice infusion and disciplined resting. Studding one peeled brown onion with six whole cloves and steeping it slowly with bay leaves inside simmering whole milk extracts warm eugenol and aromatic sweetness before stale white breadcrumbs thicken the mixture into comforting porridge without heavy egg yolks. Smearing room-temperature salted butter over dry-patted skin and stuffing lemon, thyme, and halved garlic deep into the cavity guarantees bronzed crackling skin across breast and drumstick while internal thigh core verifies UK FSA safe 75 °C (167 °F). A mandatory 15-minute warm foil rest locks crisp skin moisture cleanly so pan juices turn glossy alongside steamed greens and crisp dripping roasties.',
    steps: [
      { phaseTitle: 'Cavity Aromatics & Butter Massage', instruction: 'Preheat oven to 190 °C / 375 °F (fan 170 °C, gas 5). Stuff halved lemon, garlic, and thyme sprigs neatly inside the bird, dry skin crisp with kitchen paper, rub all over with soft salted butter, and season boldly.', timerMinutes: 10, sensoryCue: 'Skin sits pale and taut under uniform butter coat.' },
      { phaseTitle: '80-Min Roast & Clove-Onion Milk Steep', instruction: 'Roast chicken 75–85 minutes basting twice with pan butter until leg juices run crystal clear and meat probe reads 75 °C (167 °F) in thickest thigh away from bone. Meanwhile infuse milk, clove-studded onion, and bay at a bare simmer 10 min, then remove off heat 20 minutes covered.', timerMinutes: 80, sensoryCue: 'Bird skin turns burnished copper gold; steeped milk smells deeply warmly perfumed of sweet clove.' },
      { phaseTitle: 'Rest Chicken 15 Min & Bread Sauce Thickening', instruction: 'Lift chicken onto warm carving board tented loosely for 15 full minutes. Strain out onion and bay from warm milk, whisk in fresh white crumbs slowly 3–4 minutes until velvety spoon-thick, and beat in cold butter, double cream, salt, and white pepper.', timerMinutes: 15, sensoryCue: 'Bread sauce swells soft pillowy without graininess while chicken juices relax into carving groove.' },
    ],
    troubleshooting: [
      { symptom: 'Bread sauce turns stiff pasty glue like porridge wall-fill', rootCause: 'Dried packet crumbs or stale dusty crusts used instead of fresh white crumbs, or boiled fiercely too long.', immediateFix: 'Whisk 3 tbsp hot milk gently through sauce off heat with extra knob of salted butter.' },
      { symptom: 'Breast muscle dries stringy before thighs hit 75 °C', rootCause: 'Cold fridge chicken loaded straight into fierce oven without tempering or foil shield.', immediateFix: 'Tuck foil tent lightly over crown for final 20 minutes while dark thigh legs finish cleanly to 75 °C.' },
      { symptom: 'Cloves vanish lost inside white sauce', rootCause: 'Pressed loosely without piercing onion layers.', immediateFix: 'Push cloves firmly sharp stem-first right through outer onion rings so straining catches every spice cleanly.' },
    ],
    chefTips: [
      'Make bread sauce fresh from day-old firm white farmhouse loaf milled with crusts removed—golden crusts muddy white sheen.',
      'Stir roasted pan dripping lemon-thyme juices gently off fat surface over carved white meat right at table.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Purchase pasture-raised air-chilled free-range whole chicken (approx 1.8 kg / 4 lb) and day-old Italian or crustless white Pullman loaf.',
      structuralBreakers: 'Never build medieval bread sauce with seasoned orange panko crumbs or black pepper—dark specks spoil silky ivory hue.',
    },
  },
  'roast-lamb-mint': {
    spoSummary:
      'Garlic-and-rosemary studded leg of lamb roasts at 200 °C then drops to 180 °C until digital probe checks across pierced zones confirm at least 70 °C (158 °F) held for 2 full minutes, resting 20 minutes under foil alongside sharp vinegar-steeped mint sauce.',
    headnote:
      'Border hill lamb celebrated across Victorian Easter tables gains deep aromatic fragrance when shallow knife incisions carry crisp garlic slivers and piney rosemary needles directly into fatty joint muscles. Because piercing outer leg cuts introduces surface bacteria deeper into muscle tissue, UK Food Standards Agency rules require calibrated thermometer verification: roast cleanly from 200 °C (400 °F) down to 180 °C (350 °F) until multiple pierced spots away from central bone hold at least 70 °C (158 °F) continuously for 2 minutes. Resting the leg loosely under foil for 20 full minutes preserves succulent slice texture while sharp garden spearmint dissolves caster sugar cleanly in boiling water and white wine vinegar over a simultaneous 15-minute steep. Abroad, use grass-fed bone-in American/New Zealand leg of lamb.',
    steps: [
      { phaseTitle: 'Stud Garlic-Rosemary & Steep Mint Sauce', instruction: 'Preheat oven to 200 °C / 400 °F (fan 180 °C, gas 6). Make shallow knife incisions across lamb leg fat cap and press garlic slices and rosemary needles deep in; oil and season boldly. Meanwhile chop mint fine, dissolve caster sugar in boiling water, add white wine vinegar, and steep minimum 15 minutes.', timerMinutes: 15, sensoryCue: 'Mint turns jewel-dark green inside crisp sweet-sour syrup.' },
      { phaseTitle: 'Blast Fat Cap & Verify 70°C Held 2 Min', instruction: 'Roast lamb 20 minutes at 200 °C to sear fat cap golden, then lower to 180 °C / 350 °F (fan 160 °C, gas 4) roughly 75 minutes more until thickest pierced sections hold at least 70 °C (158 °F) for 2 full minutes measured across multiple places away from bone.', timerMinutes: 95, sensoryCue: 'Surface skin blisters mahogany crisp and garlic pockets fragrance tray juices.' },
      { phaseTitle: '20-Min Foil Rest & Redcurrant Gravy', instruction: 'Transfer lamb gently to warm board tented loosely under foil for 20 minutes while pouring clear fat from tray, scraping pan fond cleanly with hot stock and redcurrant jelly into sparkling roast gravy. Carve thinly across grain.', timerMinutes: 20, sensoryCue: 'Sliced lamb cuts moist and tender while mint vinegar cuts richness cleanly.' },
    ],
    troubleshooting: [
      { symptom: 'Mint sauce tastes fiercely raw acidic', rootCause: 'Cold water used rather than boiling water to dissolve sugar and tame pungent raw vinegar.', immediateFix: 'Dissolve 1 extra tsp sugar in 1 tbsp hot water and fold smoothly into sauce.' },
      { symptom: 'Lamb dries stiff along outer shoulder end', rootCause: 'Roasted continuously at fierce 220 °C without dropping oven heat after 20-minute sear.', immediateFix: 'Slice thinly against meat grain and spoon generous warm redcurrant-stock gravy straight over platter.' },
      { symptom: 'Temperature varies widely between tip and thick joint', rootCause: 'Probe touched central femur bone heat sink.', immediateFix: 'Always check mid-muscle belly thickness in two separate pierced locations away from bone.' },
    ],
    chefTips: [
      'A single level teaspoon of redcurrant jelly melted into lamb stock gravy ties sharp vinegar mint sauce to savoury meat fond effortlessly.',
      'Chopping mint very fine straight onto dissolved caster sugar releases vibrant aromatic oils cleanly.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Select UK Welsh/hill bone-in leg or pasture-raised Australian/New Zealand grass-fed bone-in lamb leg (approx 2 kg / 4.4 lb).',
      structuralBreakers: 'Never serve pierced garlic-studded lamb under-probed below UK FSA 70 °C/2-min safe threshold or pair mint sauce with dried mint dust.',
    },
  },
  'roast-pork-crackling': {
    spoSummary:
      'Dry-chilled scored pork shoulder or belly skin rubbed with oil, fennel seeds, and flaky salt blasts at 240 °C (475 °F) for 30 minutes to blister glass-crisp crackling before roasting slow at 170 °C to 75 °C core temperature and resting 20 minutes beside sharp Bramley apple sauce.',
    headnote:
      'Proper shattering English pork crackling hinges on ruthless moisture eradication rather than extra oil basting. Leaving scored skin wiped bone-dry uncovered inside your cold refrigerator overnight desiccates upper collagen layers so fierce 240 °C (475 °F) opening heat flashes deep water pockets inside rind into light puffed honeycomb bubbles within 30 minutes. Dropping the oven quickly down to 170 °C (340 °F) protects crunchy blistered crust while slow-braising rich pork shoulder intramuscular fat evenly until core meat reaches UK FSA safe 75 °C (167 °F) for 30 seconds. Always lift the finished joint onto a warm platter to rest 20 minutes while crisp orchard Bramley apples cook down effortlessly with unsalted butter into tart sauce cutting juicy pork.',
    steps: [
      { phaseTitle: 'Desiccate Skin & 240°C Blister Blast', instruction: 'Following overnight uncovered fridge dry, wipe scored rind completely bone-dry with paper towel, rub lightly with oil, fennel seeds, and generous flaky salt inside score lines, and rest 20 min ambient. Roast 30 min at 240 °C / 475 °F (fan 220 °C, gas 9).', timerMinutes: 30, sensoryCue: 'Skin crackles audibly across oven and rises into crisp white honeycomb blisters.' },
      { phaseTitle: 'Slow 170°C Shoulder Render & 75°C Probe', instruction: 'Lower oven cleanly to 170 °C / 340 °F (fan 150 °C, gas 3) and roast 2 hours more until core holds UK FSA 75 °C (167 °F) for 30s and bone/shoulder yields smoothly. Meanwhile stew sliced Bramley apples gently with butter and sugar 10 minutes into tart foam.', timerMinutes: 120, sensoryCue: 'Internal shoulder melts succulent beneath solid blistered amber skin slab.' },
      { phaseTitle: '20-Min Joint Rest & Cider Tray Gravy', instruction: 'Slide joint onto wooden board uncovered (never foil-tent crackling!) for 20 minutes so meat relaxes while keeping crackling crisp. Skim excess pork fat from tin, whisk flour, dry West Country cider, and stock smooth for glossy apple-pork gravy.', timerMinutes: 20, sensoryCue: 'Pried crackling slab snaps like brittle toffee beside tender pork slices.' },
    ],
    troubleshooting: [
      { symptom: 'Leather-tough chewy rind instead of crisp bubbles', rootCause: 'Wrapped skin wet inside supermarket plastic or covered pork with damp foil during rest.', immediateFix: 'Slice unbroken rind sheet off cleanly and blast solo directly under high grill 3 minutes on wire rack.' },
      { symptom: 'Bramley apples stay clunky chunks rather than smooth purée', rootCause: 'Sweet eating apples chosen instead of high-malic-acid culinary cooking apples.', immediateFix: 'Mash hard with clean fork and add brisk squeeze of lemon juice for tart fruit lift.' },
      { symptom: 'Salt scores burn bitter black on oven rack', rootCause: 'Excess flaky crystals toasted exposed directly under top heating element.', immediateFix: 'Shake loose excess salt grains off outer top just before sliding pork down to centre shelf.' },
    ],
    chefTips: [
      'Never tent crisp pork crackling under aluminium foil while resting—trapped steam turns shattering bubbles rubbery in three minutes.',
      'Ask your butcher for fine 5 mm diamond/parallel scores cutting strictly through fat without breaching red muscle below.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Ask Asian or Hispanic butcheries for skin-on pork shoulder butt/picnic roast (Boston butt with cap intact) and Granny Smith apples + lemon.',
      structuralBreakers: 'Skinless boneless pork loin will never produce English crackling regardless of temperature.',
    },
  },
  'honey-glazed-gammon': {
    spoSummary:
      'Unsmoked or lightly smoked gammon joint simmers gently in aromatic root-and-bay stock for 20 minutes per 500 g before cooling briefly 15 minutes to peel rind cleanly, studding scored fat with cloves, and roaring under honey-mustard glaze until core hits 75 °C (167 °F) followed by a 15-minute carve rest.',
    headnote:
      'Descended from old cured farmhouse winter bacon legs, poached-then-roasted gammon shines across cold Boxing Day tables and thick carved pub plates alike. Simmering the joint submerged cleanly with bay, black peppercorns, carrot, and onion draws excess curing salinity slowly out into an aromatic broth (an outstanding base later for northern Pea & Ham Soup) while cooking dense ham muscle smoothly toward tender hydration. Letting the lifted joint rest 15 minutes until cool enough to trim strips rind off cleanly without tearing precious soft sub-fat needed to carry clove-studded diamond scorings and crisp bubbling amber honey, hot Colman’s mustard, and demerara glaze. Always verify core hits 75 °C (167 °F) with a thermometer, then allow a calm 15-minute carve rest.',
    steps: [
      { phaseTitle: 'Cold Water Soak & Gentle Stock Simmer', instruction: 'If heavily dry-cured, soak gammon 3 hours in cold water and drain. Transfer into large stockpot submerged in cold fresh water with onion, carrots, bay, and peppercorns; simmer gently 20 minutes per 500 g (~100 min for 2.5 kg) until probe clears 70 °C.', timerMinutes: 100, sensoryCue: 'Aromatic cured-ham steam gently ripples surface without fierce rolling boil.' },
      { phaseTitle: '15-Min Strip Cool & Clove Diamond Score', instruction: 'Preheat oven to 200 °C / 400 °F (fan 180 °C, gas 6). Lift joint gently onto foil-lined tin and wait 15 minutes to strip tough outer skin off cleanly leaving smooth 1 cm fat pad. Score deep diamonds and stud each intersection with a whole clove.', timerMinutes: 15, sensoryCue: 'Even cream-white fat pad holds uniform crisp diamond geometry.' },
      { phaseTitle: 'Honey-Mustard Glaze Bake & 15-Min Rest', instruction: 'Brush generously with honey, hot English mustard, and demerara sugar; roast 25–30 minutes basting twice until crackling bronze glaze bubbles and core confirms 75 °C (167 °F). Rest 15 minutes before slicing thick slabs.', timerMinutes: 40, sensoryCue: 'Burnished mahogany mustard crust glazes fragrant tender pink ham inside.' },
    ],
    troubleshooting: [
      { symptom: 'Glaze burns bitter tar black in roasting tin bottom', rootCause: 'Excess sugar-honey drips charred onto dry metal shelf under fierce radiant heat.', immediateFix: 'Line roasting tin cleanly with double foil and add 3 tbsp water around joint base.' },
      { symptom: 'Finished sliced ham tastes unpleasantly salt-sharp', rootCause: 'Skipped pre-simmer soak on dry-cured country butcher gammon.', immediateFix: 'Pair thin slices with bright sweet Bramley apple sauce or tart mustard piccalilli.' },
      { symptom: 'Entire fat layer tears off along with outer rind', rootCause: 'Peeled completely stone cold or yanked upward forcefully rather than slicing softly.', immediateFix: 'Use a thin sharp paring blade sliding directly beneath leather skin layer while still warm.' },
    ],
    chefTips: [
      'Reserve strained low-salt gammon stock in the fridge—it transforms split yellow peas into smoky Pea & Ham Soup next day.',
      'Leftover cold slices cut razor-neat into mustard-buttered pub sandwiches all week.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Abroad, purchase raw uncured smoked-free or lightly brined fresh bone-in picnic ham (never pre-cooked glazed holiday ham).',
      structuralBreakers: 'Never boil an already fully cooked commercial honey ham for 100 minutes—fibres turn dry cotton mush.',
    },
  },
  'roast-goose': {
    spoSummary:
      'Pricked whole goose roasts at 220 °C then drops to 180 °C over a roasting rack draining jars of golden goose fat, continuing until all four calibrated thermometer points (breast, deep thigh, innermost wing, and sage-onion stuffing centre) confirm 74 °C (165 °F) prior to a mandatory 30-minute foil rest.',
    headnote:
      'Before American turkey swept late-Victorian festive menus, roast Michaelmas and Christmas goose reigned across Dickensian dining tables—prized as much for dark duck-like richness as the shimmering lake of clear golden goose fat drained throughout winter. Because dense waterfowl carries a deep layer of insulating subcutaneous fat, shallow skewer pricks through skin alone (never piercing meat muscle) allow hot oven fat to escape freely onto crisp Sunday roasties beneath a rack while keeping breast dark and juicy. Under strict food-safety hygiene, stuffing fills only the neck cavity and resting begins strictly after digital thermometer checks prove breast, deep thigh, wing joint away from bone, and stuffing core ALL reach at least 74 °C (165 °F). A quiet 30-minute tented rest ensures glossy slices beside port-deglazed tin gravy.',
    steps: [
      { phaseTitle: 'Shallow Skin Prick & Neck Stuffing', instruction: 'Preheat oven to 220 °C / 425 °F (fan 200 °C, gas 7). Prick goose skin diagonally across breast and legs without piercing muscle, season boldly, pack sage-onion-rusk stuffing inside neck cavity only, and place halved orange and bay inside body.', timerMinutes: 15, sensoryCue: 'Hundreds of neat skin pin-holes expose fat layer cleanly without drawing dark meat juices.' },
      { phaseTitle: 'Two-Clock Rack Render & Fat Basting', instruction: 'Set goose breast-up on heavy trivet rack inside deep roasting tin; blast 30 minutes at 220 °C, drop to 180 °C / 350 °F (fan 160 °C, gas 4) and roast ~130 min more, ladling off liquid golden fat every 40 min into glass jars.', timerMinutes: 160, sensoryCue: 'Skin crisps mahogany glass as clear golden roasting fat flows freely.' },
      { phaseTitle: 'Four-Point 74°C Probe & 30-Min Rest', instruction: 'Before resting, verify with a clean food thermometer that thickest breast, innermost thigh, wing joint away from bone, and centre of stuffing ALL reach at least 74 °C (165 °F). Once confirmed, rest goose loosely under foil 30 full minutes while whisking flour, stock, and port into pan gravy.', timerMinutes: 30, sensoryCue: 'All four thermometer probes clear >=74 °C; juicy dark carving juices relax smoothly.' },
    ],
    troubleshooting: [
      { symptom: 'Goose fills kitchen with smoking oven oil fumes', rootCause: 'Dumped rendered fat accumulated unchecked across flat sheet pan instead of rack.', immediateFix: 'Always elevate bird cleanly atop heavy trivet rack and carefully siphon golden fat every 40 min.' },
      { symptom: 'Stuffing centre drags safely below 74 °C after breast peaks', rootCause: 'Stuffing crammed tightly inside closed main body cavity.', immediateFix: 'Pack neck crop loosely only, or bake leftover sausage-sage stuffing cleanly solo inside side buttered dish.' },
      { symptom: 'Skin feels rubbery soft on underside legs', rootCause: 'Set straight inside pooled liquid fat rather than raised wire grill rack.', immediateFix: 'Prop bird safely on crossed root veg or metal rack so dry circulating air browns full perimeter.' },
    ],
    chefTips: [
      'Chilled strained goose fat seals cleanly for months—nothing rivals it for roaring crispy Christmas roasties.',
      'Sharp Bramley apple sauce or spiced braised red cabbage offsets rich waterfowl flavour better than mild cranberry.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Order whole pasture-raised frozen/fresh heritage Embden goose or substitute two free-range whole Peking ducks scaled accordingly.',
      structuralBreakers: 'Never stuff main interior cavity tightly with wet sausage stuffing—core lags dangerously behind outer breast temp.',
    },
  },
  'toad-in-the-hole': {
    spoSummary:
      'Rested Yorkshire batter hydrates smooth for 30 minutes before hitting eight Lincolnshire pork sausages pre-sizzled 10 minutes in 220 °C smoking beef dripping, rising untouched into golden crags until sausage cores hit 75 °C (167 °F) and rest 5 minutes under slow onion gravy.',
    headnote:
      'Named delightfully by mid-18th-century bakers noticing coarse pork sausages poking like bumpy amphibians through crisp blistered Yorkshire pudding hollows, Toad in the Hole relies on two strict rules of kitchen thermal timing. First, whisk flour, eggs, milk, and salt thoroughly early so the batter hydrates bubble-free across a mandatory 30-minute rest—unrested batter rises tight and tough instead of lacy. Second, pre-brown unpricked coarse Lincolnshire or Cumberland sausages directly inside a smoking-hot 220 °C (425 °F) beef-dripping roasting tin for 10 minutes first so oil hits flash point right as rested batter floods smoothly around them without pooling soggy beneath cold skins. Keep the oven door clamped shut for 28 minutes, probe bangers to 75 °C (167 °F), rest 5 minutes on a trivet, and crown generously with glossy 35-minute amber onion gravy.',
    steps: [
      { phaseTitle: '30-Min Yorkshire Batter Rest', instruction: 'Whisk plain flour, whole eggs, milk, and salt smoothly until textured like single cream and leave covered at room temperature to hydrate 30 minutes while slicing onions thinly for dark pub gravy.', timerMinutes: 30, sensoryCue: 'Batter sits silky and uniform with dissolved starch sheen.' },
      { phaseTitle: 'Smoking-Hot Sausage Pre-Sear', instruction: 'Preheat oven to 220 °C / 425 °F (fan 200 °C, gas 7). Place generous beef dripping or rapeseed oil and unpricked Lincolnshire sausages inside roasting tin; heat 10 minutes until dripping smokes gently and sausage skins start blushing gold.', timerMinutes: 10, sensoryCue: 'Dripping shimmers crisp blue-hot around tight taut pork links.' },
      { phaseTitle: 'Zero-Peek Oven Spring & 75°C Rest', instruction: 'Give rested batter one crisp stir, pour swiftly round sizzling bangers, return immediately to oven and bake untouched 26–30 minutes until craggy bronze and sausage core probes 75 °C (167 °F) for 30s. Rest 5 min while finishing balsamic onion gravy.', timerMinutes: 30, sensoryCue: 'Crisp bubbly golden Yorkshire ridges climb proudly round juicy unsplit bangers.' },
    ],
    troubleshooting: [
      { symptom: 'Pale flat eggy pancake sits soggy underneath meat', rootCause: 'Oven opened prematurely inside first 20 min, or tin dripping wasn’t smoking hot before pouring batter.', immediateFix: 'Preheat tin cleanly for full 10 min with fat already bubbling around sausages—and never crack door early.' },
      { symptom: 'Raw dough rim hugs top of thick sausages', rootCause: 'Roasting tin held oversized sausages crowded close without open pouring wells.', immediateFix: 'Use roomy 30x22 cm shallow metal tin giving links 3 cm breathing channel all around.' },
      { symptom: 'Bangers burst dry splitting batter crust', rootCause: 'Cheaper watery sausages or pricked skins boiled juice inside pudding.', immediateFix: 'Source coarse >=80% pork hog-casing links with pinhead rusk and never prick skins.' },
    ],
    chefTips: [
      'A dark coated carbon-steel roasting tray conducts fierce floor heat far quicker than thick ceramic casserole dishes.',
      'Stirring 1 tsp hot Colman’s English mustard powder smoothly into dry batter spices crisp edges magnificently.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Choose coarse unlinked or thick hog-casing Lincolnshire/sage pork sausages and pure beef tallow or high-heat sunflower oil.',
      structuralBreakers: 'Never bake inside thick cold stoneware ceramic—thermal lag ruins batter oven-spring completely.',
    },
  },
  'yorkshire-pudding': {
    spoSummary:
      'Four ingredients—equal volumes of plain flour, whole eggs, and milk plus salt—rest at least 30 minutes before hitting smoking 220 °C beef dripping in heavy dark steel muffin tins for 20 undisturbed minutes until puffed bronze crisp.',
    headnote:
      'Invented explicitly in 1737 Yorkshire as "dripping pudding" baked directly beneath open beef roasting spits, crisp towering Yorkshires require no baking powder—only protein elasticity, resting patience, and blinding heat transfer. Measuring flour, cracked whole eggs, and full-fat milk strictly by equal volume yields delicate custard-batter liquidity that expands violently when chilled resting starches shock against smoking 220 °C (425 °F) pure rendered beef dripping. A mandatory 30-minute rest (overnight chilled works even better) allows gliadin and glutenin flour strands to relax uniformly so thin puffed walls stretch triple height instead of collapsing heavy and rubbery mid-bake. Never open the oven latch during the crucial 20-minute oven spring, and serve briskly while hollow warm interiors stand proud ready for hot onion-roast gravy.',
    steps: [
      { phaseTitle: 'Whisk Smooth & 30-Min Relaxation', instruction: 'Crack eggs into measuring jug, note volume line, and measure identical volume each of plain flour and whole milk. Beat flour, eggs, and pinch salt smoothly first, gradually adding milk until single-cream thin. Rest at least 30 minutes.', timerMinutes: 30, sensoryCue: 'Smooth shiny cream-like batter pours clean without air clumps.' },
      { phaseTitle: 'Pre-Heat Dark Carbon Tin Smoking Hot', instruction: 'Preheat oven to 220 °C / 425 °F (fan 200 °C, gas 7). Spoon 1 tsp rendered beef dripping or high-heat sunflower oil cleanly into each cavity of an 8- or 12-hole dark steel tray; roast empty 8–10 minutes until shimmering crisp haze forms.', timerMinutes: 10, sensoryCue: 'Thin smoking ripples rise gently off dark oil pools without burning black.' },
      { phaseTitle: 'Fast Pour & Zero-Peek 20-Min Bake', instruction: 'Fill sizzling cavities cleanly two-thirds full from spouted jug, rush straight onto upper shelf, and bake strictly untouched 18–20 minutes until blown tall crisp mahogany golden around crisp custard centres.', timerMinutes: 20, sensoryCue: 'Hollow puffed bronze crowns stand firm crisp without collapsing when served hot.' },
    ],
    troubleshooting: [
      { symptom: 'Puddings slump deflated instantly upon exiting oven', rootCause: 'Oven door cracked open before gluten walls set dry crisp, or oven temperature dipped below 210 °C.', immediateFix: 'Switch light on externally to peek; leave untouched full 20 min until crust glows deep dark gold.' },
      { symptom: 'Batter boils over tray creating smoky floor rings', rootCause: 'Wells filled completely to rim instead of 2/3 capacity.', immediateFix: 'Fill strictly 65–70% cavity depth allowing rapid expansion space cleanly inside steel wells.' },
      { symptom: 'Rubbery egg-dense soggy bottoms', rootCause: 'Silicone baking cups or thick insulated ceramic muffin trays prevented rapid oil sear.', immediateFix: 'Always bake inside thin dark carbon steel pans conducting crisp heat straight upward.' },
    ],
    chefTips: [
      'Resting overnight covered inside the fridge and pulling out 20 minutes pre-pour produces extraordinary dramatic oven rise.',
      'Reheat cooled pre-baked puddings briskly 4 minutes at 220 °C straight onto wire shelf so crisp walls return instantly.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use standard unbleached all-purpose flour, pure grass-fed tallow or high-smoke-point sunflower oil inside deep carbon-steel popover or muffin pans.',
      structuralBreakers: 'Never use cake/self-raising flour (lifts unevenly then collapses) or low-smoke butter/olive oil (burns black acrid by 220 °C).',
    },
  },
  'beef-wellington': {
    spoSummary:
      'Beef Wellington pairs pan-seared dry-aged centre-cut beef tenderloin brushed with English mustard and chilled twice—first 30 minutes wrapped tightly in dry mushroom duxelles and cured ham, then 30 minutes sealed inside puff pastry—before roasting at 200 °C to 50 °C (122 °F) medium-rare and resting 15 minutes.',
    headnote:
      'Regency London’s undisputed showstopper dinner-party architecture succeeds entirely on dry surface moisture management and chilling patience rather than complicated knifework. After searing seasoned beef tenderloin fillet briskly across smoking oil to trigger surface Maillard fragrance without cooking inward, painting crisp Colman’s English mustard creates an aromatic seal while chilled duxelles—chestnut mushrooms finely blitzed and fried bone-dry with thyme until zero damp steam rises—form a waterproof shield preventing soggy pastry bottoms. Rolling the meat tight inside thin prosciutto clingfilm coils across two mandatory 30-minute refrigerator chills locks symmetrical cylindrical geometry firmly prior to scoring golden yolk-glazed all-butter puff pastry at 200 °C (400 °F). Confirm 50 °C (122 °F) internal core and enforce a 15-minute resting pause before carving thick serrated slices.',
    steps: [
      { phaseTitle: 'Hard Sear, Bone-Dry Duxelles & First Chill', instruction: 'Sear seasoned trimmed fillet 2 minutes per side in smoking oil, brush hot with English mustard, and chill cool. Blitz chestnut mushrooms fine and cook hard in butter and thyme 10 min until steam stops and paste looks dry; cool completely. Wrap fillet tightly in Parma ham and duxelles using clingfilm; chill 30 minutes.', timerMinutes: 40, sensoryCue: 'Duxelles feels thick chalky-dry like tapenade so zero watery grey fluid bleeds out.' },
      { phaseTitle: 'Pastry Wrap & Mandatory Second Chill', instruction: 'Roll cold all-butter puff pastry thin cleanly, unwrap chilled beef log onto centre, fold edges neatly over brushed yolk wash, seal airtight, and chill firm 30 further minutes.', timerMinutes: 35, sensoryCue: 'Smooth tensioned butter pastry hugs cylinder firmly with neat crimped seams.' },
      { phaseTitle: '200°C Bake to 50°C & 15-Min Rest', instruction: 'Preheat oven to 200 °C / 400 °F (fan 180 °C, gas 6). Score light lattice cleanly across pastry without piercing through, glaze deeply with beaten egg yolk, and bake 35–40 minutes until puff shines golden amber and digital thermometer reads 50 °C (122 °F) core. Rest 15 minutes before carving with serrated blade.', timerMinutes: 55, sensoryCue: 'Crisp shattering laminated gold shell cuts cleanly round edge-to-edge rosy beef heart.' },
    ],
    troubleshooting: [
      { symptom: 'Soggy raw pastry puddle collects underneath beef', rootCause: 'Mushrooms held un-evaporated steam moisture or beef was wrapped lukewarm.', immediateFix: 'Always cook duxelles till pan noise stops sizzling completely dry and chill fully 30 minutes twice.' },
      { symptom: 'Puff jacket cracks wide open splitting down back seam', rootCause: 'Cold meat expanded rapidly without light surface lattice score vents or taut seal.', immediateFix: 'Seal overlap neatly underneath base tray and cut crisp decorative vent slits along pastry top.' },
      { symptom: 'Inner beef cooks well-done grey while pastry looks pale', rootCause: 'Pastry rolled double-thick or fillet started lukewarm.', immediateFix: 'Always chill pastry wrap solid cold before slashing into 200 °C preheated metal sheet.' },
    ],
    chefTips: [
      'A crisp pancake/crêpe layered underneath the ham adds traditional protection soaking stray stray mushroom droplets.',
      'Use a clean razor-sharp bread serrated knife when slicing rested Wellington to stop pushing laminated pastry down into pink fillet.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Choose centre-cut Chateaubriand beef tenderloin, cremini/chestnut mushrooms, Parma/prosciutto, and 100% butter frozen puff pastry.',
      structuralBreakers: 'Never substitute cheap shortening/palm-oil puff pastry (leaves greasy palate coat) or moist button mushrooms raw.',
    },
  },
  'lancashire-hotpot': {
    spoSummary:
      'Lancashire Hotpot sears diced bone-in lamb neck deeply, layers meat beneath Worcestershire lamb stock and tightly shingled 3 mm butter-brushed Maris Piper coins, slow-braises covered 90 minutes at 170 °C then uncovers 60 minutes at 200 °C before a 10-minute casserole settle.',
    headnote:
      'Sustaining 19th-century northern mill towns when workers dropped heavy glazed pots inside local bakery ovens before dawn shifts, Lancashire Hotpot balances rich slow collagen braising underneath crisp caramelised potato shingles. Choosing marbled lamb neck or bone-in best-end cutlets rather than lean leg delivers silky gelatinous mutton depth alongside traditional iron-rich lamb kidneys, simmered softly with onions and carrots inside Worcestershire-thickened stock. Tiling overlapping 3 mm floury potato coins neatly across the crown seals rising lamb stock steam underneath for 90 lidded minutes at 170 °C (340 °F), before opening the lid cleanly and cranking to 200 °C for the crisp golden finale. A quiet 10-minute trivet rest stabilizes molten lamb juices beneath crisp edges beside sharp pickled red cabbage.',
    steps: [
      { phaseTitle: 'Meat Sear & Aromatic Vegetable Base', instruction: 'Preheat oven to 170 °C / 340 °F (fan 150 °C, gas 3). Brown neck of lamb and optional kidney chunks thoroughly in dripping batches inside deep cast-iron casserole; remove, soften sliced onions and carrots 8 min, stir plain flour, then deglaze with lamb stock, Worcestershire sauce, and bay.', timerMinutes: 20, sensoryCue: 'Caramelised brown meat fond dissolves cleanly into thick glossy stock.' },
      { phaseTitle: 'Concentric 3 mm Potato Crown', instruction: 'Return browned lamb cleanly inside pot, then lay peeled 3 mm sliced floury potatoes in neat overlapping concentric circles across entire top; brush evenly with melted butter and scatter flaky sea salt.', timerMinutes: 10, sensoryCue: 'Tight shingled potato roof completely blankets meat beneath buttery sheen.' },
      { phaseTitle: 'Dual-Temp Braise Crisp & 10-Min Rest', instruction: 'Clamp lid tight and bake 90 minutes at 170 °C until meat tenders cleanly; lift lid off, boost oven to 200 °C / 400 °F (fan 180 °C, gas 6) and roast uncovered 60 further minutes until potato edges crisp golden. Rest 10 min before scooping.', timerMinutes: 160, sensoryCue: 'Bottom potatoes turn fondant tender soaked in lamb gravy while top ridges snap blistered gold.' },
    ],
    troubleshooting: [
      { symptom: 'Pale slimy stewed top potato tiles after 2 hours', rootCause: 'Oven lid stayed on full duration or too much stock drowned potato tiles.', immediateFix: 'Stop stock just beneath tile underside and uncover cleanly into 200 °C blast for final 45–60 min.' },
      { symptom: 'Lamb neck cuts feel fibrous stiff instead of melting', rootCause: 'Too lean leg chunks picked instead of marbled collar/neck/chops.', immediateFix: 'Cover tightly again and simmer 30 further minutes—neck collagen needs sustained wet 170 °C heat.' },
      { symptom: 'Thin watery puddle underneath bottom spoons', rootCause: 'Omitted early flour spoon toast into onion fat before adding stock.', immediateFix: 'Simmer open casserole briefly on hob heat at end or serve alongside crusty soaking bread.' },
    ],
    chefTips: [
      'If unable to buy lamb kidneys locally, two oysters or extra smoky bacon trim add authentic historical Lancashire depth.',
      'Sharp crunchy pickled red cabbage sits essential on every Lancashire table cutting oily shoulder richness.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use marbled bone-in lamb neck chops or boneless lamb shoulder cubes alongside high-starch Russet or Maris Piper tubers.',
      structuralBreakers: 'Never use super-lean lamb loin chops (dry chewy after 2 hrs) or sweet waxy salad potatoes for the crispy shingled lid.',
    },
  },
  'shepherds-pie': {
    spoSummary:
      'Authentic Shepherd’s Pie browns 15%-fat minced lamb crisp, simmers Worcestershire-rosemary lamb stock ragout until thick and rests it 10 minutes to skim-set, then pipes dry-steamed Maris Piper egg-yolk mash in crisp ridges roasted 30 minutes at 200 °C.',
    headnote:
      'Differing strictly from beef Cottage Pie across British pub kitchens since the 1850s, genuine Shepherd’s Pie anchors on rich minced lamb cooked deep mahogany over two crucial moisture controls. First, brown raw lamb thoroughly in small batches so meat juices fry crisp rather than steaming pale grey, simmering slowly with rosemary, thyme, tomato purée, and lamb stock before chilling 10 minutes so the ragout forms a subtle surface film supporting warm piped mash cleanly without sinking. Second, dry-steam drained Maris Piper or King Edward potatoes in the hot empty saucepan for 4 full minutes before ricing them straight onto cold salted butter and two rich egg yolks—yielding glossy sculpted peaks that roast blistered bronze in 30 minutes at 200 °C (400 °F). Rest 5 minutes before serving alongside braised red cabbage or garden peas.',
    steps: [
      { phaseTitle: 'Deep Lamb Sear & Rosemary Stock Simmer', instruction: 'Brown coarse lamb mince in batches over hot pan dripping until deeply coloured; pour off excess fat. Soften finely diced onions and carrots 10 min, cook tomato purée and flour 2 min, then return meat with lamb stock, Worcestershire sauce, rosemary, and thyme; simmer 25 min thick, fold peas, and rest 10 minutes.', timerMinutes: 45, sensoryCue: 'Dark glossy lamb ragout settles slightly tacky with herbs fragrant and minimal loose liquid.' },
      { phaseTitle: '4-Min Dry-Steamed Yolk Mash', instruction: 'Boil peeled floury potatoes from cold 1.2% salted water 17 min knife-tender; drain cleanly and leave steaming bone-dry inside hot pan for 4 full minutes. Pass through ricer onto butter, warm milk, and egg yolks.', timerMinutes: 22, sensoryCue: 'Velvety rich golden-yellow mash holds crisp architectural waves off a spoon.' },
      { phaseTitle: 'Fork-Furrowed Topping & 200°C Crisp', instruction: 'Spread resting ragout level inside baking dish, spoon warm mash around edges inward to seal, rough peaks sharply with fork tines, and bake at 200 °C / 400 °F (fan 180 °C, gas 6) for 25–30 minutes until crust turns golden and gravy bubbles up seams; rest 5 min.', timerMinutes: 35, sensoryCue: 'Crisp bronzed fork ridges frame sizzling lamb stock edges.' },
    ],
    troubleshooting: [
      { symptom: 'Dark lamb gravy erupts through middle bursting mash lid', rootCause: 'Piped heavy hot mash straight over runny boiling mince without 10-minute ragout rest.', immediateFix: 'Chill or rest thick meat base 10+ min first and pipe mash from dish perimeter inward sealing edges.' },
      { symptom: 'Crust stays smooth pale paste instead of crispy peaks', rootCause: 'Food-processed elastic gluey potato purée lacked crisp fork scoring and butter dot finish.', immediateFix: 'Always rice dry-steamed potatoes, add two egg yolks, and drag sharp fork ridges lightly brushed with melted butter.' },
      { symptom: 'Greasy orange fat lake floats atop carrots', rootCause: 'Skipped draining excess melted mutton fat after initial mince browning.', immediateFix: 'Tilt pan firmly draining excess rendered oil before vegetables sweat.' },
    ],
    chefTips: [
      'A tiny grating of aged cheddar right across the furrow ridges adds delightful smoky crust without overwhelming lamb.',
      'Reheating next day restores astonishing depth—warm gently at 180 °C covered first then blast uncovered 10 min.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use coarse-ground American or New Zealand lamb shoulder mince (15–20% fat) with Russet-Yukon floury potatoes.',
      structuralBreakers: 'Using beef mince makes Cottage Pie, not Shepherd’s Pie; lean 5% ground lamb turns sawdust chewy.',
    },
  },
  'cottage-pie': {
    spoSummary:
      'Hearty beef Cottage Pie browns marbled beef mince hard in batches with Marmite, Worcestershire sauce, and dark stock before resting 10 minutes under dry-steamed buttered Maris Piper mash roasted golden at 200 °C for 25 minutes.',
    headnote:
      'Born across Georgian rural households when affordable field potatoes offered poor families an edible roof stretching precious roast beef scraps, proper Cottage Pie elevates simple minced chuck through fierce caramelisation and deep umami seasoning. Rather than stewing pallid beef in loose stock, fry 15%-fat mince dry and hot until crisp dark fond forms across the pan bottom—lifting every sweet savoury note with diced carrot, onion, tomato paste, beef stock, Worcestershire sauce, and one quiet spoon of concentrated Marmite yeast extract. Resting the simmered ragout 10 minutes lets gelatine thicken cleanly underneath dry-steamed, butter-whipped Maris Piper potato peaks optionally scattered with sharp mature English cheddar. Roast at 200 °C (400 °F) until bronzed and bubbling, resting 5 minutes before ladling.',
    steps: [
      { phaseTitle: 'Fierce Mince Sear & Marmite Beef Ragout', instruction: 'Brown 15%-fat minced beef hard in hot dripping batches; drain off excess oil. Sweat chopped onion and carrot 10 min, cook flour and tomato purée 2 min, pour beef stock, Marmite, bay, and Worcestershire; simmer 25 min thick, then rest 10 minutes.', timerMinutes: 45, sensoryCue: 'Dark glossy mahogany mince sauce smells rich like slow steak pie filling.' },
      { phaseTitle: 'Dry-Steam 4 Min & Butter-Cheese Mash', instruction: 'Simmer peeled floury chunks from cold salted water 17 min, drain thoroughly, and dry-steam off flame 4 full minutes before ricing with cold diced butter and splash of warm milk.', timerMinutes: 22, sensoryCue: 'Dry powdery snow curls whip cleanly into glossy cloud-soft mash.' },
      { phaseTitle: 'Fork Ridges & 200°C Crisp Crust', instruction: 'Spoon cooled beef mince evenly into baking dish, seal smoothly with fluffy potato mash, drag crisp fork ridges, scatter grated mature cheddar if using, and bake at 200 °C / 400 °F (fan 180 °C, gas 6) 25 minutes until bronze-bubbling; rest 5 min.', timerMinutes: 30, sensoryCue: 'Cheesy brown crust crackles crisp over deep sizzling gravy rims.' },
    ],
    troubleshooting: [
      { symptom: 'Loose mince rolls around pale watery gravy bottom', rootCause: 'Cooked too rapidly with lid shut or skipped 25-min stock reduction.', immediateFix: 'Simmer open wide skillet extra 8 min until dark glaze clings tightly round meat.' },
      { symptom: 'Gummy sticky mash ceiling', rootCause: 'Hand mixer or blender spun hot starch potatoes.', immediateFix: 'Only press potatoes through ricer or hand masher while steam-dried piping hot.' },
      { symptom: 'Bland flat tomato taste despite long cook', rootCause: 'Skipped hard batch beef browning or lacked savoury yeast/Worcestershire lift.', immediateFix: 'Swirl ½ tsp Marmite or aged soy + dash Worcestershire straight into final warm mince.' },
    ],
    chefTips: [
      'Roughly grinding boneless chuck steak once through a coarse butcher plate gives vastly superior bite over fine supermarket tube mince.',
      'Chilling assembled dish before oven baking freezes cleanly for quick rainy-evening suppers.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use 85/15 ground beef chuck with Marmite (or Vegemite/aged mushroom soy) plus Russet-Yukon mash and clothbound Cheddar.',
      structuralBreakers: 'Never use ultra-lean 93/7 beef mince or jarred spaghetti tomato sauce.',
    },
  },
  'steak-ale-pie': {
    spoSummary:
      'Gastropub Steak & Ale Pie braids marbled chuck blade slowly in dark low-IBU English bitter ale for 2 hours, chills the gelatinous stew completely for 30+ minutes so shortcrust pastry stays crisp, and rests baked wedges 10 minutes so thickened gravy holds neatly.',
    headnote:
      'Every honest British pub lives or dies on the crispness and richness of its Steak & Ale Pie—a dish built by pairing tough forequarter chuck blade collagen with slow low-hopped dark English bitter. Two structural physics rules distinguish authentic pub craftsmanship from soggy supermarket pies: first, simmer marbled 4 cm chuck chunks with English mustard and tomato purée in dark bitter/porter—never sharp grapefruit IPA hops that concentrate bitter—for 2 slow hours at 160 °C (320 °F); second, cool the finished ragout completely for at least 30 minutes (or overnight) before laying cold all-butter shortcrust pastry across the dish. Cold filling firms gelatin so pastry butter never melts raw inside steam before blazing 200 °C baking. Rest 10 minutes post-oven before cutting.',
    steps: [
      { phaseTitle: 'Chuck Maillard Sear & Bitter Ale Deglaze', instruction: 'Toss dry chuck cubes neatly in seasoned flour and sear deep mahogany in hot beef dripping batches; transfer to casserole. Sweat onions, carrots, and halved chestnut mushrooms 8 min, add tomato purée and English mustard, then pour dark ale scraping every fond speck cleanly; add beef stock and bay.', timerMinutes: 25, sensoryCue: 'Ale fizz lifts dark roasted crust from cast iron into thick aromatic gravy.' },
      { phaseTitle: '2-Hr Slow Braise & Mandatory 30-Min Cool', instruction: 'Cover tightly and braise at 160 °C / 320 °F (fan 140 °C, gas 3) for 2 hours until chuck tears cleanly with a blunt spoon. Lift casserole out and chill filling completely for 30+ minutes so gravy thickens firm.', timerMinutes: 150, sensoryCue: 'Chilled stew settles thick and gleaming dark ruby-brown like warm gelatine.' },
      { phaseTitle: 'Shortcrust Lid, Steam Vent & 10-Min Rest', instruction: 'Spoon cold filling inside pie dish over central funnel if desired, drape chilled all-butter shortcrust sheet smoothly, trim, crimp, slash steam vent, and brush egg wash. Bake at 200 °C / 400 °F (fan 180 °C, gas 6) 30–35 minutes deep bronze gold; rest 10 min before slicing.', timerMinutes: 45, sensoryCue: 'Crisp flaky buttery rim resists shattering cleanly over hot velvet beef ale gravy.' },
    ],
    troubleshooting: [
      { symptom: 'Pastry lid sags raw and pale grey underneath', rootCause: 'Laid dough directly atop hot steaming beef filling.', immediateFix: 'Always allow braised stew minimum 30 min cooling (overnight ideal) before closing pastry top.' },
      { symptom: 'Pie gravy tastes unexpectedly harsh and bitter', rootCause: 'Cooked with heavily dry-hopped modern IPA beer instead of malty English brown/bitter ale.', immediateFix: 'Whisk 1 tbsp dark brown sugar or redcurrant jelly smoothly into cooled ale base before baking.' },
      { symptom: 'Tough dry chewy beef cubes despite 2 hrs bake', rootCause: 'Supermarket topside/round steak chosen rather than well-marbled forequarter chuck or shin.', immediateFix: 'Continue braising covered 45 further minutes—collagen breaks slow under wet 160 °C heat.' },
    ],
    chefTips: [
      'A classic china pie funnel standing centre-dish vents steam straight upward cleanly while lifting pastry domes proud.',
      'Serve generously next to silk riced Maris Piper mash and overnight marrowfat mushy peas.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use marbled beef chuck roast (blade), Samuel Smith’s Nut Brown / Fuller’s London Pride / Guinness, and cold European-style 82% butter shortcrust.',
      structuralBreakers: 'Never use American craft IPA beers or lean sirloin steak chunks (fibres turn chalky dry after long wet braising).',
    },
  },
  'steak-kidney-pie': {
    spoSummary:
      'Victorian chop-house Steak & Kidney Pie browns beef chuck and trimmed cubed ox kidney hard in dripping, braises gently in stout and Worcestershire for 110 minutes until chilling firm, and bakes under egg-glazed puff pastry before a 10-minute rest.',
    headnote:
      'From Dickensian Fleet Street chop-houses to classic English club tables, Steak & Kidney Pie relies on marrying deep beef collagen with mineral richness of trimmed ox or lamb kidney simmered slowly inside stout gravy. Trimming white tough fibrous cores neatly out of fresh kidney ensures tender juicy chunks free of chewy veins, while browning meat pieces dry-dusted with seasoned flour builds thick mahogany fond prior to adding dry stout, Worcestershire, mustard powder, and hot stock. After slow 160 °C (320 °F) braising yields tender rich meat, probe to confirm cooked meat core >= 70 °C held 2 min on kidney pieces, then cool the rich stew 25+ minutes before resting butter puff pastry across a supportive pie funnel. Allow a calm 10-minute stand post-oven.',
    steps: [
      { phaseTitle: 'Core Trim, Dripping Sear & Stout Braise', instruction: 'Snip tough pale cores out of diced kidneys and dry cleanly with paper; toss alongside chuck cubes in seasoned flour and brown deeply in hot dripping batches. Soften chopped onions, return meat with stout, stock, Worcestershire, and dry mustard; braise covered at 160 °C / 320 °F for 1 hr 45 min.', timerMinutes: 120, sensoryCue: 'Kidney cuts probe >70 °C for 2+ min while thick gravy smells roasted malt-beef.' },
      { phaseTitle: '25-Min Filling Chill & Funnel Lid', instruction: 'Set simmered stew cool for 25+ minutes until steaming stops and gravy thickens. Load cold stew neatly around central pie funnel inside deep pie dish, top with cold puff pastry sheet, crimp neatly, cut small steam hole, and glaze richly with egg.', timerMinutes: 30, sensoryCue: 'Chilled stew stays smooth solid beneath crisp cool pastry lid.' },
      { phaseTitle: '200°C Crisp Golden Rise & 10-Min Rest', instruction: 'Bake cleanly at 200 °C / 400 °F (fan 180 °C, gas 6) for 30–35 minutes until puff towers amber bronze and bubbling gravy smells peppery; rest 10 min on board before serving with mash and peas.', timerMinutes: 40, sensoryCue: 'Shining flaky laminated layers stay buoyant atop hot thick dark peppered filling.' },
    ],
    troubleshooting: [
      { symptom: 'Strong harsh ammoniac flavour inside baked pie', rootCause: 'Stale un-trimmed beef kidney core left attached instead of briskly trimmed fresh offal.', immediateFix: 'Always buy vibrant deep red kidney same day, snip out all central white ducts, and rinse in salted water then pat dry.' },
      { symptom: 'Pastry collapses soggy inside flat gravy bowl', rootCause: 'Puff lid sealed straight onto hot steaming filling without central pie funnel support.', immediateFix: 'Always allow 25+ min cooling + insert upturned heatproof espresso cup or pie funnel in centre.' },
      { symptom: 'Dry chalky tough kidney cubes', rootCause: 'Over-boiled dry after pastry closed at excess 220 °C.', immediateFix: 'Chop kidney smaller (~1.5 cm) so tenderising braise suspends evenly through gelatinous beef stock.' },
    ],
    chefTips: [
      'Lamb kidneys deliver noticeably sweeter, milder richness if cooking for diners hesitant about traditional ox kidney.',
      'Serve hot with plain salted steamed Savoy cabbage and buttery riced potatoes.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Ask specialty European/ethnic butchers for fresh grass-fed veal, lamb, or young beef kidney alongside marbled chuck and Guinness stout.',
      structuralBreakers: 'Never drop frozen watery kidney un-trimmed straight into cold gravy—strong odour ruins the stock.',
    },
  },
  'chicken-mushroom-pie': {
    spoSummary:
      'Chicken & Mushroom Pie poaches skinless chicken thighs 12 minutes to >= 74 °C (165 °F) while gently pan-browning chestnut mushrooms and leeks in butter, binding a glossy tarragon-Dijon velouté rested 15 minutes before baking inside puff pastry for 30 minutes and resting 10 minutes.',
    headnote:
      'Britain’s #1 poll-topping comfort pie transforms humble poultry and woodland mushrooms through careful moisture discipline and clean French-English velouté craft. Using skinless boneless chicken thighs rather than dry white breasts ensures meat stays juicy across double cooking: first simmer gently 12 minutes in seasoned chicken stock until meat hits UK FSA 74 °C (165 °F) in the thickest piece while transferring rich poultry liquor straight into a butter-flour roux, then caramelise sliced chestnut mushrooms and buttered leeks separately so dark natural liquor evaporates without turning creamy tarragon sauce watery grey. Cooling the glossy Dijon cream filling completely for 15 minutes prevents buttery puff pastry from softening underneath before roaring 30 minutes at 200 °C and resting 10 minutes.',
    steps: [
      { phaseTitle: 'Stock Poach >=74°C & Dry Mushroom Brown', instruction: 'Poach chicken thighs gently inside simmering stock for 12 minutes until digital thermometer reads at least 74 °C (165 °F) in thickest cut; lift out to cool slightly before chopping chunky, reserving stock. Sweat sliced leek and chestnut mushrooms hard in butter 8 minutes until mushroom moisture evaporates crisp.', timerMinutes: 20, sensoryCue: 'Mushrooms bronze edge-crisp with zero grey pooled pan broth.' },
      { phaseTitle: 'Tarragon Velouté & 15-Min Chill', instruction: 'Stir flour evenly into mushroom butter cooking 2 min, whisk in hot reserved chicken stock gradually until glassy spoon-thick. Off heat fold double cream, Dijon mustard, chopped tarragon, and diced poached chicken; season boldly and rest 15 minutes to cool.', timerMinutes: 20, sensoryCue: 'Velouté cools pale satin-gold packed thickly with herbs and chunky poultry.' },
      { phaseTitle: 'Puff Seal, 200°C Bake & 10-Min Rest', instruction: 'Spoon cooled creamy filling inside deep pie tin, crown with chilled all-butter puff pastry, crimp rims cleanly, vent centre, brush beaten egg, and bake at 200 °C / 400 °F (fan 180 °C, gas 6) for 25–30 minutes puffed golden brown; rest 10 min before scooping.', timerMinutes: 40, sensoryCue: 'Crumbly layered puff flakes neatly across creamy herbal poultry filling.' },
    ],
    troubleshooting: [
      { symptom: 'Velouté turns runny soup splitting oil dots', rootCause: 'Cream boiled violently after adding off heat or watery button mushrooms boiled inside butter.', immediateFix: 'Always fry mushrooms fiercely first till pan goes dry, then fold cream gently off direct boil.' },
      { symptom: 'Dry stringy poultry shreds', rootCause: 'Skinless chicken breasts simmered furiously at rolling boil.', immediateFix: 'Always choose dark bone-free chicken thighs poached softly just until probing 74 °C.' },
      { symptom: 'Soggy raw pastry under-layer clinging to pie rim', rootCause: 'Baked straight over hot piping sauce without cooling period.', immediateFix: 'Cool creamy filling 15–20 min completely and preheat thick oven shelf crisp.' },
    ],
    chefTips: [
      'Wait until baking day if freezing; unbaked chilled tarragon filling keeps 48 hrs before throwing crispy puff pastry sheet on top.',
      'A crisp bitter watercress salad dressed lightly with sharp cider vinaigrette balances lush cream perfectly.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use boneless skinless chicken thighs, cremini/chestnut mushrooms, fresh French tarragon, and pure butter frozen puff sheets.',
      structuralBreakers: 'Never substitute tinned condensed mushroom soup or skinless white chicken tenders.',
    },
  },
  'cornish-pasty': {
    spoSummary:
      'Authentic PGI-style Cornish Pasty rests butter-and-lard shortcrust 30 minutes, packs strictly raw chopped beef skirt, potato, swede, and onion heavily seasoned with black pepper inside a side-crimped D-shape, bakes 50 minutes at 180 °C, and rests 10 minutes before serving.',
    headnote:
      'Protected under strict UK/EU Geographical Indication rules tracing back to Cornish copper and tin mines, genuine Cornish pasties rely on raw-ingredient steaming physics and traditional heavy rope crimping. Rolling a slightly higher-protein strong bread flour dough enriched equally with cold butter and pig lard creates a robust yet flaky crust sturdy enough to withstand handheld carrying after a mandatory 30-minute gluten rest. Crucially, beef skirt (never minced burger beef!), finely diced floury potato, yellow swede, and onion must enter strictly RAW heavily salted and black-peppered—slowly stewing inside sealed pastry over 50 minutes at 180 °C (350 °F) until meats melt into aromatic natural pepper broth. Always fold along the curved D-side crimp and rest 10 minutes to prevent scalding gravy.',
    steps: [
      { phaseTitle: 'Strong-Flour Pastry & 30-Min Rest', instruction: 'Rub cold salted butter and chilled lard smoothly into strong white bread flour until coarse crumbs form, bring cleanly together with cold water, knead briefly till smooth, wrap tightly and rest cool 30 minutes.', timerMinutes: 35, sensoryCue: 'Firm supple pastry dough releases cleanly with matte lard sheen.' },
      { phaseTitle: 'Raw Skirt Dice & Curved Side Crimp', instruction: 'Toss strictly RAW finely chopped beef skirt (never browned!), raw diced potato, raw diced swede, chopped onion, aggressive sea salt, and cracked black pepper together. Roll dough into four 22 cm discs, mound raw mix onto half of each, dot butter atop, damp edges, fold, and twist 20-pinch rope crimp neatly up curved side.', timerMinutes: 15, sensoryCue: 'Robust pleated crescent rim stands upright along curved perimeter rather than top spine.' },
      { phaseTitle: '180°C Slow Internal Steam & 10-Min Rest', instruction: 'Brush pasties cleanly with beaten egg, prick two clean steam holes along top shoulder, and bake at 180 °C / 350 °F (fan 160 °C, gas 4) for 45–50 minutes deep mahogany gold. Rest 10 minutes on cooling wire before eating hand-warm.', timerMinutes: 60, sensoryCue: 'Internal peppered beef-and-swede steam cooks velvety soft inside self-thickened gravy crust.' },
    ],
    troubleshooting: [
      { symptom: 'Pastry side seam splits leaking raw gravy onto baking tray', rootCause: 'Wet raw filling sat directly on dough edge without dry damp press or small top steam hole cut.', immediateFix: 'Leave clear 2 cm rim around raw pile, brush water lightly on seam, and pierce crisp vent slits aloft.' },
      { symptom: 'Pale dry crumbly beef filling tasting baked not juicy', rootCause: 'Precooked leftover roast beef or low-fat ground mince used instead of raw marbled skirt.', immediateFix: 'Only put RAW marbled skirt/chuck diced 8 mm + 15 g knob butter inside every pasty.' },
      { symptom: 'Hard undercooked crunchy swede chunks', rootCause: 'Cut chunky 2 cm cubes instead of matchbox 6 mm neat dice.', immediateFix: 'Dice dense swede/rutabaga finely (~6 mm) slightly smaller than softer potato bits.' },
    ],
    chefTips: [
      'A classic Cornish rule checks: never boil potatoes or roast meat first—everything raw turns pastry cavity into pressure cooker.',
      'Hold strictly by the thick crunchy rope handle—miners historically discarded the thumb-held crust rim back to knockers underground.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Outside the UK, buy beef outside-skirt or marbled chuck blade (never ground beef), yellow-flesh rutabaga ("swede"), and unbleached bread flour + leaf lard.',
      structuralBreakers: 'Adding carrots, peas, cooked mince, or pie pastry tops turns an authentic Cornish Pasty instantly into an unrecognised pasty pie.',
    },
  },
  'pork-pie': {
    spoSummary:
      'Melton Mowbray Pork Pie pours boiling lard-and-water hot-water crust into strong flour, hand-raises a free-standing barrel around chilled uncured coarsely chopped pork shoulder and bacon, bakes bare at 180 °C for 90 minutes to >= 75 °C core, then funnels hot trotter-gelatine stock inside for an overnight 8-hour chill.',
    headnote:
      'Protected in Leicestershire’s market town of Melton Mowbray, authentic English hunting-pocket Pork Pie showcases three centuries of architectural pastry craft: hand-raised hot-water crust. Pouring boiling pig lard and water straight onto strong bread flour gelatinises surface starch instantly while melted fat stays warm and clay-mouldable, allowing you to hand-raise a self-supporting cylinder standing completely without tins once cooled slightly around a floured jam jar. Inside goes coarse-chopped UNCURED pork shoulder (which bakes natural grey-beige, never pink cured salami style!) balanced gently with smoky bacon, white pepper, nutmeg, and fresh sage until probed >= 75 °C (167 °F). Wait till baked barrel cools to warm before slowly pouring hot pork-bone gelatine stock inside the top vent, enforcing a calm overnight 8-hour chill so crisp amber slices reveal jewel-like jelly mosaics.',
    steps: [
      { phaseTitle: 'Boil Hot-Water Crust & Raise Barrel', instruction: 'Boil lard and salted water briskly until fat melts completely, pour straight onto strong bread flour and knead warm until smooth pliable dough. Reserve one-third covered warm for lid; work remainder cleanly upward around floured glass jar until forming sturdy free-standing shell; chill barrel 20 min firm.', timerMinutes: 30, sensoryCue: 'Warm smooth matte dough holds sharp upright cylinder walls without sagging.' },
      { phaseTitle: 'Pack Coarse Uncured Pork & Bare Bake', instruction: 'Combine coarsely hand-chopped (never minced mush!) uncured pork shoulder and bacon with sage, mace, ginger, white pepper, and salt; pack firmly into chilled shell avoiding air gaps. Lid, crimp edges tightly, cut wide central steam hole, brush beaten egg, and bake bare at 180 °C / 350 °F (fan 160 °C, gas 4) 90 min (glazing twice mid-bake) until core holds 75 °C (167 °F) for 30s.', timerMinutes: 90, sensoryCue: 'Rich mahogany hot-water wall stands bow-curved subtly outside tender spiced grey-pink uncured meat.' },
      { phaseTitle: 'Jelly Funnel Pour & 8-Hr Overnight Set', instruction: 'Cool baked pie on rack 1 hour till lukewarm, bloom gelatine leaves into hot seasoned pork/chicken stock, and pour slowly through paper funnel into steam chimney shaking gently so broth fills every air space. Refrigerate strictly overnight 8+ hours before slicing wedges.', timerMinutes: 480, sensoryCue: 'Clear set golden savoury jelly fills crisp gaps neatly between solid marble pork and crisp pastry.' },
    ],
    troubleshooting: [
      { symptom: 'Paste barrel slumps collapsed mid-bake onto tray', rootCause: 'Oven too fierce early or hot-water dough pressed warm directly without 20-min cool set before loading.', immediateFix: 'Chill raised empty shell 20 min, bake tightly inside loose parchment belly band collar for first 45 min, then peel collar crisp.' },
      { symptom: 'Pork centre turns out dry crumbling gray sawdust', rootCause: 'Supermarket minced sausage meat or cured pink bacon dominated uncured shoulder.', immediateFix: 'Always hand-chop uncured 80/20 fat-to-lean shoulder/belly into ~8 mm cubes so natural pork juices self-baste.' },
      { symptom: 'Pouring jelly leaks straight down through bottom seam cracks', rootCause: 'Poured scorching boiling liquid into dry shell or bottom seam cracked.', immediateFix: 'Pour stock lukewarm (barely liquid 45 °C) slowly 2 tbsp at a time so gelatin seals slight pin-cracks fast.' },
    ],
    chefTips: [
      'Unquestionably tastes strongest cold straight from fridge next day beside yellow piccalilli and sharp English mustard.',
      'Boiling melted lard cleanly prevents flour hydration cracks while creating famous biscuit-crunch walls.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use grass-fed uncured boneless pork butt/shoulder + fresh fatback/belly and pure rendered pig lard with high-protein bread flour.',
      structuralBreakers: 'Never use cold shortcrust butter pastry, food-processor beef/pork paste, or cured nitrated ham sausages.',
    },
  },
  'fish-pie': {
    spoSummary:
      'Coastal Fish Pie gently poaches undyed smoked haddock and firm cod 5 minutes in bay-scented whole milk, uses that smoky poaching liquor to whisk a silky parsley-cream velouté rested 8 minutes beneath dry-steamed Maris Piper cheddar mash baked crisp at 200 °C.',
    headnote:
      'Coastal Friday nights across Britain lean proudly on smoky white fish poached gently in seasoned dairy rather than hard frying. Simmering undyed smoked haddock and firm meaty cod for just 5 minutes inside bay-and-peppercorn whole milk leaves big pearly flakes barely opaque—knowing they finish cooking softly inside the bubbling oven beneath warm potato mash without turning chalky dry. Reusing that infused smoky poaching milk cleanly inside a classic butter-flour roux folded through chopped parsley, raw sweet king prawns, and quartered hard-boiled eggs eliminates the need for bottled stock entirely. Rest the creamy fish filling 8 minutes while dry-steaming drained floury potatoes for 4 minutes before whisking cheese mash cleanly atop edges and roasting 30 minutes at 200 °C until sizzling bronze.',
    steps: [
      { phaseTitle: 'Smoky Milk Infusion & Raw Prawn Fold', instruction: 'Submerge undyed smoked haddock and cod cleanly inside whole milk with bay leaf and peppercorns; bare-simmer 5 minutes only, lift fish gently onto plate to cool and flake big chunks, reserving strained smoky milk.', timerMinutes: 8, sensoryCue: 'Fish barely separates opaque flakes while poaching milk smells smoky herbal.' },
      { phaseTitle: 'Parsley Velouté & 8-Min Cool Set', instruction: 'Melt butter in saucepan, stir flour 2 min pale-sandy, whisk hot reserved milk slowly until creamy thick, then fold chopped flat parsley off heat. Cool sauce 8 minutes before tossing gently with flaked fish, raw prawns, and quartered eggs inside baking dish.', timerMinutes: 14, sensoryCue: 'Velouté feels smooth glossy without scorching skin while gently warming raw prawns.' },
      { phaseTitle: '4-Min Potato Dry-Steam & 200°C Bake', instruction: 'Simmer peeled floury potatoes until tender, drain and dry-steam 4 full min, mash smoothly with butter and milk. Spread gently over fish layer, comb crisp fork waves, scatter grated cheddar, and bake at 200 °C / 400 °F (fan 180 °C, gas 6) 25–30 minutes golden bubbling.', timerMinutes: 35, sensoryCue: 'Amber bubbling cheddar-mash crust seals bubbling silky fish velouté evenly.' },
    ],
    troubleshooting: [
      { symptom: 'Watery clear puddle separates under creamy filling', rootCause: 'Used thawed frozen prawns un-patted wet or skipped boiling raw prawns gently in sauce before baking.', immediateFix: 'Pat thawed prawns crisp bone-dry in clean linen towel and thicken flour roux slightly firmer.' },
      { symptom: 'Dry crumbly chalky white cod shreds', rootCause: 'Over-poached fish 12 minutes in rolling milk before adding 30-minute oven bake.', immediateFix: 'Keep milk barely steaming 4–5 minutes max—oven heat finishes cooking fish seamlessly inside velouté.' },
      { symptom: 'Brown scorched skin sticks on pot bottom during milk sauce', rootCause: 'Added warm milk over roaring burner instead of removing pan briefly to whisk smooth.', immediateFix: 'Whisk initial milk splash cleanly off the burner before returning to low simmer.' },
    ],
    chefTips: [
      'A tiny grating of fresh nutmeg and squeeze of bright lemon lifts smoky haddock cream magically.',
      'Serve alongside buttered garden peas or lightly steamed buttered English spinach.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Choose undyed smoked haddock (Finnan Haddie), wild Atlantic cod/pollock, and cold-water shrimp alongside Russet-Yukon mash.',
      structuralBreakers: 'Never use artificially dyed orange haddock fillets (stained bright chemical yellow-orange sauce) or pre-cooked rubbery shrimp.',
    },
  },
  'cheese-onion-pie': {
    spoSummary:
      'Northern Cheese & Onion Pie sweats thin onion ribbons gently in butter 20 minutes without browning, binds sharp Lancashire or mature cheddar with whole egg, chills shortcrust 30 minutes, bakes 35 minutes at 200 °C, and rests 15 minutes so custard sets cleanly for chippy slices.',
    headnote:
      'Born across northern wartime rationing kitchens when butcher joints grew scarce, Lancashire Cheese & Onion Pie proves butter-sweated onions and crumbly aged cheese deliver deeper savoury satisfaction than many meat pies. The structural trap catches hasty cooks: frying sliced onions over fierce heat turns them sweet dark brown or stringy wet, whereas gentle covered butter-sweating for 20 full minutes breaks pungent sharpness into clean pale-gold softness that absorbs sharp crumbly Tasty Lancashire or extra-mature clothbound cheddar cleanly. Chilling shortcrust pastry 30 minutes prevents shrinking rims, while folding one beaten egg binds loose melted dairy fats together—provided you enforce the critical 15-minute post-oven resting pause so molten egg-cheese custard sets neatly for chip-shop wedges.',
    steps: [
      { phaseTitle: '30-Min Pastry Chill & 20-Min Slow Onion Sweat', instruction: 'Rub cold butter into plain flour and pinch salt cleanly, bring together with icy water, wrap tightly and chill 30 minutes. Meanwhile melt butter over low heat and sweat thinly sliced onions gently 20 minutes until translucent soft with zero brown caramel colour; cool.', timerMinutes: 35, sensoryCue: 'Onions slump silky sweet-pale without crisp crispness or wet water.' },
      { phaseTitle: 'Lancashire Cheese Bind & Lid Seal', instruction: 'Roll half chilled pastry to line a 23 cm pie plate cleanly. Fold grated sharp Lancashire or mature cheddar evenly through cooled onions with beaten whole egg, milk splash, white pepper, and crisp salt. Pile inside shell, brush egg trim, top with pastry disc, crimp, cut steam vent, and glaze top.', timerMinutes: 15, sensoryCue: 'Dense savoury cheese-onion dome supports clean pastry top seam cleanly.' },
      { phaseTitle: '200°C Bake & Mandatory 15-Min Slice Set', instruction: 'Bake cleanly at 200 °C / 400 °F (fan 180 °C, gas 6) for 30–35 minutes until golden bronze; pull onto wire cooling rack and rest 15 full minutes before cutting into tidy northern wedges.', timerMinutes: 45, sensoryCue: 'Crisp shortcrust encloses lush sliceable golden cheese custard without oil leaks.' },
    ],
    troubleshooting: [
      { symptom: 'Oily grease separates weeping across pastry base', rootCause: 'Baked straight into molten plate and cut steaming piping hot before resting 15 minutes.', immediateFix: 'Wait strictly 15 min off oven heat—egg custard rebinds rendered cheddar fat cleanly as it drops toward warm-serve.' },
      { symptom: 'Raw crunchy bitter onion strings inside soft pie', rootCause: 'Added half-cooked onions after 5 minutes sweating instead of 20 gentle min.', immediateFix: 'Patience makes the pie: onions must collapse utterly pale soft before touching cheese.' },
      { symptom: 'Mild tasteless filling lacking northern punch', rootCause: 'Used bland mild block supermarket cheddar.', immediateFix: 'Use genuinely aged Tasty Lancashire or extra-mature crumbly clothbound cheddar boosted with pinch cayenne or English mustard.' },
    ],
    chefTips: [
      'Serving hot wedges straight next to steaming northern mushy peas, fat chippy chips, and sharp malt vinegar hits pure pub comfort.',
      'Pre-shredding cold whole block cheese freshly prevents starchy bagged anti-caking dust from dulling texture.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Abroad, blend 70% aged sharp English/Vermont white cheddar with 30% crumbly tangy feta or dry Monterey Jack for Lancashire tang.',
      structuralBreakers: 'Never use mild bagged pre-shredded yellow mozzarella blends (gluey rubber) or caramelised brown French soup onions.',
    },
  },
  'steak-kidney-pudding': {
    spoSummary:
      'Victorian Steak & Kidney Pudding binds shredded beef suet and self-raising flour into soft pastry inside a greased basin packed tightly with raw floured chuck, trimmed kidneys, onions, and stock, steamed continuously 4 hours until pale velvety suet flows rich gravy upon first slice, resting 10 minutes.',
    headnote:
      'Preserved fondly on Fleet Street tavern menus since the Victorian era, traditional steamed Steak & Kidney Pudding contrasts starkly against baked crisp pastry pies by harnessing pure shredded beef suet hydration. Binding dry kidney suet grains gently with self-raising flour and cold water lines a buttered porcelain basin seamlessly without melting prematurely until submerged boiling water steams upward for 4 unbroken hours. Packing strictly raw flour-dusted chuck steak, snipped kidney chunks, sweet chopped onions, Worcestershire, and rich beef stock inside the suet belly creates its own magical pressure cooker: meat collagen dissolves totally spoon-tender straight into thickening sauce inside a pillowy, pale ivory suet sponge. Cool off steamer heat cleanly for 10–15 minutes before inverting dramatically.',
    steps: [
      { phaseTitle: 'Suet Pastry Line & Raw Flour Pack', instruction: 'Stir self-raising flour, dry shredded beef kidney suet, and sea salt cleanly together, mixing gently with cold water to form soft smooth pastry. Roll two-thirds out carefully to line a well-buttered 1.2-litre porcelain pudding basin neatly.', timerMinutes: 15, sensoryCue: 'Cool speckled pale pastry sits plush across basin walls with overhanging rim.' },
      { phaseTitle: 'Tight Meat Load & Pleated Foil Collar', instruction: 'Toss marbled diced chuck steak and snipped kidney cleanly in seasoned flour, pack firmly inside pastry alongside chopped onion, and pour mixed beef stock, Worcestershire sauce, and dry mustard up to 1.5 cm below top rim. Seal dampened rolled lid neatly and cover with double pleated parchment and foil tied securely with kitchen twine.', timerMinutes: 20, sensoryCue: 'Firmly wrapped domed foil pleat leaves clear room for suet sponge steam-rise.' },
      { phaseTitle: '4-Hr Gentle Simmer Steam & 10-Min Invert Rest', instruction: 'Stand neatly on upturned saucer inside deep lidded pot filled halfway with boiling water; steam gently 4 hours topping up kettle boiling water hourly (verify >= 70 °C/2-min kidney safety if probed before wrap or continuous high simmer). Lift carefully, rest 10–15 min to settle molten broth, invert onto hot platter and carve cleanly.', timerMinutes: 255, sensoryCue: 'Tender snowy ivory suet sponge slices cleanly releasing dark bubbling Worcestershire gravy.' },
    ],
    troubleshooting: [
      { symptom: 'Bottom pot runs bone dry scorching scorching basin cracked', rootCause: 'Steamed furiously high without hourly boiling kettle water check.', immediateFix: 'Place crumpled foil/saucer trivet below basin and check water level faithfully every 60 minutes.' },
      { symptom: 'Pudding bursts leaking brown gravy into boiling pot water', rootCause: 'Pushed thin pastry lid seams dry without damp edge finger-pinch or forgot pleated foil expand space.', immediateFix: 'Dampen overhanging suet rim gently with cold water and press top lid cleanly tight before string-tying pleated cover.' },
      { symptom: 'Pasty heavy wet dough pudding jacket', rootCause: 'Water ratio far exceeded dry flour-suet absorption or boiled furiously cold.', immediateFix: 'Ensure steamer water holds brisk steady simmer from minute one and let basin rest 10 min out of steam before cutting.' },
    ],
    chefTips: [
      'Never cook meat before sealing—raw floured beef juices emulsify directly inside the basin crust creating unmistakable velvet liquor.',
      'Steamed seasonal Savoy greens and floury boiled potatoes sit ideal alongside cutting rich beef dripping sauce.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Seek genuine dry shredded beef kidney suet (Atora UK boxes online or local butcher frozen leaf suet) + marbled beef chuck.',
      structuralBreakers: 'Never attempt boiled suet puddings using soft butter or vegetable margarine—fats melt cleanly away into water leaving solid flour cement.',
    },
  },
  'bangers-and-mash': {
    spoSummary:
      'Bangers & Mash cooks unpricked coarse Cumberland or Lincolnshire sausages gently in a cool cast-iron pan to reach 75 °C (167 °F) for 30s followed by a 5-minute warm rest, pouring drippings into a patient 35-minute amber onion gravy served over riced, 4-minute steam-dried Maris Piper butter mash.',
    headnote:
      'Earned its cheeky "bangers" nickname during World War I meat shortages when high water-to-rusk sausage links exploded noisily over hot flame, proper Bangers & Mash defeats bursting through calm fat rendering. Starting unpricked coarse Cumberland or Lincolnshire hog-casing sausages inside barely warm cast-iron fat (155 °C / 310 °F) melts intramuscular pork fat smoothly without flashing seam steam, hitting UK FSA 75 °C (167 °F) core tenderness before a mandatory 5-minute off-heat rest frees savoury drippings straight into your 35-minute caramelised balsamic onion gravy. Meanwhile, peeling Maris Piper or King Edward potatoes in cold salted water, draining and steam-drying 4 full minutes off heat before pressing once through a ricer onto cold diced butter and warm milk ensures cloud-soft silk. Abroad, choose >=80% coarse pork-rusk bangers and Russet-Yukon blends.',
    steps: [
      { phaseTitle: '35-Min Amber Caramelised Onions', instruction: 'Slice three onions thinly into even half-moons. Melt butter over low-medium heat with tsp caster sugar and generous sea salt, sweating patiently 20–25 minutes stirring periodically until deep amber mahogany jam forms. Do not rush.', timerMinutes: 25, sensoryCue: 'Water steams completely off; onion sugars glow deep golden bronze smelling deeply sweet.' },
      { phaseTitle: 'Cold-Pan Unpricked Bangers & Potato Boil', instruction: 'Place whole unpricked sausages inside a barely warmed 30 cm cast-iron skillet with a light oil smear over medium-low flame (155 °C / 310 °F); turn gently 15–18 minutes until evenly brown and probe hits 75 °C (167 °F) for 30s. Simultaneously boil chunked Maris Pipers from cold 1.2% salted water 16–18 minutes until knife-tender.', timerMinutes: 18, sensoryCue: 'Taut skins shine blister-free chestnut bronze; potatoes yield cleanly off knife tip.' },
      { phaseTitle: '5-Min Sausage Rest, Drip Gravy & 4-Min Dry Mash', instruction: 'Lift sausages onto warm plate resting 5 full minutes while stirring flour 60s into caramelised onions, whisking hot beef stock, balsamic vinegar, thyme, and resting sausage drippings 5–7 minutes glossy. Drain potatoes thoroughly, steam-dry cleanly 4 minutes off hob, rice onto cold diced butter first, then whip warm milk and plate proudly beside buttered peas.', timerMinutes: 9, sensoryCue: 'Glossy velvety onion gravy coats warm spoon; crisp mash curls dissolve smooth cleanly without starch glue.' },
    ],
    troubleshooting: [
      { symptom: 'Natural casings tear loudly spurting clear juices early', rootCause: 'Sausages dropped into smoking-hot skillet or poked clean with sharp fork prongs.', immediateFix: 'Turn flame straight down and lift punctured sausages early once core hits 75 °C wrapping warm.' },
      { symptom: 'Stretchy grey wallpaper-paste mashed potatoes', rootCause: 'Pushed hot wet potatoes straight into electric food processor or dumped cold milk early before butter fat coated starch.', immediateFix: 'Only steam-dry chunks full 4 min cleanly, pass via manual potato ricer, and fold cold butter BEFORE warm whole milk.' },
      { symptom: 'Pale thin watery onion soup instead of thick shiny gravy', rootCause: 'Started adding stock at 8 minutes when onions looked merely yellow translucent.', immediateFix: 'Simmer open gravy briskly 6 further minutes whisking in 1/2 tsp Marmite + tiny cold butter knob gloss.' },
    ],
    chefTips: [
      'Always stir resting sausage juices from the platter straight back into finishing onion gravy.',
      'A sharp smear of freshly mixed Colman’s English mustard across the plate edge cuts deep fat richness cleanly.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Ask independent butchers for unsmoked coarse pork shoulder-belly bangers (with breadcrumb rusk, sage, nutmeg) and pair 65% Russet + 35% Yukon Gold potatoes.',
      structuralBreakers: 'Never substitute garlic-fennel Italian links, sweet American maple sausages, or wet waxy red potatoes in mash.',
    },
  },
  'fish-and-chips': {
    spoSummary:
      'Chippy-grade Fish & Chips pairs twice-cooked Maris Piper batons—soaked 30 minutes to wash excess sugar, blanched pale at 130 °C, rested 5 minutes, and refried crisp at 190 °C—alongside flaky white cod dipped in ice-cold lager batter fried 7 minutes at 180 °C and drained on a wire rack.',
    headnote:
      'Saved from wartime rationing lists to preserve national morale, classic coastal Fish & Chips relies entirely on temperature separation and starch dehydration across two distinct frying baths. Thick-cut Maris Piper batons must soak 30 minutes inside cold water before drying utterly bone-dry so surface sugars never scorch black early during soft 130 °C (265 °F) blanching; cooling blanched chips cleanly allows cooked gelatinised starches to set into micro-crusts waiting to shatter crisp during the roaring 190 °C (375 °F) second drop. Meanwhile, whisking plain flour briskly with icy-cold lager moments before dipping salted flour-dusted cod triggers thermal shock at 180 °C (355 °F)—locking brittle airy gold armour safely round moist pearly fillets drained strictly over open wire racks beside vinegar and marrowfat peas.',
    steps: [
      { phaseTitle: '30-Min Chip Rinse & Soft 130°C Blanch', instruction: 'Slice Maris Piper potatoes into thick even 1.5 cm batons, soak 30 minutes in icy water, drain, and pat utterly bone-dry inside clean tea towels. Heat pure dripping or sunflower oil to 130 °C (265 °F) and fry chips 6–8 minutes pale soft without colour; drain onto wide lined tray and rest 5 minutes.', timerMinutes: 38, sensoryCue: 'Potatoes turn uniformly velvety soft inside pale cream outer skin without crisp edges.' },
      { phaseTitle: 'Ice-Cold Lager Batter & 180°C Fish Fry', instruction: 'Raise fryer oil cleanly to 180 °C (355 °F). Whisk plain flour, baking powder, and salt, pouring icy lager in briskly leaving pea-sized lumps cleanly intact. Pat thick cod fillets bone-dry, dredge lightly in dusted plain flour, plunge cleanly through cold batter, and lower smoothly away from you frying 6–8 minutes deep amber crisp; drain atop wire rack.', timerMinutes: 10, sensoryCue: 'Airy blistered batter sings brittle crackle over opaque pearly cod flakes.' },
      { phaseTitle: '190°C Crisp Chip Refry & Malt Vinegar', instruction: 'Crank oil sharply to 190 °C (375 °F), drop rested blanched chips back in for 3–4 minutes until audible bronze crunch sounds cleanly, drain briefly over wire basket, salt lavishly, douse generously with brewed barley malt vinegar, and serve hot beside marrowfat mushy peas and lemon.', timerMinutes: 5, sensoryCue: 'Shattering crisp outside batons crack cleanly to soft steaming starch centres.' },
    ],
    troubleshooting: [
      { symptom: 'Batter slips cleanly off fish fillets like loose soggy blanket', rootCause: 'Skipped patting wet cod bone-dry and omitted light dry plain-flour pre-dredge before batter dip.', immediateFix: 'Always dry fish surfaces crisply on paper, dust light dry plain flour evenly, shake excess, and immediately dunk chilled batter.' },
      { symptom: 'Soft limp steamed chips collapsing within two minutes', rootCause: 'Attempted single-stage fry or drained thick fish on soggy grease-trapped kitchen paper.', immediateFix: 'Strictly observe double-fry temperatures (130 °C blanch then 190 °C crisp) and rest finished fried food solely over airy metal wire racks.' },
      { symptom: 'Thick doughy heavy breading instead of glass crackle', rootCause: 'Mixed smooth resting pancake batter early at room temperature instead of ice-cold lager shock.', immediateFix: 'Keep lager bottle icy in freezer 20 min before dunking directly into hot vat within 3 minutes.' },
    ],
    chefTips: [
      'Traditional Yorkshire chip shops swear solely by clarified pure beef dripping yielding unmatched nutty aroma and golden glass armour.',
      'Hold finished cod fillets warm inside a 100 °C low oven on an open wire cooling rack while crisp second chip fry finishes in 3 minutes.',
    ],
    substitutionLimits: {
      validExpatSubs: 'Use wild Alaskan cod, haddock, or Atlantic pollock fillets paired with high-starch Idaho Russet potatoes and pilsner/lager.',
      structuralBreakers: 'Never fry creamy pale chips inside low-smoke virgin olive oil or use waxy yellow boiling potatoes (turn burnt brown limp).',
    },
  },
};
