/**
 * @license MIT
 * ============================================================================
 * src/data/realms.ts — Typed RaggieSoft Universe Archway Registry, Cast & Lore
 * Property: https://waystation.raggiesoft.com (raggiesoft-waystation)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL TYPESCRIPT GUIDE):
 *   What is this file, what feeds into it, and what visible UI does it power?
 *     This TypeScript module is the single strongly typed content model for
 *     **The Uncharted Waystation** (`https://waystation.raggiesoft.com`),
 *     aligned 1:1 with all three books of `/books/waystation` in Ocean View
 *     Archives (*Book One: Before the Ramp — Childhood in Chesapeake*,
 *     *Book Two: Tidewater and Studio 205*, and *Book Three: Vaeloria —
 *     Beyond the Studio Rift*):
 *
 *       1. `UNIVERSE_REALMS`: All 16 outward glowing runestone archways
 *          encircling the Star-Court, complete with welcoming tips from all
 *          three Keepers (**Nolan Lennox**, **Gwen Lennox**, and **Mallory
 *          Walsh**) plus `hintKeywords` that match mistyped URLs on our
 *          friendly 404 safety-net banner.
 *       2. `WAYSTATION_KEEPERS`: Full character dossiers for older brother
 *          **Nolan Lennox** (`24, 5'7"`), his tall younger sister and lifelong
 *          safe person **Gwen Lennox** (`19, 6'1"`), and his plain-spoken
 *          girlfriend **Mallory Walsh** (`24, 5'5"`), who tumbled barefoot
 *          together off Studio 205's plaid-blanketed bed into Vaeloria, woke
 *          the Three-Ring Bronze Astrolabe, and later moved **Doorway Sixteen**
 *          into step-free **Garden Apartment 1A** in Ghent.
 *       3. `SUPPORTING_CAST`: Key figures from Chesapeake and Norfolk
 *          (**Grandpa Walter Lennox**, Blue Tech Store #421 manager **Ray
 *          Halstead**, Norfolk Cab #47 owner-operator **Denise Carter**, and
 *          Nolan's manipulative ex **Tammy**) alongside Vaeloria's neighbors
 *          (**Bramwell Kettle**, **Barge-Master Maren**, **Sister Caelia**,
 *          **Archivist Thorne**, and Cloudbrook Hollow's **Master Doran &
 *          Tamsin**).
 *       4. `TWO_WORLD_CHRONICLES`: Seven illustrated story acts spanning
 *          Books One, Two, and Three (`1984–2002`) and all 20 interactive
 *          Story Crossroads.
 *       5. `WAYSTATION_ROUTES`: Canonical pre-rendered routes (`/`, `/guides`,
 *          `/story`, `/realms`) checked at build time for strict search-preview
 *          length caps (`<= 60` char title, `<= 155` char description).
 *
 *   100-Level TypeScript Tip (`interface` & String Union Types):
 *     Notice `export type RealmCategory = 'all' | 'stories' | 'music' | 'lore' | 'hub'`.
 *     In TypeScript, a string union acts like a compile-time safety guardrail:
 *     if anyone ever mistypes `'story'` instead of `'stories'`, `tsc --noEmit`
 *     catches the mistake immediately before a single HTML file is built!
 * ============================================================================
 */

// Base URLs and IndexNow instant-search-indexing key shared with `scripts/prerender.ts`.
export const CDN_BASE = 'https://assets.raggiesoft.com';
export const SITE_ORIGIN = 'https://waystation.raggiesoft.com';
export const INDEXNOW_KEY = '726167676965736f6674696e6465786e';

// String union restricting category radio buttons to five valid filter buckets.
export type RealmCategory = 'all' | 'stories' | 'music' | 'lore' | 'hub';

// Shape of each radio filter pill rendered inside `<fieldset class="ws-fieldset">`.
export interface CategoryOption {
  id: RealmCategory;
  label: string;
  runeIcon: string;
}

/**
 * Five mutually exclusive radio filter options: exposing 2 to 5 choices as visible
 * radio buttons instead of hiding them inside a `<select>` dropdown lets visitors
 * switch portal categories in one tap on phones, keyboards, and screen readers.
 */
export const REALM_CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'All 16 Archways', runeIcon: '✦' },
  { id: 'stories', label: 'Novels & Crossroads', runeIcon: '📖' },
  { id: 'music', label: 'Music & Bands', runeIcon: '🎧' },
  { id: 'lore', label: 'Lore, Space & Backstage', runeIcon: '🔮' },
  { id: 'hub', label: 'Home, Apps & Stories Behind', runeIcon: '🏰' }
];

/**
 * Shape of each outward portal card in the 16-Archway Astrolabe Directory.
 * `Exclude<RealmCategory, 'all'>` tells TypeScript every individual portal must
 * belong to a concrete category (`'stories' | 'music' | 'lore' | 'hub'`), never `'all'`.
 */
export interface UniverseRealm {
  id: string;
  name: string;
  archwayTitle: string;
  category: Exclude<RealmCategory, 'all'>;
  glyph: string;
  url: string;
  hostDisplay: string;
  description: string;
  keeperTip: string;
  hintKeywords: string[];
}

/**
 * All 16 outward portals radiating around the Three-Ring Bronze Astrolabe
 * (matching Chapter 8 of Book Three, "Sixteen Glowing Archways and the Open Horizon").
 * Nolan, Gwen, and Mallory all take turns welcoming lost travelers on the cards!
 */
