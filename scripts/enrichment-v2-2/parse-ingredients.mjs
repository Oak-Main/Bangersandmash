// Deterministic Dual Metric + US Ingredient Parser & Culinary Physics Helper for all 92 recipes.

const FRACTION_MAP = {
  '½': 0.5,
  '⅓': 0.333,
  '⅔': 0.667,
  '¼': 0.25,
  '¾': 0.75,
  '⅛': 0.125,
};

function parseQty(str) {
  let s = String(str || '').trim();
  if (!s) return null;
  // Normalize Unicode fractions
  for (const [ch, val] of Object.entries(FRACTION_MAP)) {
    if (s.includes(ch)) {
      s = s.replace(ch, ` ${val} `).trim();
    }
  }
  // Range like 8-10 or 8–10 -> take higher practical count or midpoint rounded
  const rangeMatch = s.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)/);
  if (rangeMatch) {
    return (parseFloat(rangeMatch[1]) + parseFloat(rangeMatch[2])) / 2;
  }
  const parts = s.split(/\s+/);
  let total = 0;
  let matched = false;
  for (const p of parts) {
    if (/^\d+\/\d+$/.test(p)) {
      const [a, b] = p.split('/').map(Number);
      if (b) {
        total += a / b;
        matched = true;
      }
    } else if (/^\d+(?:\.\d+)?$/.test(p)) {
      total += parseFloat(p);
      matched = true;
    } else {
      break;
    }
  }
  return matched && total > 0 ? total : null;
}

function roundUs(val) {
  if (val <= 0) return 0.25;
  if (val < 1.5) return Math.max(0.25, Math.round(val * 4) / 4);
  if (val < 6) return Math.round(val * 4) / 4;
  if (val < 20) return Math.round(val * 2) / 2;
  return Math.round(val);
}

function roundMetric(val) {
  if (val < 2) return Math.round(val * 4) / 4;
  if (val < 15) return Math.round(val * 2) / 2;
  return Math.round(val);
}

function detectPantryKey(name) {
  const s = name.toLowerCase();
  if (/rusk|pinhead/.test(s)) return 'butcher-rusk';
  if (/english mustard|mustard powder/.test(s)) return 'english-mustard';
  if (/dripping|suet|lard|tallow/.test(s)) return 'beef-dripping-suet';
  if (/worcestershire|mushroom ketchup/.test(s)) return 'worcestershire-mushroom';
  if (/\bale\b|stout|porter|bitter/.test(s)) return 'malty-english-ale';
  if (/marrowfat/.test(s)) return 'marrowfat-peas';
  if (/golden syrup|black treacle/.test(s)) return 'golden-syrup-treacle';
  if (/maris piper|king edward/.test(s)) return 'maris-piper-king-edward';
  if (/cumberland|lincolnshire|pork sausage|sausagemeat/.test(s)) return 'cumberland-pgi-coil';
  if (/black pudding/.test(s)) return 'bury-black-pudding-chub';
  if (/caerphilly|lancashire|cheddar|stilton/.test(s)) return 'glamorgan-caerphilly-expat';
  return '';
}

