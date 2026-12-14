// Bangers & Mash (bangersandmash.uk) Client Kitchen Engine v2.2.0-gm
// Potato Cultivar Mash Calculator, Sausage-to-Gravy Pairing Calculator, Dual UK/US Toggle & Scaler,
// Wake Lock Cook Mode, Web Audio Step Timers, 5-Aisle Smart Grocery Aggregator, 18-Chip Reverse-Pantry Matcher,
// 8 Butcher Counter Modals, [en-GB] Web Speech, Scoped Offline PWA (/sw.js) & 8 Deterministic WebMCP Tools.

(() => {
  'use strict';

  const normalize = (s) =>
    String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  function fmtNum(val) {
    if (!Number.isFinite(val)) return '';
    if (Math.abs(val - Math.round(val)) < 0.04) return String(Math.round(val));
    const fracs = [[0.25, '1/4'], [0.33, '1/3'], [0.5, '1/2'], [0.67, '2/3'], [0.75, '3/4']];
    const whole = Math.floor(val);
    const rem = val - whole;
    for (const [f, label] of fracs) {
      if (Math.abs(rem - f) < 0.07) return whole > 0 ? `${whole} ${label}` : label;
    }
    return String(Math.round(val * 10) / 10);
  }

  // ---------------- Pure Calculators (Shared by UI & WebMCP) ----------------

  const CULTIVARS = {
    'maris-piper': { name: 'Maris Piper (UK Gold Standard)', boilMin: 17, steamMin: 4, liquidMult: 1.0, tool: 'Pass hot steam-dried cubes ONCE through a fine-mesh potato ricer (never blitz).' },
    'king-edward': { name: 'King Edward (UK Velvet)', boilMin: 16, steamMin: 4, liquidMult: 1.0, tool: 'Rice immediately after the 4-minute steam-dry; absorbs high butter percentage.' },
    'russet-yukon-blend': { name: 'US Expat Blend (65% Russet + 35% Yukon Gold)', boilMin: 17, steamMin: 4, liquidMult: 1.0, tool: 'Russets match Maris Piper starch fluff; Yukon Gold adds natural gold sheen.' },
    'yukon-gold': { name: 'Yukon Gold / Desiree (Medium Starch)', boilMin: 15, steamMin: 3, liquidMult: 0.85, tool: 'Reduce dairy liquid by 15% and fold gently—over-beating turns medium starch elastic.' },
  };
  const STYLES = {
    'classic-pub': { label: 'Classic Pub Butter Mash', butterPct: 0.12, milkPct: 0.14, note: 'Beat cold diced unsalted butter in BEFORE pouring warmed whole milk; season with white pepper.' },
    'pomme-puree': { label: 'Gastropub Rich Pomme Purée (35% Butter)', butterPct: 0.35, milkPct: 0.16, note: 'Push riced mash through a drum sieve (tamis) and fold cold diced butter over warm low heat until satin-smooth.' },
    'mustard-horseradish': { label: 'Wholegrain Mustard & Horseradish Mash', butterPct: 0.12, milkPct: 0.13, note: 'Fold 1.5 tbsp wholegrain mustard + 1 tsp creamed horseradish + chives per kg off-heat.' },
    champ: { label: 'Scallion Champ', butterPct: 0.14, milkPct: 0.18, note: 'Steep thinly sliced spring onions inside simmering whole milk 3 min before beating into riced mash.' },
    colcannon: { label: 'Savoy Cabbage Colcannon', butterPct: 0.15, milkPct: 0.14, note: 'Wilt shredded Savoy cabbage dry in salted butter separately before folding gently into hot mash.' },
    'dairy-free-olive': { label: 'Dairy-Free Roasted Garlic & Olive Oil Mash', butterPct: 0.10, milkPct: 0.14, note: 'Substitute extra-virgin olive oil for butter and warm starchy potato cooking water for milk.' },
  };

  function calculateMashCultivarRatios({ cultivar = 'maris-piper', style = 'classic-pub', potatoGrams = 1000 } = {}) {
    const cv = CULTIVARS[cultivar] || CULTIVARS['maris-piper'];
    const st = STYLES[style] || STYLES['classic-pub'];
    const g = Math.max(400, Math.min(3500, Number(potatoGrams) || 1000));
    const butterG = Math.round(g * st.butterPct);
    const dairyMl = Math.round(g * st.milkPct * cv.liquidMult);
    const waterL = Number(((g / 1000) * 1.8).toFixed(1));
    const waterSaltG = Math.round(waterL * 12);
    return {
      cultivar: cv.name,
      style: st.label,
      potatoGrams: g,
      potatoLb: Number((g / 453.592).toFixed(1)),
      coldWaterLitres: waterL,
      boilingSaltGrams: waterSaltG,
      boilMinutes: cv.boilMin,
      steamDryMinutes: cv.steamMin,
      butterGrams: butterG,
      butterOz: Number((butterG / 28.3495).toFixed(1)),
      warmMilkMl: dairyMl,
      warmMilkCups: Number((dairyMl / 240).toFixed(2)),
      toolRule: cv.tool,
      finishNote: st.note,
    };
  }

  const SAUSAGE_PAIRS = {
    'cumberland-pgi': { name: 'Cumberland PGI Pork Coil', searMin: 18, tempC: 155, tempF: 310, restMin: 5, fsa: 'UK FSA: Probe 75 °C (167 °F) for 30s or 70 °C (158 °F) for 2 min; never prick natural hog casings.', gravy: 'Dark Bitter Ale & 35-Min Amber Onion Gravy', why: 'Cracked black pepper and mace inside coarse pork collar balance roasted malt bitterness and onion fond sweetness.' },
    'lincolnshire-sage': { name: 'Lincolnshire Sage Bangers', searMin: 17, tempC: 155, tempF: 310, restMin: 5, fsa: 'UK FSA: 75 °C (167 °F) core for 30s; slow render so sage oils bloom evenly.', gravy: 'Roasted Shallot, Sage & Bone-Stock Pub Gravy', why: 'Dalmatian sage inside biscuit rusk pairs cleanly with thyme and rich beef-bone stock.' },
    'gloucester-apple': { name: 'West Country Gloucester Pork & Herb', searMin: 16, tempC: 155, tempF: 310, restMin: 5, fsa: 'UK FSA: 75 °C (167 °F) core probe + 5-min platter rest.', gravy: 'Dry Somerset Cider & Wholegrain Mustard Onion Jus', why: 'Orchard acidity lifts sweet Gloucester pork fat while grainy mustard brightens colcannon.' },
    'newmarket-herb': { name: 'Newmarket East Anglian Spice Links', searMin: 16, tempC: 160, tempF: 320, restMin: 5, fsa: 'UK FSA: 75 °C (167 °F) core; undisturbed 4-min turn intervals.', gravy: 'Mushroom Ketchup, Thyme & Red Onion Gravy', why: 'Warm nutmeg and white pepper shine under fermented mushroom ketchup umami.' },
    'venison-game': { name: 'Wild Boar / Venison & Juniper Sausages', searMin: 14, tempC: 150, tempF: 300, restMin: 6, fsa: 'Lean game tights fast—gentle 150 °C sear + thermometer check to 75 °C + 6-min rest.', gravy: 'Redcurrant, Ruby Port & Shallot Game Jus', why: 'Tart redcurrant glaze cuts lean venison richness alongside butter-heavy mash.' },
    'glamorgan-veg': { name: 'Glamorgan Caerphilly & Leek (Vegetarian)', searMin: 10, tempC: 175, tempF: 350, restMin: 3, fsa: 'Golden sear 175 °C to 75 °C steaming core; drain 3 min on wire rack.', gravy: 'Roasted Mushroom, Caramelised Leek & Marmite Vegetable Gravy', why: 'Yeast-extract Marmite and chestnut mushrooms replicate deep pub gravy backbone.' },
  };

  function pairSausageAndGravy({ sausageStyle = 'cumberland-pgi', count = 8, method = 'cast-iron-pan' } = {}) {
    const sp = SAUSAGE_PAIRS[sausageStyle] || SAUSAGE_PAIRS['cumberland-pgi'];
    const n = Math.max(2, Math.min(24, Number(count) || 8));
    const isOven = method === 'sheet-pan-oven';
    const cookMinutes = isOven ? sp.searMin + 6 : sp.searMin;
    const tempC = isOven ? 190 : sp.tempC;
    const tempF = isOven ? 375 : sp.tempF;
    return {
      sausageStyle: sp.name,
      count: n,
      cookingMethod: isOven ? '200 °C / 180 °C Fan Oven Tray' : 'Cold-Start Heavy Cast-Iron Frying Pan',
      searTempC: tempC,
      searTempF: tempF,
      cookMinutes,
      mandatoryRestMinutes: sp.restMin,
      totalActivePlusRestMin: cookMinutes + sp.restMin,
      recommendedGravy: sp.gravy,
      whyItWorks: sp.why,
      fsaRule: sp.fsa,
    };
  }

  function checkSausageRestingAndFsaTemp({ item = 'pork-sausages' } = {}) {
    const q = normalize(item);
    if (/liver|pate/.test(q)) {
      return { item, targetC: 70, targetF: 158, holdMinutes: 2, restMinutes: 3, rule: 'UK FSA Offal Rule: Probe thickest liver piece at 70 °C (158 °F) and hold for 2 full minutes; never rely on sear duration or colour.' };
    }
    if (/goose/.test(q)) {
      return { item, targetC: 74, targetF: 165, holdMinutes: 0.5, restMinutes: 30, rule: 'Probe breast, inner thigh, wing crease, AND stuffing core to >=74 °C (165 °F) BEFORE resting 30 minutes under loose foil.' };
    }
    if (/lamb/.test(q)) {
      return { item, targetC: 70, targetF: 158, holdMinutes: 2, restMinutes: 20, rule: 'Pierced garlic/rosemary leg of lamb must hold >=70 °C for 2 minutes away from bone before its 20-minute foil rest.' };
    }
    if (/bubble|squeak|mash|leftover/.test(q)) {
      return { item, targetC: 75, targetF: 167, holdMinutes: 0.5, restMinutes: 2, rule: 'Cool leftovers within 90 min, chill <=2 days, reheat piping hot to 75 °C (167 °F) for 30s ONCE only.' };
    }
    return { item, targetC: 75, targetF: 167, holdMinutes: 0.5, restMinutes: 5, rule: 'UK FSA Pork Sausage Rule: Render slowly at 150–160 °C without pricking casings; probe 75 °C (167 °F) for 30s (or 70 °C / 2 min) and rest 5 min off heat.' };
  }

  const BUTCHER_SPECS = {
    'cumberland-pgi-coil': {
      code: '>=80% Coarse Pork · Rusk · Hog Casing Coil',
      title: 'Cumberland Sausage (PGI)',
      script: 'Could I have coarse-minced pork shoulder (~80% lean / 20% belly fat) with dry biscuit rusk, cracked black pepper, mace, and nutmeg stuffed loosely into unlinked natural hog casings?',
      avoid: 'Avoid fine emulsified hot-dog pork, collagen skins, or sweet maple/fennel Italian links.',
    },
    'lincolnshire-sage-bangers': {
      code: '75–85% Pork Shoulder · Rubbed Sage · Rusk',
      title: 'Lincolnshire Sage Bangers',
      script: 'Do you carry coarse-ground British pork breakfast or pub sausages seasoned with rubbed sage, white pepper, and dry pinhead rusk in natural casings?',
      avoid: 'Avoid sweetened maple breakfast links or heavy garlic sausage.',
    },
    'maris-piper-king-edward': {
      code: 'High Dry-Matter Floury (~22% Starch)',
      title: 'Maris Piper / King Edward (or Russet + Yukon Blend)',
      script: 'For traditional pub mash and crisp roasties: Maris Piper or King Edward potatoes in the UK, or 65% US Russet Burbank blended with 35% Yukon Gold.',
      avoid: 'Avoid waxy salad potatoes (Charlotte / Red Bliss)—starchy pub mash turns gluey.',
    },
    'beef-dripping-roasting': {
      code: 'Pure Rendered Beef Tallow / Kidney Suet',
      title: 'Beef Dripping & Shredded Suet',
      script: 'Do you stock unseasoned rendered beef dripping / tallow for 230 °C Yorkshire puddings, or dry shredded kidney suet (Atora) at the butcher counter?',
      avoid: 'Avoid butter-flavoured shortening or salted dripping with pan gelatin left unclarified.',
    },
    'sirloin-braising-skirt': {
      code: '21–28 Day Wing Rib / Chuck Blade / Skirt',
      title: 'Sunday Roast Sirloin, Pie Chuck & Cornish Skirt',
      script: 'Could I have a bone-in dry-aged rib/sirloin roast (with 1–2 hr temper note), marbled beef chuck for Steak & Ale Pie, or raw flat beef skirt for Cornish pasties?',
      avoid: 'Avoid lean eye-round steaks in 2-hour pies or slow stews.',
    },
    'bury-black-pudding-chub': {
      code: 'Whole 500 g Ring + Fine Biscuit Rusk',
      title: 'Bury Black Pudding & Sausage Rusk',
      script: 'Do you stock whole uncut Bury or Stornoway black pudding rings (for thick 1.5–2 cm slices) and fine dry butcher’s sausage rusk?',
      avoid: 'Avoid thin <8 mm pre-sliced packs that crisp brittle before heating.',
    },
    'british-bitter-ale-malt': {
      code: 'Malty Low-IBU Ale · Marrowfat Peas · Malt Vinegar',
      title: 'English Bitter Ale, Marrowfats & Malt Vinegar',
      script: 'Looking for malty low-hop English amber ale/porter (like Fuller’s London Pride or Guinness), dried marrowfat peas, and brewed barley malt vinegar.',
      avoid: 'Never reduce citrus IPAs in onion gravy (turns harsh and bitter).',
    },
    'glamorgan-caerphilly-expat': {
      code: 'Crumbly Caerphilly / Lancashire + Aged Cheddar',
      title: 'Clothbound Cheddar, Lancashire & Caerphilly',
      script: 'I need whole un-waxed blocks of aged English Cheddar plus crumbly Tasty Lancashire, Wensleydale, or Caerphilly (never pre-grated anti-caked cheese).',
      avoid: 'Avoid pre-shredded starch-dusted bags that fail to melt smoothly in Welsh rarebit.',
    },
  };

  // ---------------- Audio Chime + Step Timers ----------------

  let timerInterval = null;
  let timerRemaining = 0;
  let timerPaused = false;

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.36);
      });
    } catch (_) {}
  }

  function startTimer(minutes, label) {
    const bar = document.getElementById('bm-timer-bar');
    const clock = document.getElementById('bm-timer-clock');
    const meta = document.getElementById('bm-timer-label');
    if (!bar || !clock) return;
    clearInterval(timerInterval);
    timerRemaining = Math.max(1, Math.round(minutes * 60));
    timerPaused = false;
    bar.hidden = false;
    if (meta) meta.textContent = label || 'Gastropub Timer';
    const render = () => {
      const m = Math.floor(timerRemaining / 60);
      const s = timerRemaining % 60;
      clock.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };
    render();
    timerInterval = setInterval(() => {
      if (timerPaused) return;
      timerRemaining--;
      render();
      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        clock.textContent = 'DONE';
        playChime();
      }
    }, 1000);
  }

  document.getElementById('bm-timer-pause')?.addEventListener('click', (e) => {
    timerPaused = !timerPaused;
    e.currentTarget.textContent = timerPaused ? 'Resume' : 'Pause';
  });
  document.getElementById('bm-timer-close')?.addEventListener('click', () => {
    clearInterval(timerInterval);
    const bar = document.getElementById('bm-timer-bar');
    if (bar) bar.hidden = true;
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start-timer]');
    if (!btn) return;
    e.stopPropagation();
    const mins = parseFloat(btn.dataset.startTimer);
    if (mins > 0) startTimer(mins, btn.dataset.timerLabel || 'Kitchen Timer');
  });

  // ---------------- Bind Micro-Tool A: Potato Mash Cultivar Calculator ----------------

  document.querySelectorAll('[data-mash-calc]').forEach((root) => {
    const form = root.querySelector('[data-mash-form]');
    const cultEl = root.querySelector('[data-mash-cultivar]');
    const styleEl = root.querySelector('[data-mash-style]');
    const weightEl = root.querySelector('[data-mash-weight]');
    const outBox = root.querySelector('[data-mash-output]');
    if (!form || !outBox) return;

    const renderCalc = () => {
      const res = calculateMashCultivarRatios({
        cultivar: cultEl?.value || 'maris-piper',
        style: styleEl?.value || 'classic-pub',
        potatoGrams: parseFloat(weightEl?.value || '1000'),
      });
      outBox.innerHTML = `<div class="calc-metrics tabular">
        <div class="calc-metric"><strong>${res.boilMinutes} min + ${res.steamDryMinutes} min dry</strong><span>Boil &amp; Steam-Dry Window</span></div>
        <div class="calc-metric"><strong>${res.butterGrams} g (${res.butterOz} oz)</strong><span>Cold Diced Butter (Fold First)</span></div>
        <div class="calc-metric"><strong>${res.warmMilkMl} ml (${res.warmMilkCups} cups)</strong><span>Warm Whole Milk / Cream</span></div>
        <div class="calc-metric"><strong>${res.coldWaterLitres} L / ${res.boilingSaltGrams} g salt</strong><span>1.2% Cold Salted Water</span></div>
      </div>
      <p style="margin:6px 0 4px"><strong>Ricer Rule (${res.cultivar}):</strong> ${res.toolRule}</p>
      <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)"><strong>${res.style}:</strong> ${res.finishNote}</p>`;
      return res;
    };

    [cultEl, styleEl, weightEl].forEach((el) => {
      el?.addEventListener('input', renderCalc);
      el?.addEventListener('change', renderCalc);
    });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const res = renderCalc();
      if (ev.agentInvoked && typeof ev.respondWith === 'function') {
        ev.respondWith(Promise.resolve(res));
      }
    });
    renderCalc();
  });

  // ---------------- Bind Micro-Tool B: Sausage-to-Gravy Pairing & Resting Calculator ----------------

  document.querySelectorAll('[data-gravy-calc]').forEach((root) => {
    const form = root.querySelector('[data-gravy-form]');
    const styleEl = root.querySelector('[data-gravy-sausage]');
    const countEl = root.querySelector('[data-gravy-count]');
    const methodEl = root.querySelector('[data-gravy-method]');
    const outBox = root.querySelector('[data-gravy-output]');
    if (!form || !outBox) return;

    const renderGravy = () => {
      const res = pairSausageAndGravy({
        sausageStyle: styleEl?.value || 'cumberland-pgi',
        count: parseInt(countEl?.value || '8', 10),
        method: methodEl?.value || 'cast-iron-pan',
      });
      outBox.innerHTML = `<div class="calc-metrics tabular">
        <div class="calc-metric"><strong>${res.searTempC} °C (${res.searTempF} °F)</strong><span>Render Heat (${res.cookingMethod})</span></div>
        <div class="calc-metric"><strong>${res.cookMinutes} min</strong><span>Gentle Sear / Bake Time</span></div>
        <div class="calc-metric"><strong>${res.mandatoryRestMinutes} min Rest</strong><span>Off-Heat Juice Equilibrium</span></div>
        <div class="calc-metric"><strong>75 °C / 30s</strong><span>UK FSA Core Check</span></div>
      </div>
      <p style="margin:6px 0 4px"><strong>Recommended Gravy:</strong> ${res.recommendedGravy}</p>
      <p style="margin:0 0 8px;font-size:13.5px;color:var(--ink-secondary)">${res.whyItWorks} <strong>Safety:</strong> ${res.fsaRule}</p>
      <button type="button" class="pill-btn" data-start-timer="${res.cookMinutes}" data-timer-label="${res.sausageStyle} Gentle Sear">Start ${res.cookMinutes}m Sear Timer</button>
      <button type="button" class="pill-btn" data-start-timer="${res.mandatoryRestMinutes}" data-timer-label="${res.sausageStyle} 5m Rest">Start ${res.mandatoryRestMinutes}m Rest Timer</button>`;
      return res;
    };

    [styleEl, countEl, methodEl].forEach((el) => {
      el?.addEventListener('input', renderGravy);
      el?.addEventListener('change', renderGravy);
    });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const res = renderGravy();
      if (ev.agentInvoked && typeof ev.respondWith === 'function') {
        ev.respondWith(Promise.resolve(res));
      }
    });
    renderGravy();
  });

  // ---------------- Recipe Workspace: Scale, Dual Units, Checkboxes, Cook Mode ----------------

  const workspace = document.getElementById('bm-recipe-workspace');
  let activeScale = 1;
  let activeUnitMode = 'both';
  if (workspace) {
    const slug = workspace.dataset.recipeSlug || '';
    const baseServings = parseFloat(workspace.dataset.baseServings || '4');
    const unitLabel = workspace.dataset.unitLabel || 'servings';
    const yieldDisplay = document.getElementById('bm-yield-display');
    const advisory = document.getElementById('bm-scale-advisory');

    const updateIngredients = () => {
      workspace.querySelectorAll('[data-ing-qty]').forEach((el) => {
        const scalable = el.dataset.scalable !== 'false';
        const mult = scalable ? activeScale : 1;
        const mQty = parseFloat(el.dataset.metricQty) * mult;
        const mUnit = el.dataset.metricUnit || '';
        const uQty = parseFloat(el.dataset.usQty) * mult;
        const uUnit = el.dataset.usUnit || '';
        const mStr = `${fmtNum(mQty)} ${mUnit}`.trim();
        const uStr = `${fmtNum(uQty)} ${uUnit}`.trim();
        if (activeUnitMode === 'metric') el.textContent = mStr;
        else if (activeUnitMode === 'us') el.textContent = uStr;
        else el.textContent = mStr === uStr ? mStr : `${mStr} (${uStr})`;
      });
      if (yieldDisplay) yieldDisplay.textContent = `${fmtNum(baseServings * activeScale)} ${unitLabel}`;
      if (advisory) advisory.hidden = activeScale < 2;
    };

    workspace.querySelectorAll('[data-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScale = parseFloat(btn.dataset.scale || '1');
        workspace.querySelectorAll('[data-scale]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateIngredients();
      });
    });

    workspace.querySelectorAll('[data-unit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeUnitMode = btn.dataset.unitMode || 'both';
        workspace.querySelectorAll('[data-unit-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateIngredients();
      });
    });

    const storageKey = `bm_prep_${slug}`;
    let checkedSet = new Set();
    try { checkedSet = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch (_) {}
    workspace.querySelectorAll('[data-ing-check]').forEach((cb) => {
      if (checkedSet.has(cb.dataset.ingCheck)) {
        cb.checked = true;
        cb.closest('.ing-item')?.classList.add('is-checked');
      }
      cb.addEventListener('change', () => {
        if (cb.checked) checkedSet.add(cb.dataset.ingCheck);
        else checkedSet.delete(cb.dataset.ingCheck);
        cb.closest('.ing-item')?.classList.toggle('is-checked', cb.checked);
        try { localStorage.setItem(storageKey, JSON.stringify([...checkedSet])); } catch (_) {}
      });
    });

    workspace.querySelectorAll('.step-card').forEach((card) => {
      card.addEventListener('click', () => {
        workspace.querySelectorAll('.step-card').forEach((c) => c.classList.remove('is-active'));
        card.classList.add('is-active');
      });
    });
  }

  // Cook Mode + Wake Lock
  let wakeLock = null;
  document.getElementById('bm-cook-mode-btn')?.addEventListener('click', async (e) => {
    const active = document.documentElement.dataset.cookMode === 'true';
    const next = !active;
    document.documentElement.dataset.cookMode = String(next);
    e.currentTarget.setAttribute('aria-pressed', String(next));
    e.currentTarget.textContent = next ? 'Exit Cook Mode' : 'Cook Mode (Keep Screen Awake)';
    if (next && 'wakeLock' in navigator) {
      try { wakeLock = await navigator.wakeLock.request('screen'); } catch (_) {}
    } else if (!next && wakeLock) {
      try { await wakeLock.release(); wakeLock = null; } catch (_) {}
    }
  });

  document.getElementById('bm-print-btn')?.addEventListener('click', () => {
    document.body.classList.remove('printing-grocery');
    window.print();
  });

  // 4-Slot Plate Drawer
  const plateDrawerBtn = document.getElementById('bm-plate-drawer-btn');
  const plateDrawer = document.getElementById('bm-plate-drawer');
  plateDrawerBtn?.addEventListener('click', () => {
    if (!plateDrawer) return;
    const open = plateDrawer.hidden;
    plateDrawer.hidden = !open;
    plateDrawerBtn.setAttribute('aria-expanded', String(open));
  });

  // Hosting Blueprint Clocks
  document.querySelectorAll('[data-blueprint-card]').forEach((card) => {
    const input = card.querySelector('[data-serve-time-input]');
    const update = () => {
      const [h, m] = String(input?.value || '18:30').split(':').map((n) => parseInt(n, 10));
      const base = (Number.isFinite(h) ? h : 18) * 60 + (Number.isFinite(m) ? m : 30);
      card.querySelectorAll('[data-offset-min]').forEach((el) => {
        const off = parseInt(el.dataset.offsetMin || '0', 10);
        const tot = ((base + off) % 1440 + 1440) % 1440;
        const hh = Math.floor(tot / 60);
        const mm = tot % 60;
        const ampm = hh >= 12 ? 'PM' : 'AM';
        const h12 = hh % 12 === 0 ? 12 : hh % 12;
        el.textContent = `${h12}:${String(mm).padStart(2, '0')} ${ampm}`;
      });
    };
    input?.addEventListener('change', update);
    update();
  });

  // Web Speech Pronunciation Pills (0 KB)
  if (!('speechSynthesis' in window)) {
    document.querySelectorAll('[data-speak-text]').forEach((b) => { b.hidden = true; });
  } else {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-speak-text]');
      if (!btn) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(btn.dataset.speakText || '');
        u.lang = btn.dataset.speakLang || 'en-GB';
        u.rate = 0.94;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    });
  }

  // ---------------- Butcher Counter Modal ----------------

  const counterModal = document.getElementById('bm-counter-modal');
  let lastTrigger = null;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-butcher-modal]');
    if (!btn || !counterModal) return;
    const spec = BUTCHER_SPECS[btn.dataset.openButcherModal];
    if (!spec) return;
    lastTrigger = btn;
    document.getElementById('bm-counter-code').textContent = spec.code;
    document.getElementById('bm-counter-title').textContent = spec.title;
    document.getElementById('bm-counter-script').textContent = spec.script;
    document.getElementById('bm-counter-avoid').textContent = spec.avoid;
    counterModal.showModal();
  });
  document.getElementById('bm-counter-close')?.addEventListener('click', () => {
    counterModal?.close();
    lastTrigger?.focus();
  });

  // ---------------- 5-Aisle Smart Grocery Aggregator ----------------

  const GROCERY_KEY = 'bangersmash_grocery_v1';
  const AISLE_ORDER = [
    ['butcher', 'Butcher Counter, Sausages, Roasts & Offal'],
    ['dairy', 'Butter, Milk, Eggs & English Cheese'],
    ['bakery', 'Flour, Suet, Pastry & Farmhouse Bread'],
    ['produce', 'Potatoes (Maris Piper), Onions & Fresh Veg'],
    ['pantry', 'Pub Larder: Ale, Worcestershire, Stock & Tea'],
  ];
  let groceryIndexCache = null;

  async function loadGroceryIndex() {
    if (groceryIndexCache) return groceryIndexCache;
    const r = await fetch('/grocery-index.json');
    groceryIndexCache = await r.json();
    return groceryIndexCache;
  }

  function readGroceryState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(GROCERY_KEY) || '{}');
      return { recipes: parsed.recipes || {}, checked: parsed.checked || {} };
    } catch (_) {
      return { recipes: {}, checked: {} };
    }
  }
  function writeGroceryState(st) {
    try { localStorage.setItem(GROCERY_KEY, JSON.stringify(st)); } catch (_) {}
    updateGroceryBadge(st);
  }
  function updateGroceryBadge(st = readGroceryState()) {
    const badge = document.getElementById('bm-grocery-badge');
    if (badge) badge.textContent = String(Object.keys(st.recipes).length);
  }

  async function renderGroceryDrawer() {
    const body = document.getElementById('bm-grocery-body');
    if (!body) return;
    const st = readGroceryState();
    const slugs = Object.keys(st.recipes);
    if (!slugs.length) {
      body.innerHTML = '<p style="color:var(--ink-secondary)">Your Pub &amp; Roast Grocery List is empty. Tap <strong>+ Add Ingredients to Grocery List</strong> on any recipe, 4-part pub plate, or hosting blueprint.</p>';
      return;
    }
    const idx = await loadGroceryIndex();
    const agg = new Map();
    const pillsHtml = slugs
      .map((s) => {
        const rec = idx[s];
        const mult = st.recipes[s] || 1;
        return `<span class="grocery-recipe-pill">${rec ? rec.titleEn : s} (${mult}x) <button type="button" data-remove-grocery-slug="${s}" aria-label="Remove ${s}">&times;</button></span>`;
      })
      .join('');

    for (const s of slugs) {
      const rec = idx[s];
      if (!rec) continue;
      const mult = st.recipes[s] || 1;
      for (const it of rec.items || []) {
        const factor = it.scalable === false ? 1 : mult;
        const cur = agg.get(it.key);
        if (!cur) {
          agg.set(it.key, {
            key: it.key,
            label: it.label,
            aisle: it.aisle,
            pantryKey: it.pantryKey,
            butcherSpecKey: it.butcherSpecKey,
            metrics: { [it.metricUnit]: it.metricQty * factor },
            us: { [it.usUnit]: it.usQty * factor },
          });
        } else {
          cur.metrics[it.metricUnit] = (cur.metrics[it.metricUnit] || 0) + it.metricQty * factor;
          cur.us[it.usUnit] = (cur.us[it.usUnit] || 0) + it.usQty * factor;
        }
      }
    }

    const fmtSums = (obj) => Object.entries(obj).map(([u, q]) => `${fmtNum(q)} ${u}`.trim()).join(' + ');
    let html = `<div class="grocery-recipe-pills">${pillsHtml}</div>`;
    for (const [aisleId, aisleTitle] of AISLE_ORDER) {
      const rows = [...agg.values()].filter((x) => x.aisle === aisleId);
      if (!rows.length) continue;
      html += `<section class="grocery-aisle"><h3>${aisleTitle}</h3><ul class="ing-list">`;
      for (const item of rows) {
        const checked = Boolean(st.checked[item.key]);
        const specBadge = item.butcherSpecKey ? ` <a href="/pantry/#${item.butcherSpecKey}" class="pantry-chip">Butcher Spec</a>` : '';
        html += `<li class="ing-item${checked ? ' is-checked' : ''}">
          <input type="checkbox" class="ing-check" data-grocery-check="${item.key}"${checked ? ' checked' : ''}>
          <label class="ing-label"><span class="ing-qty tabular">${fmtSums(item.metrics)} (${fmtSums(item.us)})</span> ${item.label}${specBadge}</label>
        </li>`;
      }
      html += '</ul></section>';
    }
    body.innerHTML = html;
  }

  const groceryDrawer = document.getElementById('bm-grocery-drawer');
  const drawerBackdrop = document.getElementById('bm-drawer-backdrop');
  const groceryTrigger = document.getElementById('bm-grocery-trigger');

  function openGroceryDrawer() {
    if (!groceryDrawer) return;
    groceryDrawer.hidden = false;
    if (drawerBackdrop) drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    groceryTrigger?.setAttribute('aria-expanded', 'true');
    renderGroceryDrawer();
    document.getElementById('bm-grocery-close')?.focus();
  }
  function closeGroceryDrawer() {
    if (!groceryDrawer) return;
    groceryDrawer.hidden = true;
    if (drawerBackdrop) drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    groceryTrigger?.setAttribute('aria-expanded', 'false');
    groceryTrigger?.focus();
  }

  groceryTrigger?.addEventListener('click', openGroceryDrawer);
  document.getElementById('bm-grocery-close')?.addEventListener('click', closeGroceryDrawer);
  drawerBackdrop?.addEventListener('click', closeGroceryDrawer);

  document.addEventListener('click', async (e) => {
    const addSingle = e.target.closest('[data-add-recipe-grocery]');
    const addPlate = e.target.closest('[data-add-plate-grocery]');
    const addBlue = e.target.closest('[data-add-blueprint-grocery]');
    if (addSingle) {
      const st = readGroceryState();
      st.recipes[addSingle.dataset.addRecipeGrocery] = activeScale || 1;
      writeGroceryState(st);
      openGroceryDrawer();
    } else if (addPlate || addBlue) {
      const raw = (addPlate || addBlue).dataset.addPlateGrocery || (addPlate || addBlue).dataset.addBlueprintGrocery || '';
      const st = readGroceryState();
      raw.split(',').map((s) => s.trim()).filter(Boolean).forEach((s) => { st.recipes[s] = st.recipes[s] || 1; });
      writeGroceryState(st);
      openGroceryDrawer();
    } else if (e.target.closest('[data-remove-grocery-slug]')) {
      const s = e.target.closest('[data-remove-grocery-slug]').dataset.removeGrocerySlug;
      const st = readGroceryState();
      delete st.recipes[s];
      writeGroceryState(st);
      renderGroceryDrawer();
    }
  });

  groceryDrawer?.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-grocery-check]');
    if (!cb) return;
    const st = readGroceryState();
    if (cb.checked) st.checked[cb.dataset.groceryCheck] = true;
    else delete st.checked[cb.dataset.groceryCheck];
    cb.closest('.ing-item')?.classList.toggle('is-checked', cb.checked);
    writeGroceryState(st);
  });

  document.getElementById('bm-grocery-clear-checked')?.addEventListener('click', () => {
    const st = readGroceryState();
    st.checked = {};
    writeGroceryState(st);
    renderGroceryDrawer();
  });

  function buildPlainGroceryText() {
    const lines = ['Bangers & Mash — Smart 5-Aisle Grocery List', ''];
    document.querySelectorAll('#bm-grocery-body .grocery-aisle').forEach((sec) => {
      lines.push(sec.querySelector('h3')?.textContent?.toUpperCase() || '');
      sec.querySelectorAll('.ing-label').forEach((l) => lines.push(`[ ] ${l.textContent.trim()}`));
      lines.push('');
    });
    return lines.join('\n');
  }

  document.getElementById('bm-grocery-copy')?.addEventListener('click', async () => {
    const fb = document.getElementById('bm-grocery-feedback');
    try {
      await navigator.clipboard.writeText(buildPlainGroceryText());
      if (fb) fb.textContent = 'Copied 5-aisle checklist to clipboard.';
    } catch (_) {
      if (fb) fb.textContent = 'Checklist ready for manual copy.';
    }
  });
  document.getElementById('bm-grocery-share')?.addEventListener('click', async () => {
    const text = buildPlainGroceryText();
    if (navigator.share) {
      try { await navigator.share({ title: 'Bangers & Mash Grocery List', text }); } catch (_) {}
    } else {
      try { await navigator.clipboard.writeText(text); } catch (_) {}
    }
  });
  document.getElementById('bm-grocery-print')?.addEventListener('click', () => {
    document.body.classList.add('printing-grocery');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-grocery'), 500);
  });

  updateGroceryBadge();

  // ---------------- Search, Reverse-Pantry Matcher & Glossary ----------------

  let searchIndexCache = null;
  let glossaryCache = null;
  async function loadSearchIndex() {
    if (searchIndexCache) return searchIndexCache;
    const r = await fetch('/search-index.json');
    searchIndexCache = await r.json();
    return searchIndexCache;
  }
  async function loadGlossaryIndex() {
    if (glossaryCache) return glossaryCache;
    const r = await fetch('/glossary-index.json');
    glossaryCache = await r.json();
    return glossaryCache;
  }

  function matchRecipesByPantry(index, { availableIngredients = [], maxMinutes = 999 } = {}) {
    const wanted = availableIngredients.map(normalize).filter(Boolean);
    const ready = [];
    const oneAway = [];
    for (const r of index) {
      if (maxMinutes && r.totalMinutes > maxMinutes) continue;
      const keys = r.coreIngredientKeys || [];
      if (!wanted.length) continue;
      const matched = wanted.filter((w) => keys.includes(w) || (r.ingredientBlob || '').includes(w));
      if (!matched.length) continue;
      const missing = keys.filter((k) => !wanted.includes(k));
      if (matched.length === wanted.length && missing.length === 0) ready.push({ ...r, missingKeys: [] });
      else if (matched.length >= Math.max(1, wanted.length - 1)) oneAway.push({ ...r, missingKeys: missing.slice(0, 2) });
    }
    return { ready: ready.slice(0, 12), oneAway: oneAway.slice(0, 12) };
  }

  const searchModal = document.getElementById('bm-search-modal');
  const searchInput = document.getElementById('bm-search-input');
  const searchResults = document.getElementById('bm-search-results');
  const openSearch = async () => {
    if (!searchModal) return;
    searchModal.showModal();
    searchInput?.focus();
    await loadSearchIndex();
  };
  document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', openSearch));
  document.getElementById('bm-search-close')?.addEventListener('click', () => searchModal?.close());
  searchInput?.addEventListener('input', async () => {
    const q = normalize(searchInput.value.trim());
    const idx = await loadSearchIndex();
    const hits = (q ? idx.filter((r) => r.searchBlob.includes(q) || (r.ingredientBlob || '').includes(q)) : idx).slice(0, 12);
    if (searchResults) {
      searchResults.innerHTML = hits
        .map((h) => `<li><a href="/recipe/${h.slug}"><strong>${h.titleEn}</strong><span style="font-size:12.5px;color:var(--ink-secondary)">${h.collectionLabel} · ${h.totalMinutes}m</span></a></li>`)
        .join('');
    }
  });

  document.querySelectorAll('[data-pantry-matcher]').forEach((root) => {
    const selected = new Set();
    const readyList = root.querySelector('[data-pantry-ready-list]');
    const oneAwayList = root.querySelector('[data-pantry-oneaway-list]');
    const update = async () => {
      const idx = await loadSearchIndex();
      const { ready, oneAway } = matchRecipesByPantry(idx, { availableIngredients: [...selected] });
      if (readyList) {
        readyList.innerHTML = ready.length
          ? ready.map((r) => `<li><a href="/recipe/${r.slug}"><strong>${r.titleEn}</strong></a> (${r.totalMinutes} min)</li>`).join('')
          : '<li style="color:var(--ink-secondary)">Select pantry staples above to reveal Ready-to-Cook matches.</li>';
      }
      if (oneAwayList) {
        oneAwayList.innerHTML = oneAway.length
          ? oneAway.map((r) => `<li><a href="/recipe/${r.slug}"><strong>${r.titleEn}</strong></a>${r.missingKeys.length ? ` — add ${r.missingKeys.join(', ')}` : ''}</li>`).join('')
          : '<li style="color:var(--ink-secondary)">Near matches will appear here.</li>';
      }
    };
    root.querySelectorAll('[data-pantry-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pantryChip;
        if (selected.has(key)) selected.delete(key);
        else selected.add(key);
        btn.setAttribute('aria-pressed', String(selected.has(key)));
        update();
      });
    });
  });

  const filterWrap = document.getElementById('bm-recipe-filters');
  if (filterWrap) {
    const cards = [...document.querySelectorAll('[data-recipe-card]')];
    const searchEl = document.getElementById('bm-filter-search');
    const courseEl = document.getElementById('bm-filter-course');
    const regionEl = document.getElementById('bm-filter-region');
    const countEl = document.getElementById('bm-filter-count');
    const runFilter = () => {
      const q = normalize(searchEl?.value || '');
      const c = courseEl?.value || '';
      const r = regionEl?.value || '';
      let shown = 0;
      for (const card of cards) {
        const ok = (!q || (card.dataset.search || '').includes(q)) && (!c || card.dataset.course === c) && (!r || card.dataset.region === r);
        card.hidden = !ok;
        if (ok) shown++;
      }
      if (countEl) countEl.textContent = `${shown} of ${cards.length} recipes`;
    };
    [searchEl, courseEl, regionEl].forEach((el) => el?.addEventListener('input', runFilter));
    [courseEl, regionEl].forEach((el) => el?.addEventListener('change', runFilter));
  }

  const glossSearch = document.getElementById('bm-glossary-search');
  if (glossSearch) {
    const cards = [...document.querySelectorAll('[data-glossary-card]')];
    let activeCat = 'all';
    const filterGloss = () => {
      const q = normalize(glossSearch.value.trim());
      for (const c of cards) {
        const okCat = activeCat === 'all' || c.dataset.glossaryCat === activeCat;
        const okQ = !q || (c.dataset.glossarySearch || '').includes(q);
        c.hidden = !(okCat && okQ);
      }
    };
    glossSearch.addEventListener('input', filterGloss);
    document.querySelectorAll('[data-glossary-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCat = tab.dataset.glossaryTab || 'all';
        document.querySelectorAll('[data-glossary-tab]').forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
        filterGloss();
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      if (groceryDrawer && !groceryDrawer.hidden) closeGroceryDrawer();
      if (counterModal?.open) { counterModal.close(); lastTrigger?.focus(); }
      if (searchModal?.open) searchModal.close();
    }
  });

  // ---------------- 8 Deterministic WebMCP Tools (navigator.modelContext) ----------------

  function registerWebMcpTools() {
    if (!navigator.modelContext || typeof navigator.modelContext.registerTool !== 'function') return;
    const tools = [
      {
        name: 'search_bangers_and_mash_recipes',
        description: 'Search all 92 Bangers & Mash British heritage recipes by keyword, region, course, or max total minutes.',
        execute: async ({ query = '', region = '', course = '', maxMinutes = 999 } = {}) => {
          const q = normalize(query);
          const idx = await loadSearchIndex();
          return idx
            .filter((r) => (!q || r.searchBlob.includes(q)) && (!region || r.region === region) && (!course || r.course === course) && r.totalMinutes <= maxMinutes)
            .slice(0, 20);
        },
      },
      {
        name: 'scale_pub_recipe',
        description: 'Compute scaled UK metric + US imperial quantities and portion yield for any Bangers & Mash recipe slug.',
        execute: async ({ slug, multiplier = 2 } = {}) => {
          const idx = await loadGroceryIndex();
          const rec = idx[slug];
          if (!rec) return { error: `Unknown recipe slug: ${slug}` };
          const mult = Math.max(0.5, Math.min(3, Number(multiplier) || 1));
          return {
            slug,
            title: rec.titleEn,
            multiplier: mult,
            scaledServings: Number((rec.baseServings * mult).toFixed(1)),
            items: rec.items.map((i) => ({ item: i.label, metric: `${fmtNum(i.metricQty * mult)} ${i.metricUnit}`, us: `${fmtNum(i.usQty * mult)} ${i.usUnit}` })),
          };
        },
      },
      {
        name: 'calculate_mash_cultivar_ratios',
        description: 'Calculate boiling salt water %, 4-min steam-dry rest, cold butter (g/oz), and warm milk (ml/cups) by potato cultivar and mash style.',
        execute: async (params = {}) => calculateMashCultivarRatios(params),
      },
      {
        name: 'pair_sausage_and_gravy',
        description: 'Pair a regional British sausage style with its ideal pub onion gravy/ale jus, gentle render temp, and 5-min rest window.',
        execute: async (params = {}) => pairSausageAndGravy(params),
      },
      {
        name: 'get_british_sausage_butcher_spec',
        description: 'Return expat/US butcher counter wording, fat/rusk ratios, and safety targets for British sausages, Maris Pipers, dripping, and cheeses.',
        execute: async ({ specKey = '' } = {}) => {
          const q = normalize(specKey);
          for (const [k, v] of Object.entries(BUTCHER_SPECS)) {
            if (k.includes(q) || normalize(v.title).includes(q)) return { key: k, ...v };
          }
          return { specs: BUTCHER_SPECS };
        },
      },
      {
        name: 'check_sausage_resting_and_fsa_temp',
        description: 'Verify UK FSA core cooking temperature (75°C/30s pork, 70°C/2m liver & pierced lamb, 74°C stuffing) and resting windows.',
        execute: async (params = {}) => checkSausageRestingAndFsaTemp(params),
      },
      {
        name: 'match_recipes_by_pantry',
        description: 'Match British recipes by available pantry ingredients into Ready to Cook Now and One Ingredient Away tiers.',
        execute: async (params = {}) => matchRecipesByPantry(await loadSearchIndex(), params),
      },
      {
        name: 'define_british_pub_culinary_term',
        description: 'Look up authoritative definitions across 54 British sausage, potato mash physics, gravy, and UK FSA glossary entries.',
        execute: async ({ term = '' } = {}) => {
          const q = normalize(term);
          const list = await loadGlossaryIndex();
          const hit = list.find((t) => t.slug === q || normalize(t.termEn).includes(q) || normalize(t.termLocal).includes(q));
          return hit || { matches: list.slice(0, 10) };
        },
      },
    ];
    for (const tool of tools) {
      try { navigator.modelContext.registerTool(tool); } catch (_) {}
    }
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    });
  }
  registerWebMcpTools();
})();