export const UNIVERSE_REALMS: UniverseRealm[] = [
  {
    id: 'hub',
    name: 'RaggieSoft Home (Front Door)',
    archwayTitle: 'The Grand Citadels Gate',
    category: 'hub',
    glyph: '🌐',
    url: 'https://raggiesoft.com',
    hostDisplay: 'raggiesoft.com',
    description:
      'The welcoming front door to the entire RaggieSoft creative universe—spotlighting our books, music, interactive worlds, and quick ways to dive right in.',
    keeperTip:
      'Nolan: “Not sure which archway to try first? Step through the main gate—Gwen, Mallory, and I keep it right at the top of our compass.”',
    hintKeywords: ['home', 'main', 'hub', 'start', 'welcome']
  },
  {
    id: 'launcher',
    name: 'RaggieSoft Launcher (Desktop App Hub)',
    archwayTitle: 'The Brass Clockwork Dock Arch',
    category: 'hub',
    glyph: '🚀',
    url: 'https://launcher.raggiesoft.com',
    hostDisplay: 'launcher.raggiesoft.com',
    description:
      'One calm, account-free desktop home to install, open, and update RaggieSoft Book Reader, RaggieSoft Engine Room, Backstage, and StoreTrainer for offline enjoyment.',
    keeperTip:
      'Mallory: “Clean systems design in action—every desktop app opens from one uncluttered dock with zero accounts or surprise pop-ups getting in your way.”',
    hintKeywords: ['launcher', 'desktop', 'app', 'download', 'install', 'setup', 'update', 'offline', 'suite']
  },
  {
    id: 'a11y',
    name: 'RaggieSoft Accessibility Studio',
    archwayTitle: 'The Sapphire Lens & Compass Arch',
    category: 'hub',
    glyph: '♿',
    url: 'https://raggiesoftstudio.com/accessibility-studio',
    hostDisplay: 'raggiesoftstudio.com',
    description:
      'Dedicated studio suite for inspecting, reviewing, and improving everyday readability, keyboard navigation, color contrast, and timed captions.',
    keeperTip:
      'Nolan: “After years of missing curb cuts on Earth before rolling into Cloudbrook Hollow, building doorways everyone can move through comfortably means everything to us.”',
    hintKeywords: ['a11y', 'accessibility', 'studio', 'audit', 'ide', 'contrast', 'updates', 'dispatch']
  },
  {
    id: 'jessica',
    name: 'Jessica — Stories Behind Every Project',
    archwayTitle: 'The Warm Hearthstone Study Arch',
    category: 'hub',
    glyph: '🛡️',
    url: 'https://jessica.raggiesoft.com',
    hostDisplay: 'jessica.raggiesoft.com',
    description:
      'Step into Jessica Ragsdale’s Virginia Beach study for the personal story behind every RaggieSoft project, the November 2006 rescue & seed desk, and Rachel’s (“Bug’s”) quality-testing notes.',
    keeperTip:
      'Gwen: “As a fiercely protective sister myself, Jessica’s study is my favorite stop—she shares the heart behind every single book, band, and room!”',
    hintKeywords: ['jessica', 'origin', 'behind', 'bear', 'bug', 'sister', 'family', 'moosewood', 'seed']
  },
  {
    id: 'books',
    name: 'Ocean View Archives (Book Reader)',
    archwayTitle: 'The Sunlit Library Arch',
    category: 'stories',
    glyph: '📚',
    url: 'https://books.raggiesoft.com',
    hostDisplay: 'books.raggiesoft.com',
    description:
      'Read all full-length RaggieSoft novels online for free—tended by the OVA Siblings (Isabel, Eleanor, Sophia, and Oliver) with chapter soundtracks and saved bookmarks.',
    keeperTip:
      'Gwen: “Typed book instead of books? Right through this arch—Isabel keeps the reading lamps warm, and all three books of our Waystation story live right inside!”',
    hintKeywords: [
      'book',
      'read',
      'novel',
      'story',
      'library',
      'ova',
      'ocean',
      'katie',
      'rachel',
      'aubrie',
      'drew',
      'nolan',
      'gwen',
      'mallory',
      'vaeloria',
      'beyond'
    ]
  },
  {
    id: 'crossroads',
    name: 'RaggieSoft Story Crossroads',
    archwayTitle: 'The Three-Signpost Compass Arch',
    category: 'stories',
    glyph: '🧭',
    url: 'https://crossroads.raggiesoft.com',
    hostDisplay: 'crossroads.raggiesoft.com',
    description:
      'Our interactive branching-fiction imprint hosted by brother and sister Rowan & Iris Hawthorne—where every Crossroads option opens a complete, coequal storyline.',
    keeperTip:
      'Mallory: “Every signpost remembers what you chose earlier—across all twenty Crossroads from Nolan’s 1999 food-court lunch to Keepers’ Hall and our king bed in Ghent.”',
    hintKeywords: ['crossroad', 'branch', 'choice', 'choose', 'path', 'interactive', 'rowan', 'iris']
  },
  {
    id: 'cedarrun',
    name: 'Cedar Run Wilderness Guide',
    archwayTitle: 'The Old-Growth Cedar Arch',
    category: 'stories',
    glyph: '🌲',
    url: 'https://cedarrun.raggiesoft.com',
    hostDisplay: 'cedarrun.raggiesoft.com',
    description:
      'Step into Colville National Forest with eighteen-year-old triplets Luke, Tessa, and Sadie Bridger—explore their hand-built shelters, Milky Way skies, and 1975 folk songbook.',
    keeperTip:
      'Gwen: “Rain on split cedar shakes and a river of stars overhead—it feels like cousin country to Vaeloria’s mountain pines!”',
    hintKeywords: ['cedar', 'forest', 'woods', 'triplet', 'luke', 'tessa', 'sadie', 'shelter', 'camp']
  },
  {
    id: 'music',
    name: 'RaggieSoft Engine Room',
    archwayTitle: 'The Starlight Amphitheater Arch',
    category: 'music',
    glyph: '🎧',
    url: 'https://music.raggiesoft.com',
    hostDisplay: 'music.raggiesoft.com',
    description:
      'Stream the complete Engine Room Records catalog with synchronized sing-along lyrics, curated story playlists, and continuous radio.',
    keeperTip:
      'Nolan: “You can hear 1980s synth-rock and symphonic chords echoing right through the runestones—almost like Keepers’ Hall’s Bronze Reed-Chime Salon!”',
    hintKeywords: ['music', 'song', 'listen', 'audio', 'album', 'track', 'radio', 'stream', 'lyric', 'soundtrack']
  },
  {
    id: 'engineroom',
    name: 'Engine Room Records',
    archwayTitle: 'The Brass Turntable Arch',
    category: 'music',
    glyph: '⚙️',
    url: 'https://engineroom.raggiesoft.com',
    hostDisplay: 'engineroom.raggiesoft.com',
    description:
      'Meet all official Engine Room Records bands and ensembles—from Crimson Node and Firelight to Fractured Prisms, Mana Canvas, and The Paper Wall.',
    keeperTip:
      'Mallory: “Complete band rosters, album timelines, and studio liner notes organized in one crisp, easy-to-browse archive.”',
    hintKeywords: ['engine', 'record', 'label', 'artist', 'band', 'firelight', 'prism', 'crimson', 'mana']
  },
  {
    id: 'stardust',
    name: 'The Stardust Engine',
    archwayTitle: 'The Blacksburg Synth-Rock Arch',
    category: 'music',
    glyph: '🚀',
    url: 'https://stardust.raggiesoft.com',
    hostDisplay: 'stardust.raggiesoft.com',
    description:
      'Official home of Ryan & Cassidy O’Connell, twin cousins Evan & Tyler Wright, and Holly O’Connell—celebrating four decades of iconic 1980s synth-rock.',
    keeperTip:
      'Nolan: “Gwen, Mallory, and I watched Ad Astra discs together on Studio 205’s corner bed—pure 1980s synth-rock energy!”',
    hintKeywords: ['stardust', 'ryan', 'cassidy', 'holly', 'synth', 'tour', 'astra']
  },
  {
    id: 'lore',
    name: 'RaggieSoft Lore Archive',
    archwayTitle: 'The Constellation Cartography Arch',
    category: 'lore',
    glyph: '🗺️',
    url: 'https://lore.raggiesoft.com',
    hostDisplay: 'lore.raggiesoft.com',
    description:
      'Explore interactive character constellations, historical timelines, campus landmarks, and regional transit maps connecting the literary universe.',
    keeperTip:
      'Mallory: “Give me a clear, literal map where every person, campus, and bus route connects—this archive tracks them all.”',
    hintKeywords: ['lore', 'wiki', 'timeline', 'character', 'place', 'world', 'encyclopedia', 'cpi', 'vdu']
  },
  {
    id: 'backstage',
    name: 'RaggieSoft Backstage',
    archwayTitle: 'The Velvet Curtain Arch',
    category: 'lore',
    glyph: '🎬',
    url: 'https://backstage.raggiesoft.com',
    hostDisplay: 'backstage.raggiesoft.com',
    description:
      'Behind-the-scenes story dossiers, character deep dives, curated multi-era Story Arcs, and standalone alternate-scenario explorations.',
    keeperTip:
      'Nolan: “Want to read how Studio 205’s VCR clock stayed at 9:15 PM—or why Denise Carter switched Cab 47’s meter off for me in Norfolk? Both dossiers are inside!”',
    hintKeywords: ['backstage', 'bonus', 'behind', 'arc', 'whatif', 'what-if', 'dossier', 'extra']
  },
  {
    id: 'nebulae',
    name: 'RaggieSoft Nebulae',
    archwayTitle: 'The Deep-Space Observatory Arch',
    category: 'lore',
    glyph: '🌌',
    url: 'https://nebulae.raggiesoft.com',
    hostDisplay: 'nebulae.raggiesoft.com',
    description:
      'Interactive cosmic visualizer charting the Caelum-IV planetary survey and deep-space starfields from Escape Velocity: Ad Astra.',
    keeperTip:
      'Gwen: “Peek through that arch from our Moon-Glass Observatory and you’re staring straight into a glowing deep-space nebula.”',
    hintKeywords: ['nebula', 'space', 'star', 'planet', 'caelum', 'cosmos', 'galaxy']
  },
  {
    id: 'storetrainer',
    name: 'RaggieSoft StoreTrainer',
    archwayTitle: 'The Classic Desktop Arch',
    category: 'hub',
    glyph: '💾',
    url: 'https://storetrainer.raggiesoft.com',
    hostDisplay: 'storetrainer.raggiesoft.com',
    description:
      'Step back to classic late-1990s PC nostalgia—preserving pre-AI classic games, utilities, and the vintage RaggieSoft StoreTrainer launcher.',
    keeperTip:
      'Mallory: “Nolan and I first connected at Blue Tech’s quiet corner breakroom table over late-nineties computer manuals—this arch is pure beige-monitor joy!”',
    hintKeywords: ['trainer', 'game', 'retro', 'classic', 'pc', 'win98', 'quantum']
  },
  {
    id: 'corporate',
    name: 'RaggieSoft Media & Licensing',
    archwayTitle: 'The Guildhall Charter Arch',
    category: 'hub',
    glyph: '🏢',
    url: 'https://corporate.raggiesoft.com',
    hostDisplay: 'corporate.raggiesoft.com',
    description:
      'Creative Commons open-culture details, commercial music and literary licensing inquiries, and brand information for RaggieSoft Media.',
    keeperTip:
      'Gwen: “Looking for Creative Commons details or commercial licensing? The Guildhall desk has everything laid out clearly.”',
    hintKeywords: ['corporate', 'media', 'license', 'licensing', 'legal', 'press', 'contact', 'about']
  },
  {
    id: 'portfolio',
    name: 'Michael P. Ragsdale',
    archwayTitle: 'The Master Builder’s Workshop',
    category: 'hub',
    glyph: '👔',
    url: 'https://michaelpragsdale.com',
    hostDisplay: 'michaelpragsdale.com',
    description:
      'Creator dossier, software architecture portfolio, and build-team showcase by Michael P. Ragsdale.',
    keeperTip:
      'Nolan: “Meet the person who wrote our journey—and built this Waystation courtyard and all sixteen portals—from scratch.”',
    hintKeywords: ['michael', 'ragsdale', 'portfolio', 'resume', 'creator', 'author', 'developer']
  }
];