function convertMetricAndUs(qty, unitRaw, itemLower) {
  const u = (unitRaw || '').toLowerCase().trim();
  if (u === 'kg') {
    const usLb = roundUs(qty * 2.20462);
    return { metricQty: qty, metricUnit: 'kg', usQty: usLb, usUnit: 'lb' };
  }
  if (u === 'g') {
    if (qty >= 450 && !/rice|flour|sugar|butter|cheese|fruit|suet/.test(itemLower)) {
      const lb = roundUs(qty / 453.592);
      return { metricQty: qty, metricUnit: 'g', usQty: lb >= 1 ? lb : roundUs(qty / 28.3495), usUnit: lb >= 1 ? 'lb' : 'oz' };
    }
    const isFlourLike = /flour|sugar|oat|breadcrumb/.test(itemLower);
    if (isFlourLike && qty >= 60) {
      const gramsPerCup = /sugar/.test(itemLower) ? 200 : /oat/.test(itemLower) ? 100 : 125;
      const cups = roundUs(qty / gramsPerCup);
      return { metricQty: qty, metricUnit: 'g', usQty: cups, usUnit: cups <= 1 ? 'cup' : 'cups' };
    }
    if (/butter/.test(itemLower) && qty >= 14 && qty < 50) {
      const tbsp = roundUs(qty / 14.2);
      return { metricQty: qty, metricUnit: 'g', usQty: tbsp, usUnit: 'tbsp' };
    }
    return { metricQty: qty, metricUnit: 'g', usQty: roundUs(qty / 28.3495), usUnit: 'oz' };
  }
  if (u === 'l' || u === 'litre' || u === 'litres') {
    const cups = roundUs(qty * 4.22675);
    return { metricQty: roundMetric(qty * 1000), metricUnit: 'ml', usQty: cups, usUnit: 'cups' };
  }
  if (u === 'ml') {
    if (qty >= 60) {
      const cups = roundUs(qty / 236.588);
      return { metricQty: qty, metricUnit: 'ml', usQty: cups, usUnit: cups <= 1 ? 'cup' : 'cups' };
    }
    return { metricQty: qty, metricUnit: 'ml', usQty: roundUs(qty / 29.5735), usUnit: 'fl oz' };
  }
  if (u === 'tbsp') {
    const isLiquid = /milk|cream|oil|dripping|water|stock|vinegar|honey|syrup|treacle|brandy|sherry|wine|ale|juice|worcestershire|sauce|mayo/.test(itemLower);
    return isLiquid
      ? { metricQty: roundMetric(qty * 15), metricUnit: 'ml', usQty: roundUs(qty), usUnit: 'tbsp' }
      : { metricQty: roundMetric(qty * 12), metricUnit: 'g', usQty: roundUs(qty), usUnit: 'tbsp' };
  }
  if (u === 'tsp') {
    const isLiquid = /milk|cream|oil|dripping|water|stock|vinegar|honey|syrup|treacle|brandy|extract|worcestershire|sauce|juice/.test(itemLower);
    return isLiquid
      ? { metricQty: roundMetric(qty * 5), metricUnit: 'ml', usQty: roundUs(qty), usUnit: 'tsp' }
      : { metricQty: roundMetric(qty * 4), metricUnit: 'g', usQty: roundUs(qty), usUnit: 'tsp' };
  }
  if (u === 'tin' || u === 'tins' || u === 'can') {
    return { metricQty: qty, metricUnit: 'tin', usQty: qty, usUnit: 'can' };
  }
  const cleanUnit = u || 'whole';
  return { metricQty: qty, metricUnit: cleanUnit, usQty: qty, usUnit: cleanUnit };
}

