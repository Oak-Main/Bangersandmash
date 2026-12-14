// Accessible Inline SVG Diagrams, Georgian Barley-Sheaf Hairline Dividers & 6 Regional Tradition Stamp Seals
// for Bangers & Mash (v2.2.0-gm "Modern British Gastropub", Zero-CLS).

export function renderGeorgianDividerSvg() {
  return `<div class="georgian-divider" aria-hidden="true">
  <svg viewBox="0 0 960 18" width="960" height="18" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="barleyTile" width="40" height="18" patternUnits="userSpaceOnUse">
        <path d="M0 9 H40" stroke="#E3DAC8" stroke-width="1"/>
        <path d="M12 4 Q20 9 12 14 M28 4 Q20 9 28 14" fill="none" stroke="#B33D1B" stroke-opacity="0.34" stroke-width="1.2"/>
        <circle cx="20" cy="9" r="2.2" fill="#A6630F" fill-opacity="0.32"/>
        <circle cx="0" cy="9" r="1.4" fill="#1B5B39" fill-opacity="0.26"/>
        <circle cx="40" cy="9" r="1.4" fill="#1B5B39" fill-opacity="0.26"/>
      </pattern>
    </defs>
    <rect width="960" height="18" fill="url(#barleyTile)"/>
  </svg>
</div>`;
}

export function renderCalloutIconSvg(kind) {
  const icons = {
    ponto: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="10" r="3" fill="currentColor"/></svg>`,
    butcher: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 14 L13 4 L17 8 L9 16 L3 16 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="13" cy="8" r="1.2" fill="currentColor"/></svg>`,
    timer: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7.5 V11 L12.8 12.6 M7.5 2.5 H12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    safety: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M10 2.5 L16.5 5 V10.5 C16.5 14.5 13.4 17.2 10 18.2 C6.6 17.2 3.5 14.5 3.5 10.5 V5 Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 10.2 L9.4 12 L13 8.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };
  return icons[kind] || icons.ponto;
}