/**
 * Typed profile for each of the three Waystation Keepers rendered on `/`, `/guides`, and `404`.
 */
export interface KeeperProfile {
  id: string;
  name: string;
  statsBadge: string;
  astrolabeRing: string;
  mobilityAndGear: string;
  summary: string;
  voiceQuote: string;
}

/**
 * The three human Keepers of the Uncharted Waystation (`Nolan`, `Gwen`, and `Mallory`),
 * reflecting their full Book One–Three arc across Chesapeake, Norfolk, and Vaeloria.
 */
export const WAYSTATION_KEEPERS: KeeperProfile[] = [
  {
    id: 'nolan',
    name: 'Nolan Lennox',
    statsBadge: 'Age 24 • 5\'7" • Older Brother & First Keeper',
    astrolabeRing: 'Inner Ground-Way Ring (Steady Pacing & Causeway Bearings)',
    mobilityAndGear:
      'Matte-silver single-tube Lofstrand forearm crutches & cloud-wool-cushioned manual wheelchair; navy tee, Grandpa Walter’s green-and-navy plaid wool blanket',
    summary:
      'Orphaned at age six alongside one-year-old Gwen by a blinding Afton Mountain fog pileup and raised in Grandpa Walter’s adapted two-story home off Eden Way North, verbal autistic computer-lab technician Nolan is literal-spoken, meticulous, and fiercely loyal. After weathering Tammy’s Pinecrest Court trailer near Robert Hall and rebuilding with Gwen inside tiny Studio 205 while working his seated bench at the CCHR Norfolk Campus, Nolan found effortless honesty with Mallory Walsh—sleeping peacefully right in the middle between Gwen on his right and Mallory on his left in both Keepers’ Hall and their Ghent king bed.',
    voiceQuote:
      '“Back in Studio 205, fifty-four inches of corner mattress barely fit us behind a groaning 1965 elevator. Now Doorway Sixteen links our step-free Ghent bedroom straight to Keepers’ Hall—and nobody ever gets rushed or left behind.”'
  },
  {
    id: 'gwen',
    name: 'Gwen Lennox',
    statsBadge: 'Age 19 • 6\'1" • Younger Sister & Nolan’s Safe Person',
    astrolabeRing: 'Outer Celestial Ring (Twin-Moon Orbital Math)',
    mobilityAndGear:
      'Matte-charcoal single-tube Lofstrand forearm crutches & cloud-wool-cushioned manual wheelchair; burgundy tee, star-vellum charts & brass spyglass',
    summary:
      'Six inches taller than her older brother—who refused as a boy to sleep upstairs while childhood leg-surgery casts kept Gwen on Grandpa Walter’s downstairs sofa bed—straight-A Ghent High senior Gwen is Nolan’s lifelong safe person whose deep, unhurried hugs steady his breathing without a word of translation. She spotted the CCHR campus computer-lab job that freed Nolan from four-hour winter bus hauls, welcomed Mallory into their circle with proud sisterly joy, and plotted the Ivory and Rose-Amber moon tides that woke Keepers’ Hall.',
    voiceQuote:
      '“Out on Vaeloria’s star-moss trail, Mallory told us there’s an actual phrase—‘safe person’—for how Nolan and I have hugged since we were kids, and I told Mal she’s officially on Nolan’s safe-person roster too!”'
  },
  {
    id: 'mallory',
    name: 'Mallory Walsh',
    statsBadge: 'Age 24 • 5\'5" • Nolan’s Girlfriend & Third Keeper',
    astrolabeRing: 'Middle Runic Vernier Ring (Ternary Slate Ciphers)',
    mobilityAndGear:
      'Able-bodied (walks in canvas sneakers or barefoot at Nolan & Gwen’s exact unhurried pace); copper-auburn ponytail with blue ballpoint pen behind her right ear, thin silver wire-rimmed glasses, forest-green cardigan & brass-beaded ternary slates',
    summary:
      'Verbal autistic, perceptive, and refreshingly direct, Computers and Software Shift Supervisor Mallory Walsh transferred from Blue Tech Store #420 in Virginia Beach to Emerald Creek’s Store #421 in March 2001—connecting immediately with Nolan at the quiet corner breakroom table over operating-system manuals, telling him “the bug isn’t in your hardware,” and ethically keeping her feelings behind her silver supervisor pin until the weekend Nolan left Blue Tech for CCHR (after racing west alongside Gwen on the cross-country rescue routes). She jogged up twenty-two terrazzo stairs to Studio 205 in the rain to ask Nolan out in plain literal syntax, stood with Gwen to shut Tammy down cold at The Admiral Center, harmonized the Astrolabe’s middle cipher ring, and moved into step-free Garden Apartment 1A in Ghent with Nolan and Gwen—calibrating the brass harmonic fork that carried Doorway Sixteen onto their shared bedroom wall.',
    voiceQuote:
      '“I say what I mean in plain syntax, so Nolan never has to guess a hidden rule around Gwen or me. Whether we’re clicking ternary beads on Keepers’ Hall’s parapet or curled up in Ghent, all three of us belong under one roof.”'
  }
];