function parseSingleIngredientClause(rawClause) {
  let s = rawClause.trim();
  if (!s) return null;

  // Handle "1 × 400g tin baked beans" or "2 × 200g skinless cod"
  const multMatch = s.match(/^(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\s+(.+)$/i);
  if (multMatch) {
    const count = parseFloat(multMatch[1]);
    const size = parseFloat(multMatch[2]);
    const unit = multMatch[3].toLowerCase();
    const rest = multMatch[4].trim();
    const total = count * size;
    const isTin = /^tins?\b/i.test(rest);
    const cleanedRest = rest.replace(/^tins?\s+/i, '');
    const conv = convertMetricAndUs(total, unit, cleanedRest.toLowerCase());
    return {
      metricQty: conv.metricQty,
      metricUnit: conv.metricUnit,
      usQty: conv.usQty,
      usUnit: isTin ? `${conv.usUnit} (${count} can${count > 1 ? 's' : ''})` : conv.usUnit,
      item: cleanedRest.charAt(0).toUpperCase() + cleanedRest.slice(1),
      prepNote: count > 1 && isTin ? `${count} tins` : '',
      pantryKey: detectPantryKey(cleanedRest),
      scalable: !/for frying|deep-frying/i.test(cleanedRest),
    };
  }

  // Handle leading number + metric/unit + rest
  const leadMatch = s.match(
    /^((?:\d+\s*[–-]\s*\d+|\d+\s*[½⅓⅔¼¾⅛]|\d+(?:\.\d+)?(?:\s+\d+\/\d+)?|\d+\/\d+|[½⅓⅔¼¾⅛]))\s*(kg|g|ml|litres?|l|tbsp|tsp|rashers?|slices?|cloves?|sprigs?|leaves?|bunches?|bulbs?|sticks?|fillets?|breasts?|thighs?|steaks?|rings?|ears?|jars?)?\b\s*(.+)$/i,
  );
  if (leadMatch) {
    const qty = parseQty(leadMatch[1]);
    const unitRaw = leadMatch[2] || '';
    let rest = leadMatch[3].trim();
    // Strip leading "of "
    rest = rest.replace(/^of\s+/i, '');
    // Extract comma prepNote if any (preserve parentheses inside item)
    let item = rest;
    let prepNote = '';
    const commaIdx = rest.indexOf(',');
    if (commaIdx > 2) {
      item = rest.slice(0, commaIdx).trim();
      prepNote = rest.slice(commaIdx + 1).trim();
    }
    if (!qty || item.length < 2) {
      // Fallback
      item = rest || s;
    }
    const finalQty = qty || 1;
    let conv;
    if (unitRaw) {
      conv = convertMetricAndUs(finalQty, unitRaw, item.toLowerCase());
    } else {
      // Countable whole item
      const isPinch = /^(?:a\s+)?pinch/i.test(s);
      conv = {
        metricQty: finalQty,
        metricUnit: isPinch ? 'pinch' : finalQty === 1 ? 'whole' : 'whole',
        usQty: finalQty,
        usUnit: isPinch ? 'pinch' : 'whole',
      };
    }
    const finalItem = (item.charAt(0).toUpperCase() + item.slice(1)).slice(0, 120);
    return {
      metricQty: conv.metricQty,
      metricUnit: conv.metricUnit,
      usQty: conv.usQty,
      usUnit: conv.usUnit,
      item: finalItem.length >= 2 ? finalItem : `${finalItem} ingredient`,
      prepNote,
      pantryKey: detectPantryKey(`${finalItem} ${prepNote}`),
      scalable: !/to serve|for deep-frying|optional|for frying|for greasing/i.test(`${s}`),
    };
  }

  // Handle descriptive non-numeric quantities cleanly
  if (/^pinch\s+of\s+/i.test(s) || /^a\s+pinch\s+of\s+/i.test(s)) {
    const cleaned = s.replace(/^(?:a\s+)?pinch\s+of\s+/i, '').trim();
    return {
      metricQty: 1,
      metricUnit: 'g',
      usQty: 0.25,
      usUnit: 'tsp',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: 'Pinch',
      pantryKey: detectPantryKey(cleaned),
      scalable: true,
    };
  }
  if (/^splash\s+of\s+/i.test(s)) {
    const cleaned = s.replace(/^splash\s+of\s+/i, '').trim();
    return {
      metricQty: 15,
      metricUnit: 'ml',
      usQty: 1,
      usUnit: 'tbsp',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: 'Splash',
      pantryKey: detectPantryKey(cleaned),
      scalable: true,
    };
  }
  if (/^few\s+/i.test(s)) {
    const cleaned = s.replace(/^few\s+(?:sprigs\s+of\s+|shakes\s+of\s+|leaves\s+of\s+)?/i, '').trim();
    return {
      metricQty: 3,
      metricUnit: /sprigs/.test(s) ? 'sprigs' : /shakes/.test(s) ? 'dashes' : 'pieces',
      usQty: 3,
      usUnit: /sprigs/.test(s) ? 'sprigs' : /shakes/.test(s) ? 'dashes' : 'pieces',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: '',
      pantryKey: detectPantryKey(cleaned),
      scalable: true,
    };
  }
  if (/^handful\s+/i.test(s) || /^large\s+(?:handful|bunch)/i.test(s) || /^small\s+bunch/i.test(s)) {
    const isSmall = /^small/i.test(s);
    const cleaned = s.replace(/^(?:large|small)?\s*(?:handful|bunch)(?:\s+of)?\s+/i, '').trim();
    const g = isSmall ? 15 : 25;
    return {
      metricQty: g,
      metricUnit: 'g',
      usQty: isSmall ? 0.5 : 1,
      usUnit: 'oz',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: isSmall ? 'Small bunch' : 'Generous handful',
      pantryKey: detectPantryKey(cleaned),
      scalable: true,
    };
  }

  if (/^sprig\s+of\s+/i.test(s)) {
    const cleaned = s.replace(/^sprig\s+of\s+/i, '').trim();
    return {
      metricQty: 1,
      metricUnit: 'sprig',
      usQty: 1,
      usUnit: 'sprig',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: 'Fresh sprig',
      pantryKey: '',
      scalable: true,
    };
  }
  if (/^(?:a\s+)?grating\s+of\s+/i.test(s) || /^a\s+dash\s+of\s+/i.test(s) || /^dash\s+of\s+/i.test(s)) {
    const cleaned = s.replace(/^(?:a\s+)?(?:grating|dash)\s+of\s+/i, '').trim();
    return {
      metricQty: 2,
      metricUnit: /dash/i.test(s) ? 'ml' : 'g',
      usQty: 0.5,
      usUnit: 'tsp',
      item: cleaned.charAt(0).toUpperCase() + cleaned.slice(1),
      prepNote: /dash/i.test(s) ? 'Dash' : 'Freshly grated',
      pantryKey: detectPantryKey(cleaned),
      scalable: true,
    };
  }
  if (/^(?:the\s+)?zest\s+(?:and\s+juice\s+)?of\s+/i.test(s) || /^juice\s+of\s+/i.test(s)) {
    const qtyMatch = s.match(/of\s+(½|\d+(?:\.\d+)?)/);
    const q = qtyMatch ? parseQty(qtyMatch[1]) || 1 : 1;
    const fruit = s.replace(/^.*?\bof\s+(?:½|\d+(?:\.\d+)?)\s*/i, '').trim();
    return {
      metricQty: q,
      metricUnit: 'whole',
      usQty: q,
      usUnit: 'whole',
      item: (fruit.charAt(0).toUpperCase() + fruit.slice(1)).split(',')[0],
      prepNote: /zest\s+and\s+juice/i.test(s) ? 'Finely grated zest and fresh juice' : /zest/i.test(s) ? 'Finely grated zest' : 'Fresh juice',
      pantryKey: '',
      scalable: true,
    };
  }

  // Fallback for "Salt and black pepper" / "Oil for frying" / "Salted butter, softened" / "Custard, to serve"
  let item = s;
  let prepNote = '';
  const commaIdx = s.indexOf(',');
  if (commaIdx > 2) {
    item = s.slice(0, commaIdx).trim();
    prepNote = s.slice(commaIdx + 1).trim();
  }
  const low = item.toLowerCase();
  let metricQty = 10, metricUnit = 'g', usQty = 2, usUnit = 'tsp';
  if (/peas|beans|cabbage|rice|mash|chips|potatoes|watercress|spinach|veg/.test(low)) {
    metricQty = 160; metricUnit = 'g'; usQty = 1; usUnit = 'cup';
  } else if (/custard|gravy|sauce|stock|milk|cream|ale|cider|tea|vinegar/.test(low)) {
    metricQty = 250; metricUnit = 'ml'; usQty = 1; usUnit = 'cup';
  } else if (/bread|toast|naan|baps|rolls/.test(low)) {
    metricQty = 2; metricUnit = 'slices'; usQty = 2; usUnit = 'slices';
  } else if (/butter|dripping|lard|suet|oil/.test(low)) {
    metricQty = 30; metricUnit = /oil/.test(low) ? 'ml' : 'g'; usQty = 2; usUnit = 'tbsp';
  }
  return {
    metricQty,
    metricUnit,
    usQty,
    usUnit,
    item: (item.charAt(0).toUpperCase() + item.slice(1)).slice(0, 120),
    prepNote: prepNote || 'To taste / as needed',
    pantryKey: detectPantryKey(s),
    scalable: !/to serve|for frying|optional/i.test(s),
  };
}

function splitCommaSubItemsWhenPackaged(clause) {
  // Inside labeled groups like "For the Yorkshires: 140g plain flour, 4 eggs, 200ml milk, pinch of salt"
  // Split commas ONLY when followed by a quantity/measure word
  return clause
    .split(/,\s+(?=(?:\d|[½⅓⅔¼¾⅛]|pinch|splash|few|zest|handful|lots|juice|plenty|cold water))/i)
    .map((x) => x.trim())
    .filter(Boolean);
}

export function parseLegacyIngredients(rawLines) {
  const groups = new Map();
  const ensureGroup = (name) => {
    if (!groups.has(name)) groups.set(name, []);
    return groups.get(name);
  };

  for (const rawLine of rawLines) {
    let line = String(rawLine || '').trim();
    if (!line) continue;

    // Check labeled prefix like "Mash: ..." or "For the gravy: ..."
    let groupName = 'Main Ingredients';
    const colonMatch = line.match(/^([A-Z][^:]{2,34}):\s*(.+)$/);
    if (colonMatch && !/^https?:/i.test(colonMatch[1])) {
      groupName = colonMatch[1].replace(/^For the\s+/i, '').trim();
      groupName = groupName.charAt(0).toUpperCase() + groupName.slice(1);
      line = colonMatch[2].trim();
    }

    const semiParts = line.split(/\s*;\s*/).filter(Boolean);
    for (const part of semiParts) {
      // Handle "1 tsp each: salt, white pepper, mace"
      const eachMatch = part.match(/^(.+?)\s+each:\s*(.+)$/i);
      if (eachMatch) {
        const prefix = eachMatch[1].trim();
        for (const sub of eachMatch[2].split(',').map((x) => x.trim()).filter(Boolean)) {
          const parsed = parseSingleIngredientClause(`${prefix} ${sub}`);
          if (parsed) ensureGroup(groupName).push(parsed);
        }
        continue;
      }
      // Handle comma-separated measured lists inside labeled groups or multi-item semicolon lines
      const subParts = splitCommaSubItemsWhenPackaged(part);
      for (const sp of subParts) {
        const parsed = parseSingleIngredientClause(sp);
        if (parsed) ensureGroup(groupName).push(parsed);
      }
    }
  }

  return [...groups.entries()].map(([group, items]) => ({ group, items }));
}