export function renderRegionalStampSvg(regionSlug, size = 36) {
  const tokens = {
    'cumbria-and-northern-fells': {
      color: '#B33D1B',
      title: 'Cumbria & Northern Fells Tradition',
      glyph: '<path d="M16 42 L26 24 L34 34 L42 20 L48 42 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="48" r="2.2" fill="currentColor"/><circle cx="40" cy="48" r="2.2" fill="currentColor"/>',
    },
    'lincolnshire-and-midlands': {
      color: '#1B5B39',
      title: 'Lincolnshire & Midlands Tradition',
      glyph: '<path d="M32 18 V48 M22 28 Q32 22 42 28 M20 38 Q32 32 44 38" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="currentColor"/>',
    },
    'east-anglia-and-newmarket': {
      color: '#A6630F',
      title: 'East Anglia & Newmarket Tradition',
      glyph: '<path d="M18 36 Q26 24 38 24 Q46 32 38 40 Q26 40 18 36 Z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M14 28 L18 36 L14 44" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="38" cy="31" r="2" fill="currentColor"/>',
    },
    'west-country-and-gloucester': {
      color: '#8C3116',
      title: 'West Country & Gloucester Tradition',
      glyph: '<circle cx="32" cy="34" r="12" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M32 22 Q36 16 42 18 Q38 24 32 22 Z" fill="currentColor"/><path d="M26 32 Q32 28 38 32" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    },
    'scotland-and-borders': {
      color: '#2B533E',
      title: 'Scotland, Wales & Borders Tradition',
      glyph: '<path d="M20 26 L32 18 L44 26 L44 42 L32 48 L20 42 Z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M26 33 H38 M32 26 V40" stroke="currentColor" stroke-width="2"/>',
    },
    'london-pie-mash-and-pub-classics': {
      color: '#6D2230',
      title: 'London Pie, Mash & Pub Classics',
      glyph: '<path d="M18 38 H46 L42 46 H22 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 34 Q32 22 44 34" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="32" y1="22" x2="32" y2="28" stroke="currentColor" stroke-width="2"/>',
    },
  };
  const t = tokens[regionSlug] || tokens['london-pie-mash-and-pub-classics'];
  return `<span class="regional-stamp" data-regional-stamp="${regionSlug}" title="${t.title}" style="color:${t.color};width:${size}px;height:${size}px">
  <svg viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="${t.title}">
    <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" opacity="0.65"/>
    <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    ${t.glyph}
  </svg>
</span>`;
}

// Editorial Diagram 1: Regional British Sausage PGI & Heritage Culinary Map
export function renderRegionalSausageMapSvg(regionCounts = {}) {
  const c = (slug) => regionCounts[slug] ?? 0;
  return `<figure class="svg-diagram">
  <svg viewBox="0 0 760 400" width="760" height="400" role="img" aria-label="Interactive British Heritage Regional Map covering Cumbria, Lincolnshire and Midlands, East Anglia, West Country, Scotland and Borders, and London Pub Classics">
    <rect width="760" height="400" rx="14" fill="#FAF6EF" stroke="#E3DAC8" stroke-width="1.5"/>
    <text x="26" y="38" fill="#1B1917" font-family="Georgia,serif" font-weight="700" font-size="20">Six Regional Traditions of British Bangers, Mash &amp; Pub Cookery</text>
    <text x="26" y="59" fill="#56524B" font-family="system-ui,sans-serif" font-size="13">Select any regional badge to explore its signature PGI sausages, pastries, gravies, and heritage plates.</text>

    <g transform="translate(24,78)">
      <a href="/regions/scotland-and-borders/" class="map-region-link" aria-label="Scotland, Wales and Borders (${c('scotland-and-borders')} recipes)">
        <path d="M168 14 L232 22 L252 68 L224 108 L164 102 L144 58 Z" fill="#2B533E" fill-opacity="0.16" stroke="#2B533E" stroke-width="2.2"/>
        <text x="196" y="60" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">SCOTLAND &amp; BORDERS</text>
        <text x="196" y="76" text-anchor="middle" fill="#2B533E" font-family="system-ui,sans-serif" font-size="10">Haddock · Lamb · Oats</text>
      </a>
      <a href="/regions/cumbria-and-northern-fells/" class="map-region-link" aria-label="Cumbria and Northern Fells (${c('cumbria-and-northern-fells')} recipes)">
        <path d="M166 108 L234 110 L248 168 L174 166 Z" fill="#B33D1B" fill-opacity="0.16" stroke="#B33D1B" stroke-width="2.2"/>
        <text x="206" y="135" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">CUMBRIA &amp; NORTH</text>
        <text x="206" y="151" text-anchor="middle" fill="#B33D1B" font-family="system-ui,sans-serif" font-size="10">Cumberland PGI · Hotpot</text>
      </a>
      <a href="/regions/lincolnshire-and-midlands/" class="map-region-link" aria-label="Lincolnshire and Midlands (${c('lincolnshire-and-midlands')} recipes)">
        <path d="M174 170 L256 170 L264 218 L180 218 Z" fill="#1B5B39" fill-opacity="0.16" stroke="#1B5B39" stroke-width="2.2"/>
        <text x="218" y="193" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">LINCS &amp; MIDLANDS</text>
        <text x="218" y="208" text-anchor="middle" fill="#1B5B39" font-family="system-ui,sans-serif" font-size="10">Sage Bangers · Pork Pie</text>
      </a>
      <a href="/regions/east-anglia-and-newmarket/" class="map-region-link" aria-label="East Anglia and Newmarket (${c('east-anglia-and-newmarket')} recipes)">
        <path d="M262 174 L322 184 L318 228 L266 226 Z" fill="#A6630F" fill-opacity="0.18" stroke="#A6630F" stroke-width="2.2"/>
        <text x="292" y="203" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5">EAST ANGLIA</text>
        <text x="292" y="218" text-anchor="middle" fill="#784607" font-family="system-ui,sans-serif" font-size="9.5">Newmarket · Crab</text>
      </a>
      <a href="/regions/west-country-and-gloucester/" class="map-region-link" aria-label="West Country and Gloucester (${c('west-country-and-gloucester')} recipes)">
        <path d="M88 232 L182 224 L188 274 L76 286 Z" fill="#8C3116" fill-opacity="0.16" stroke="#8C3116" stroke-width="2.2"/>
        <text x="135" y="253" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">WEST COUNTRY</text>
        <text x="135" y="268" text-anchor="middle" fill="#8C3116" font-family="system-ui,sans-serif" font-size="10">Pasty · Cider · Clotted Cream</text>
      </a>
      <a href="/regions/london-pie-mash-and-pub-classics/" class="map-region-link" aria-label="London Pie, Mash and Pub Classics (${c('london-pie-mash-and-pub-classics')} recipes)">
        <path d="M196 226 L306 230 L294 276 L194 274 Z" fill="#6D2230" fill-opacity="0.16" stroke="#6D2230" stroke-width="2.2"/>
        <text x="250" y="250" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">LONDON &amp; PUBS</text>
        <text x="250" y="265" text-anchor="middle" fill="#6D2230" font-family="system-ui,sans-serif" font-size="10">Bangers · Mash · Liquor</text>
      </a>
    </g>

    <g transform="translate(366,84)">
      <a href="/regions/cumbria-and-northern-fells/" class="map-region-link">
        <rect x="0" y="0" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#B33D1B" stroke-width="1.5"/>
        <circle cx="20" cy="22" r="6" fill="#B33D1B"/>
        <text x="36" y="19" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">Cumbria &amp; Northern Fells (${c('cumbria-and-northern-fells')} recipes)</text>
        <text x="36" y="35" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Cumberland Coil · Bury Black Pudding · Yorkshires</text>
      </a>
      <a href="/regions/lincolnshire-and-midlands/" class="map-region-link">
        <rect x="0" y="52" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#1B5B39" stroke-width="1.5"/>
        <circle cx="20" cy="74" r="6" fill="#1B5B39"/>
        <text x="36" y="71" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">Lincolnshire &amp; Midlands (${c('lincolnshire-and-midlands')} recipes)</text>
        <text x="36" y="87" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Sage Bangers · Melton Mowbray · Bakewell Tart</text>
      </a>
      <a href="/regions/east-anglia-and-newmarket/" class="map-region-link">
        <rect x="0" y="104" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#A6630F" stroke-width="1.5"/>
        <circle cx="20" cy="126" r="6" fill="#A6630F"/>
        <text x="36" y="123" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">East Anglia &amp; Newmarket (${c('east-anglia-and-newmarket')} recipes)</text>
        <text x="36" y="139" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Newmarket Links · Cromer Crab · Coastal Fish</text>
      </a>
      <a href="/regions/west-country-and-gloucester/" class="map-region-link">
        <rect x="0" y="156" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#8C3116" stroke-width="1.5"/>
        <circle cx="20" cy="178" r="6" fill="#8C3116"/>
        <text x="36" y="175" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">West Country &amp; Gloucester (${c('west-country-and-gloucester')} recipes)</text>
        <text x="36" y="191" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Cornish Pasty · Dorset Apple Cake · Cider Braise</text>
      </a>
      <a href="/regions/scotland-and-borders/" class="map-region-link">
        <rect x="0" y="208" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#2B533E" stroke-width="1.5"/>
        <circle cx="20" cy="230" r="6" fill="#2B533E"/>
        <text x="36" y="227" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">Scotland, Wales &amp; Borders (${c('scotland-and-borders')} recipes)</text>
        <text x="36" y="243" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Kippers · Welsh Rarebit · Borders Roast Lamb</text>
      </a>
      <a href="/regions/london-pie-mash-and-pub-classics/" class="map-region-link">
        <rect x="0" y="260" width="368" height="44" rx="8" fill="#FFFFFF" stroke="#6D2230" stroke-width="1.5"/>
        <circle cx="20" cy="282" r="6" fill="#6D2230"/>
        <text x="36" y="279" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="13">London Pie, Mash &amp; Pubs (${c('london-pie-mash-and-pub-classics')} recipes)</text>
        <text x="36" y="295" fill="#56524B" font-family="system-ui,sans-serif" font-size="11.5">Bangers &amp; Mash · Pie &amp; Liquor · Steak &amp; Ale</text>
      </a>
    </g>
  </svg>
  <figcaption>Regional culinary atlas linking all 92 British &amp; English heritage recipes across six traditional pub and regional sausage districts.</figcaption>
</figure>`;
}

// Editorial Diagram 2: Potato Starch Granule & Ricing Physics
export function renderPotatoRicingPhysicsSvg() {
  return `<figure class="svg-diagram">
  <svg viewBox="0 0 760 270" width="760" height="270" role="img" aria-label="Potato starch cell integrity diagram showing why cold water start, 4 minute colander steam dry and butter before warm milk yield cloud-soft mash while food processors rupture starch into glue">
    <rect width="760" height="270" rx="14" fill="#FAF6EF" stroke="#E3DAC8" stroke-width="1.5"/>
    <text x="26" y="34" fill="#1B1917" font-family="Georgia,serif" font-weight="700" font-size="19">Mash Starch Physics: Ricing + 4-Min Steam-Dry vs. Blade Rupture</text>
    <text x="26" y="54" fill="#56524B" font-family="system-ui,sans-serif" font-size="12.5">Why Maris Piper and King Edward potatoes demand cold salted starts, dry steam evaporation, and butter BEFORE warm milk.</text>

    <g transform="translate(26,74)">
      <rect width="224" height="172" rx="10" fill="#FFFFFF" stroke="#1B5B39" stroke-width="2"/>
      <text x="14" y="24" fill="#1B5B39" font-family="system-ui,sans-serif" font-weight="700" font-size="12">1. COLD WATER + 4M STEAM-DRY</text>
      <circle cx="72" cy="72" r="22" fill="#F2ECE0" stroke="#A6630F" stroke-width="2"/>
      <path d="M58 64 Q72 58 86 64 M56 76 Q72 82 88 76" fill="none" stroke="#1B5B39" stroke-width="1.5"/>
      <text x="146" y="68" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">INTACT</text>
      <text x="146" y="83" text-anchor="middle" fill="#1B5B39" font-family="system-ui,sans-serif" font-size="10">STARCH CELLS</text>
      <text x="14" y="128" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">Cold 1.2% salt water -&gt; 17m simmer</text>
      <text x="14" y="145" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">4 min uncovered steam-dry in hot</text>
      <text x="14" y="160" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">colander drives off excess water.</text>
    </g>

    <g transform="translate(268,74)">
      <rect width="224" height="172" rx="10" fill="#FFFFFF" stroke="#A6630F" stroke-width="2"/>
      <text x="14" y="24" fill="#A6630F" font-family="system-ui,sans-serif" font-weight="700" font-size="12">2. RICER + BUTTER FIRST</text>
      <circle cx="70" cy="72" r="22" fill="#F2ECE0" stroke="#B33D1B" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="70" cy="72" r="15" fill="#F4C768" fill-opacity="0.7"/>
      <text x="148" y="68" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11">FAT-COATED</text>
      <text x="148" y="83" text-anchor="middle" fill="#A6630F" font-family="system-ui,sans-serif" font-size="10">SILK EMULSION</text>
      <text x="14" y="128" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">Pass ONCE through 2.5 mm ricer</text>
      <text x="14" y="145" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">Fold cold butter BEFORE warm milk</text>
      <text x="14" y="160" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">to lock moisture into dry starch.</text>
    </g>

    <g transform="translate(510,74)">
      <rect width="224" height="172" rx="10" fill="#FFFFFF" stroke="#B33D1B" stroke-width="2"/>
      <text x="14" y="24" fill="#B33D1B" font-family="system-ui,sans-serif" font-weight="700" font-size="12">3. NEVER FOOD-PROCESSOR</text>
      <path d="M54 58 L88 86 M88 58 L54 86" stroke="#B33D1B" stroke-width="4" stroke-linecap="round"/>
      <text x="148" y="68" text-anchor="middle" fill="#B33D1B" font-family="system-ui,sans-serif" font-weight="700" font-size="11">SHEARED</text>
      <text x="148" y="83" text-anchor="middle" fill="#56524B" font-family="system-ui,sans-serif" font-size="10">GLUEY PASTE</text>
      <text x="14" y="128" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">High-RPM blades shear granules</text>
      <text x="14" y="145" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">Releasing free amylose chains</text>
      <text x="14" y="160" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">within 3 seconds into sticky glue.</text>
    </g>
  </svg>
  <figcaption>How gentle cold-water simmering, a mandatory 4-minute steam-dry rest, and fat-first folding preserve cloud-soft Maris Piper mash texture.</figcaption>
</figure>`;
}

// Editorial Diagram 3: 45-Minute Onion Maillard Caramelisation Curve
export function renderOnionCaramelisationCurveSvg() {
  return `<figure class="svg-diagram">
  <svg viewBox="0 0 760 280" width="760" height="280" role="img" aria-label="45-Minute Pub Onion Gravy Maillard Caramelisation Curve from raw sweat through golden dehydration to deep mahogany ale deglaze and 5-minute sausage resting rest">
    <rect width="760" height="280" rx="14" fill="#FAF6EF" stroke="#E3DAC8" stroke-width="1.5"/>
    <text x="26" y="34" fill="#1B1917" font-family="Georgia,serif" font-weight="700" font-size="19">Pub Onion Gravy Curve &amp; 5-Minute Sausage Rest Window</text>
    <text x="26" y="54" fill="#56524B" font-family="system-ui,sans-serif" font-size="12.5">Rushing sliced onions under 15 minutes creates pale onion broth; 25–35 minutes of slow evaporation unlocks deep gravy sweetness.</text>

    <g transform="translate(26,76)">
      <line x1="20" y1="150" x2="430" y2="150" stroke="#56524B" stroke-width="1.5"/>
      <line x1="20" y1="20" x2="20" y2="150" stroke="#56524B" stroke-width="1.5"/>
      <path d="M24 142 C90 138 140 120 205 94 C268 68 330 38 420 26" fill="none" stroke="#B33D1B" stroke-width="4" stroke-linecap="round"/>

      <circle cx="80" cy="134" r="6" fill="#D4B274" stroke="#1B1917" stroke-width="1.5"/>
      <text x="80" y="168" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5">0–10m</text>
      <text x="80" y="182" text-anchor="middle" fill="#56524B" font-family="system-ui,sans-serif" font-size="9.5">Water Sweat</text>

      <circle cx="205" cy="94" r="6" fill="#C47822" stroke="#1B1917" stroke-width="1.5"/>
      <text x="205" y="168" text-anchor="middle" fill="#1B1917" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5">12–25m</text>
      <text x="205" y="182" text-anchor="middle" fill="#56524B" font-family="system-ui,sans-serif" font-size="9.5">Golden Sweet</text>

      <circle cx="325" cy="48" r="6" fill="#8C3116" stroke="#1B1917" stroke-width="1.5"/>
      <text x="325" y="168" text-anchor="middle" fill="#B33D1B" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5">26–35m</text>
      <text x="325" y="182" text-anchor="middle" fill="#B33D1B" font-family="system-ui,sans-serif" font-size="9.5">Deep Amber</text>

      <circle cx="420" cy="26" r="7" fill="#1B5B39" stroke="#1B1917" stroke-width="1.5"/>
      <text x="420" y="168" text-anchor="middle" fill="#1B5B39" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5">35–42m</text>
      <text x="420" y="182" text-anchor="middle" fill="#1B5B39" font-family="system-ui,sans-serif" font-size="9.5">Ale &amp; Simmer</text>
    </g>

    <g transform="translate(474,80)">
      <rect x="0" y="0" width="260" height="52" rx="8" fill="#FFFFFF" stroke="#B33D1B" stroke-width="1.4"/>
      <text x="12" y="20" fill="#B33D1B" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">150–160 °C Sausage Render (18m)</text>
      <text x="12" y="38" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">Never prick casings -> hit FSA 75 °C/30s</text>

      <rect x="0" y="62" width="260" height="52" rx="8" fill="#FFFFFF" stroke="#1B5B39" stroke-width="1.4"/>
      <text x="12" y="82" fill="#1B5B39" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">Mandatory 5-Min Resting Window</text>
      <text x="12" y="100" fill="#56524B" font-family="system-ui,sans-serif" font-size="11">Fold roasting fond dripping into gravy</text>

      <rect x="0" y="124" width="260" height="52" rx="8" fill="#171614"/>
      <text x="12" y="144" fill="#E8B968" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5">Nape Test &amp; Warm Plate Service</text>
      <text x="12" y="162" fill="#FAF6EF" font-family="system-ui,sans-serif" font-size="11">Coats spoon cleanly -> serve over mash</text>
    </g>
  </svg>
  <figcaption>Slow onion caramelisation curve paired with the 150–160 °C sausage sear and 5-minute resting window so gravy absorbs fond juices.</figcaption>
</figure>`;
}