/**
 * Typed profile for supporting characters across Chesapeake/Norfolk Earth and Vaeloria.
 */
export interface SupportingCharacter {
  id: string;
  world: 'earth' | 'vaeloria';
  name: string;
  roleBadge: string;
  icon: string;
  summary: string;
}

/**
 * Supporting cast across Books One & Two (Chesapeake & Norfolk) and Book Three (Vaeloria).
 */
export const SUPPORTING_CAST: SupportingCharacter[] = [
  {
    id: 'walter',
    world: 'earth',
    name: 'Grandpa Walter Lennox',
    roleBadge: 'Eden Way North, Chesapeake • Late Grandfather',
    icon: '🧣',
    summary:
      'Retired Navy machinist who took in orphaned six-year-old Nolan and one-year-old Gwen after the Afton Mountain fog pileup—pulling a city building permit to pour concrete piers for a one-in-twelve ramp and adapt his entire first floor, seeing Gwen through childhood leg casts on the family-room sofa bed, and leaving behind the green-and-navy plaid wool blanket that crossed the 9:15 PM rift with all three Keepers.'
  },
  {
    id: 'ray',
    world: 'earth',
    name: 'Ray Halstead',
    roleBadge: 'Emerald Creek Blue Tech Store #421 • Store Manager',
    icon: '🏪',
    summary:
      'Fair, fatherly fifty-two-year-old manager who valued Nolan’s spotless diagnostics, gave the CCHR Norfolk Campus IT director a glowing ten-minute reference, and chuckled warmly over his Navy mug when Shift Supervisor Mallory Walsh gave notice to move into Ghent with Nolan and Gwen after “one really long Friday evening.”'
  },
  {
    id: 'denise',
    world: 'earth',
    name: 'Denise Carter',
    roleBadge: 'Monticello Ave Terminal • Cab #47 Owner-Operator',
    icon: '🚕',
    summary:
      'Kindhearted thirty-eight-year-old Norfolk cabbie beneath the 1961 Pathfinder terminal’s concrete mushroom canopy—having escaped her own controlling partner seven months earlier—who loads Nolan’s wheelchair into Cab 47 with unhurried respect, switches her fare meter flat off, and refuses even Grandpa Walter’s twenty-dollar bill.'
  },
  {
    id: 'tammy',
    world: 'earth',
    name: 'Tammy',
    roleBadge: 'Pinecrest Court & Norfolk Terminal • Book Two Foil',
    icon: '⚡',
    summary:
      'Sweet-voiced in front of family and sharply controlling behind closed doors, five-foot-tall Tammy rushed twenty-one-year-old Nolan from a Day-One Emerald Creek Mall food-court lunch into her un-air-conditioned trailer near Robert Hall, dragged him to the Norfolk Pathfinder terminal on a Tuesday whim without forty-eight-hour lift notice, and saw her final June 2002 ambush at The Admiral Center food court dismantled in thirty seconds flat by Mallory and Gwen.'
  },
  {
    id: 'bramwell',
    world: 'vaeloria',
    name: 'Bramwell Kettle',
    roleBadge: 'Three-Faced Sunken Milestone • Borderland Toll-Keeper',
    icon: '🫖',
    summary:
      'Warmhearted lantern-keeper in a patched wool cloak who greets barefoot Nolan, Gwen, and Mallory beside a crackling brazier with spiced pear tea, thick felted foot-wraps, and the lore of the Slow-Footed Order’s three step-free roads.'
  },
  {
    id: 'maren',
    world: 'vaeloria',
    name: 'Barge-Master Maren',
    roleBadge: 'Route 1 • Glasswater Lantern-Barge Canal',
    icon: '🛶',
    summary:
      'Steady canal pilot of the Starlight Reed whose wide, cushioned cedar deck glides through glowing sapphire-lantern locks while Gwen charts double-moon reflections overhead.'
  },
  {
    id: 'caelia',
    world: 'vaeloria',
    name: 'Sister Caelia',
    roleBadge: 'Route 2 • Whisperwood Cushion-Moss Road',
    icon: '🌿',
    summary:
      'Gentle herbalist of the Slow-Footed Order tending the three-inch-deep velvet moss causeway and ninety-eight-degree crystal mineral foot-basins along the forest road.'
  },
  {
    id: 'thorne',
    world: 'vaeloria',
    name: 'Archivist Thorne',
    roleBadge: 'Route 3 & Keepers’ Hall • Scholar-Engineer',
    icon: '⚙️',
    summary:
      'Soft-spoken cliffside scholar maintaining the water-balanced sky gondolas, introducing Nolan, Gwen, and Mallory to Keepers’ Hall Mansion’s outer wings, and teaching Mallory to calibrate the brass harmonic fork for Doorway Sixteen.'
  },
  {
    id: 'doran-tamsin',
    world: 'vaeloria',
    name: 'Master Doran & Tamsin',
    roleBadge: 'Cloudbrook Hollow • Ironsmith & Master Weaver',
    icon: '🥐',
    summary:
      'Village ironsmith Master Doran trues Gwen’s bent front caster fork with a brass wrench and oils all eight wheel hubs with pine-seed lubricant while his wife Tamsin from the weavers’ guild laces breathable slate-blue cloud-wool covers over Nolan’s cracked vinyl armrests beside Cloudbrook Hollow’s thirty-two-inch recessed market counters.'
  }
];

/**
 * Typed milestone entry for `/story` ("Three-Book Story & Crossroads").
 */
export interface StoryMilestone {
  actLabel: string;
  eraBadge: string;
  title: string;
  body: string;
  crossroadsNote: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

/**
 * Seven-act illustrated story walkthrough spanning Book One (1984–1998), Book Two
 * (1999–2002), and Book Three (Vaeloria & Ghent Lockstep, Oct–Dec 2002).
 */
export const TWO_WORLD_CHRONICLES: StoryMilestone[] = [
  {
    actLabel: 'Act I • 1984–1998',
    eraBadge: 'Book One • Childhood off Eden Way North',
    title: 'Concrete Piers, One-in-Twelve, and Refusing to Sleep Upstairs Alone',
    body:
      'Orphaned at ages six and one by a blinding Afton Mountain fog pileup, Nolan and his younger sister Gwen grew up in Chesapeake under the steady hands of their retired Navy machinist grandfather Walter Lennox—who pulled a city permit to pour concrete piers for a one-in-twelve driveway ramp, adapted his entire first floor, and saw Gwen through childhood leg-surgery plaster casts on the downstairs pull-out sofa bed while young Nolan flatly refused to go sleep upstairs without her.',
    crossroadsNote:
      'Long before either teenager knew the phrase “safe person,” Grandpa Walter’s house forged an unbreakable sibling anchor—where deep, unhurried greeting and goodbye hugs always steadied Nolan’s breathing.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e001/e001_c001_p001_safe_home_emerald_creek_porch.jpg`,
    imageAlt:
      'On the covered wooden front porch of Grandpa Walter’s Chesapeake home in autumn, twenty-three-year-old Nolan Lennox (5-foot-7, olive jacket and jeans) and his taller sister Gwen Lennox (6-foot-1, burgundy plaid flannel and jeans) share a deep, eyes-closed safe-person hug beside Nolan’s canvas duffel bag and both pairs of matte-silver and matte-charcoal single-tube Lofstrand forearm crutches',
    imageCaption:
      'Home on Grandpa Walter’s porch: Nolan (5\'7") and taller younger sister Gwen (6\'1") sharing the unhurried safe-person hug forged in childhood.'
  },
  {
    actLabel: 'Act II • 1999–2001',
    eraBadge: 'Book Two • Blue Tech Breakroom & Pinecrest Court',
    title: 'Missed Food-Court Hints—and “The Bug Isn’t in Your Hardware”',
    body:
      'At twenty-one, taking Tammy’s Day-One Emerald Creek Mall food-court line (“I’m ready for everything”) completely literally, Nolan is rushed toward her un-air-conditioned trailer at Pinecrest Court near Robert Hall with blank Sunday mall bus service. In March 2001, newly transferred Computers and Software Shift Supervisor Mallory Walsh joins Store #421—quietly sharing peanut-butter crackers at the back breakroom corner, talking operating-system memory protection, and telling Nolan plainly: “If somebody keeps changing the specification just to yell at you, the bug isn’t in your hardware.”',
    crossroadsNote:
      'Four Autumn 1999 Crossroads let Nolan walk away right at the mall food court, bedroom clinic-papers setup, Sunday supper, or November trailer-lease talk—while Mallory ethically keeps her growing feelings tucked behind her silver supervisor pin while Nolan works in her department.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e001/e001_c001_p008_mallory_breakroom_quantum_os.jpg`,
    imageAlt:
      'At a quiet back-corner Formica table in the Emerald Creek Blue Tech employee breakroom, twenty-three-year-old Shift Supervisor Mallory Walsh (copper-auburn ponytail with blue pen behind her right ear, thin silver wire-rimmed glasses, royal-blue polo) talks warmly beside a silver software CD-ROM jewel case across from Nolan Lennox in his manual wheelchair with his matte-silver single-tube Lofstrand forearm crutches stowed upright behind his backrest',
    imageCaption:
      'Quiet thirty-minute lunches in Store #421’s back breakroom corner, where Mallory Walsh first proves what steady, unpressured respect looks like.'
  },
  {
    actLabel: 'Act III • August 2001',
    eraBadge: 'Book Two Crossroads • Norfolk Pathfinder Terminal to the West',
    title: 'Ninety-Nine Dollars Without Lift Notice—and Thirteen Coequal Ways Home',
    body:
      'Two months before Gwen’s eighteenth birthday, Tammy drags twenty-three-year-old Nolan to the 1961 Monticello Avenue Pathfinder terminal for an impulsive ninety-nine-dollar bus trip to Seattle without calling forty-eight hours ahead for a hydraulic wheelchair lift—expecting his chair to ride folded underneath in baggage while he hauls himself up four steep aluminum steps.',
    crossroadsNote:
      'Thirteen August 2001 Crossroads: Roll out from the Monticello locker alcove or refuse at Gate Four to ride home free in Denise Carter’s Cab 47, catch CVTA and CTTA transit back from Hampton, Newport News, or Williamsburg, flag help from Richmond to Salt Lake City, or endure the road to Pasco and Seattle where Gwen and Mallory Walsh race west to bring Nolan safely home.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e001/e001_c001_p009_norfolk_pathfinder_ticket_line.jpg`,
    imageAlt:
      'Inside the fluorescent-lit concrete Norfolk Pathfinder bus terminal, twenty-three-year-old Nolan Lennox sits upright in his manual wheelchair with his canvas duffel across his lap and his matte-silver single-tube Lofstrand forearm crutches secured behind his backrest, looking steadily toward five-foot-tall Tammy holding paper bus tickets at the counter',
    imageCaption:
      'Inside the 1961 Norfolk Pathfinder terminal on Monticello Avenue—where every Crossroads option opens a complete road back to Tidewater.'
  },
  {
    actLabel: 'Act IV • 2001–2002',
    eraBadge: 'Studio 205, CCHR & The Admiral Center',
    title: 'Plain Syntax on the Second-Floor Landing & Tammy’s Ambush Shut Down Cold',
    body:
      'After Grandpa Walter’s hospital lien forces the sale of their Chesapeake home, Nolan and Gwen keep a safe roof over Gwen’s Ghent High classes by sharing eleven-by-eighteen-foot Studio 205 at Harborview Towers, and Nolan lands a six-minute CVTA Route 2 computer-lab bench at the CCHR Norfolk Campus. Clocking out together on Nolan’s final Friday at Blue Tech, Mallory drives him home, returns through Saturday rain up twenty-two terrazzo stairs in her forest-green cardigan to ask him out in crystal-clear syntax on the landing, and later laces her fingers through Nolan’s beside six-foot-one Gwen to dismantle Tammy’s June 2002 ambush at The Admiral Center food court.',
    crossroadsNote:
      'Zero awkwardness, zero hidden tests: seeing Nolan and Gwen share one fifty-four-inch corner bed so Gwen could finish high school safely only made Mallory respect and love both siblings more.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e001/e001_c001_p016_admiral_center_food_court_tammy.jpg`,
    imageAlt:
      'Beneath the bright glass skylights of The Admiral Center third-floor food court in Downtown Norfolk, Nolan Lennox in his manual wheelchair and Mallory Walsh in thin silver wire-rimmed glasses sit side by side with their fingers laced together on the tabletop across from six-foot-one Gwen Lennox in her wheelchair, leaving ex-girlfriend Tammy speechless beside their table',
    imageCaption:
      'United under The Admiral Center skylights in June 2002: Mallory and Gwen shut Tammy’s final attempt to poison Nolan’s happiness down in thirty seconds flat.'
  },
  {
    actLabel: 'Act V • Oct 25, 2002 (9:15 PM)',
    eraBadge: 'Book Three Crossroads • Star-Moss Hollow & Sunken Milestone',
    title: 'Barefoot Through the Amber Rift—and Naming Nolan’s “Safe Person”',
    body:
      'On Gwen’s nineteenth-birthday Friday night in Studio 205—forty-seven minutes into speakerphone hold over Gwen’s bent wheelchair caster fork, all three shoeless atop Grandpa Walter’s plaid blanket—the rain-streaked wall shimmers into warm amber stained glass. Refusing to let go of one another, Nolan, Gwen, and Mallory tumble barefoot into Vaeloria with Grandpa’s blanket and their four forearm crutches, where Mallory shares the phrase “safe person” for Gwen’s lifelong hugs and toll-keeper Bramwell Kettle welcomes all three to the Three-Faced Sunken Milestone.',
    crossroadsNote:
      'Book Three’s 3-Way Signpost: Choose Barge-Master Maren’s Glasswater Lantern-Barge Canal, Sister Caelia’s Whisperwood Cushion-Moss Road, or Archivist Thorne’s Brass Counterweight Gondola Way—all built step-free by the Slow-Footed Order.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e001/e001_c002_p001_three_roads_milestone.jpg`,
    imageAlt:
      'At a twilight crossroads beneath Vaeloria’s two glowing moons, friendly cloaked toll-keeper Bramwell Kettle gestures beside a carved three-faced stone milestone and warm brazier toward three gentle paths while barefoot Nolan, taller sister Gwen on their Lofstrand forearm crutches, and Mallory Walsh in her green cardigan listen together',
    imageCaption:
      'Toll-keeper Bramwell Kettle greets barefoot Nolan, Gwen, and Mallory beside the Slow-Footed Order’s Three-Faced Sunken Milestone.'
  },
  {
    actLabel: 'Act VI • 9:15 PM Frozen on Earth',
    eraBadge: 'Keepers’ Hall Mansion & Cloudbrook Hollow',
    title: 'Three Rings Harmonized, Zero Seconds Lost & Thirty-Two-Inch Counters',
    body:
      'Inside Keepers’ Hall, it takes all three Keepers—Nolan’s inner ground-way ring, Mallory’s middle runic vernier ring, and Gwen’s outer celestial ring—to wake the Three-Ring Bronze Astrolabe. Stepping through Doorway Sixteen back into Studio 205, they marvel as the VCR clock still glows green at 9:15 PM! Rolling both wheelchairs home into Vaeloria, they unlock the surrounding 18,600-square-foot Keepers’ Hall Mansion around their cozy Heart Suite and glide down to Cloudbrook Hollow, where Master Doran trues Gwen’s fork, Tamsin wraps Nolan’s armrests in breathable cloud-wool, and every market counter meets seated riders at thirty-two inches.',
    crossroadsNote:
      'Even on the hardest cross-country Earth route where Pasco nightmares still haunt Nolan’s nights, Keepers’ Hall’s warm geothermal rose-quartz Hearth-Chord cradles him between Gwen and Mallory in nine unbroken hours of deep, dreamless sleep.',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e002/e002_c006_p001_cloudbrook_market_wheelchairs.jpg`,
    imageAlt:
      'In the sunlit step-free stone village of Cloudbrook Hollow beneath Vaeloria’s soaring peaks, twenty-four-year-old Nolan Lennox and his six-foot-one sister Gwen Lennox roll side by side in their manual wheelchairs with their single-tube forearm crutches stowed upright behind their backrests while Mallory Walsh walks happily beside them past thirty-two-inch wheelchair-height artisan market stalls',
    imageCaption:
      'Rolling three abreast through Cloudbrook Hollow’s thirty-two-inch recessed market counters with freshly oiled hubs and cloud-wool armrests.'
  },
  {
    actLabel: 'Act VII • Dec 1, 2002 & Beyond',
    eraBadge: 'Garden Apartment 1A in Ghent & Sixteen Open Portals',
    title: 'Moving Doorway Sixteen & Sleeping in the Middle in Both Worlds',
    body:
      'After twenty-one unhurried days under twin moons make driving back to separate apartments unthinkable—giving Store #421 manager Ray Halstead the funniest seventeen-hour double-take in retail—Mallory and Nolan pool their checks with Gwen to lease step-free ground-floor Garden Apartment 1A at The Maples on Westover in Ghent. With Mallory’s calibrated three-ring brass harmonic fork, all three lift Doorway Sixteen cleanly off Studio 205’s plaster and anchor it onto the bedroom wall beside their new seventy-six-inch oak king bed—living in seamless lockstep between Norfolk and Vaeloria while welcoming travelers across all sixteen portals.',
    crossroadsNote:
      'One shared bedroom in Ghent, one cozy Heart Suite in Vaeloria, and zero groaning elevators left between them and the sidewalk—read all three books free in RaggieSoft Book Reader!',
    imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/waystation/e002/e002_c009_p001_ghent_one_bedroom_keys.jpg`,
    imageAlt:
      'Inside the sunlit step-free ground-floor living room and open kitchen of Garden Apartment 1A in Ghent, Norfolk on December 1, 2002, nineteen-year-old Gwen Lennox and twenty-four-year-old Nolan Lennox sit side by side in their cloud-wool-cushioned manual wheelchairs while Mallory Walsh holds Nolan’s hand and raises three gleaming brass 1A keys beside moving boxes and the oak king bed visible through the wide bedroom doorway',
    imageCaption:
      'December 1, 2002 at The Maples on Westover in Ghent: three brass keys to step-free Garden Apartment 1A, a seventy-six-inch oak king bed, and Doorway Sixteen shimmering six feet away.'
  }
];

/**
 * Shape of each canonical pre-rendered page route checked by `scripts/prerender.ts`.
 */
export interface PageRouteSpec {
  path: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  ogImageAlt: string;
}

/**
 * Canonical pre-rendered routes for `https://waystation.raggiesoft.com`.
 * Every route points to a dedicated `1200x630` (`1.91:1`) OpenGraph & Twitter Card
 * social preview banner hosted on `assets.raggiesoft.com`, strictly obeying
 * `seoTitle <= 60` chars and `seoDescription <= 155` chars.
 */
export const WAYSTATION_ROUTES: PageRouteSpec[] = [
  {
    path: '/',
    navLabel: 'Courtyard Astrolabe',
    seoTitle: 'The Uncharted Waystation | RaggieSoft Universe Map',
    seoDescription:
      'Barefoot Keepers Nolan & Gwen Lennox and Mallory Walsh welcome lost travelers to Vaeloria and guide you across all 16 RaggieSoft worlds.',
    ogImage: `${CDN_BASE}/raggiesoft-books/images/og/waystation/waystation-home-og.jpg`,
    ogImageAlt:
      'The Uncharted Waystation social card showing Nolan Lennox (5\'7"), his taller sister Gwen Lennox (6\'1"), and girlfriend Mallory Walsh (5\'5") on the Star-Court parapet beside the Three-Ring Bronze Astrolabe, glowing archway, and their single-tube Lofstrand forearm crutches under twin moons.'
  },
  {
    path: '/guides',
    navLabel: 'Keepers & Cast',
    seoTitle: 'Nolan, Gwen, Mallory & Cast | The Uncharted Waystation',
    seoDescription:
      'Meet Keepers Nolan & Gwen Lennox and Mallory Walsh, plus Grandpa Walter, Tammy, and the Tidewater and Vaeloria cast of The Uncharted Waystation.',
    ogImage: `${CDN_BASE}/raggiesoft-books/images/og/waystation/waystation-guides-og.jpg`,
    ogImageAlt:
      'Nolan, Gwen, and Mallory social card showing the three barefoot Keepers cuddled closely under Grandpa Walter’s green-and-navy plaid wool blanket on a mossy cedar log under Vaeloria’s twin moons with Nolan in the middle beside their forearm crutches.'
  },
  {
    path: '/story',
    navLabel: 'Two-World Story',
    seoTitle: 'Three-Book Story & Crossroads | The Uncharted Waystation',
    seoDescription:
      'Follow Nolan, Gwen, and Mallory from Chesapeake and Studio 205 across the 9:15 PM amber rift into Vaeloria and back to Ghent.',
    ogImage: `${CDN_BASE}/raggiesoft-books/images/og/waystation/waystation-home-og.jpg`,
    ogImageAlt:
      'Two-World Story social card showing Nolan Lennox, taller sister Gwen Lennox, and girlfriend Mallory Walsh beside the Three-Ring Bronze Astrolabe and glowing portal archway under twin moons.'
  },
  {
    path: '/realms',
    navLabel: `All ${UNIVERSE_REALMS.length} Archways`,
    seoTitle: 'Global RaggieSoft Directory | All 16 Waystation Portals',
    seoDescription:
      'Nolan, Gwen, and Mallory’s global directory for RaggieSoft: search and filter all 16 portals across books, music, lore, apps, and project stories.',
    ogImage: `${CDN_BASE}/raggiesoft-books/images/og/waystation/waystation-realms-og.jpg`,
    ogImageAlt:
      'Global RaggieSoft Directory social card depicting sixteen glowing carved runestone portal archways surrounding the golden-brass Waystation Astrolabe beneath Vaeloria’s twin moons.'
  }
];
