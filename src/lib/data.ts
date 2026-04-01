export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorAvatar: string;
  coverImage: string;
  location: string;
  country: string;
  tags: string[];
  featured?: boolean;
}

export const categories = [
  { name: "All", slug: "all" },
  { name: "Asia", slug: "asia" },
  { name: "Europe", slug: "europe" },
  { name: "Americas", slug: "americas" },
  { name: "Africa", slug: "africa" },
  { name: "Tips & Guides", slug: "tips" },
];

export const posts: BlogPost[] = [
  {
    id: "kyoto-temples-autumn",
    title: "Autumn in Kyoto: A Journey Through Ancient Temples",
    excerpt: "Golden maple leaves frame centuries-old temples as Kyoto transforms into a canvas of amber and crimson. Here's how to experience the magic of koyo season.",
    content: `There's a moment in late November when Kyoto becomes something otherworldly. The ancient capital of Japan, already steeped in centuries of history, transforms into a living painting as autumn colors sweep across its 2,000 temples and shrines.

I arrived at Kiyomizu-dera just as dawn broke over the eastern hills. The wooden terrace, supported by 139 pillars without a single nail, jutted out over a sea of crimson and gold maples. Below, the Otowa waterfall trickled its three streams — each promising a different blessing to those who drink from them.

**Getting Lost in Arashiyama**

The bamboo grove in Arashiyama is one of those places that photographs can never truly capture. Walking through the towering stalks, the light filters down in emerald shafts, and the sound of bamboo creaking in the wind creates a natural symphony. I spent an entire morning here, wandering from the grove to the Tenryu-ji temple gardens, where the reflection pool mirrors the surrounding mountains.

**The Hidden Gems**

While most visitors flock to Fushimi Inari and its famous torii gates, I found my favorite moments in quieter corners. Tofuku-ji temple's Tsutenkyo Bridge offers perhaps the most spectacular autumn viewing in all of Kyoto, with a valley of maples stretching in every direction. The small Enko-ji temple in the north, with its moss garden and circular window framing the autumn colors like a painting, was worth the journey alone.

**Practical Tips**

The best time for autumn colors in Kyoto is typically mid to late November. Arrive at popular temples before 8 AM to avoid crowds. Consider purchasing a bus pass — the city's bus network connects all major temples efficiently. For accommodation, the Higashiyama district puts you within walking distance of many key sites.`,
    category: "asia",
    date: "2025-11-18",
    readTime: "8 min read",
    author: "Elena Vasquez",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20writer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/kyoto%20temple%20autumn%20leaves/1600/900",
    location: "Kyoto",
    country: "Japan",
    tags: ["temples", "autumn", "culture", "photography"],
    featured: true,
  },
  {
    id: "santorini-beyond-blue-domes",
    title: "Santorini Beyond the Blue Domes: The Island's Hidden Soul",
    excerpt: "Everyone knows the iconic blue-and-white postcard views, but Santorini's real magic lies in its volcanic beaches, ancient ruins, and family-run tavernas.",
    content: `The caldera view from Oia at sunset is, admittedly, one of the most beautiful sights on Earth. But after three visits to Santorini, I've learned that the island's true character lives far from the Instagram crowds.

**The Black Beach of Perissa**

On the island's southeastern coast, Perissa beach stretches for miles with volcanic black sand that gets impossibly hot under the midday sun. Here, family-run tavernas serve grilled octopus and cold Assyrtiko wine while waves lap at the dark shore. It's a world away from the cruise ship crowds of Fira.

**Ancient Akrotiri**

Buried under volcanic ash around 1627 BC, the Minoan settlement of Akrotiri is often called the "Pompeii of the Aegean." Walking through the excavated streets, you can see three-story buildings, sophisticated drainage systems, and stunning frescoes that reveal a civilization far more advanced than its era.

**Wine Country**

Santorini's volcanic soil produces some of Greece's most distinctive wines. The Assyrtiko grape, trained in basket-shaped "kouloura" to protect against fierce winds, creates crisp, mineral-driven whites that pair perfectly with the island's seafood. Visit Santo Wines or Venetsanos Winery for tastings with caldera views.`,
    category: "europe",
    date: "2025-09-05",
    readTime: "6 min read",
    author: "Elena Vasquez",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20writer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/santorini%20blue%20dome%20sunset/1600/900",
    location: "Santorini",
    country: "Greece",
    tags: ["islands", "beaches", "wine", "history"],
    featured: true,
  },
  {
    id: "patagonia-end-of-world",
    title: "Patagonia: Trekking to the End of the World",
    excerpt: "Glaciers calving into turquoise lakes, condors soaring over granite spires — Patagonia is nature at its most dramatic and humbling.",
    content: `The wind hit me like a wall as I crested the ridge above Lago Grey. Below, the glacier stretched in impossible shades of blue, its face cracking and groaning as house-sized chunks calved into the milky turquoise water. This is Patagonia — raw, untamed, and utterly magnificent.

**Torres del Paine W Trek**

The W Trek is a 4-5 day journey through some of the most spectacular scenery on Earth. Each day brings a new landscape: the French Valley's hanging glaciers, the Grey Glacier's ice field, and finally, the iconic Torres — three granite towers that glow orange at sunrise.

**El Chaltén and Mount Fitz Roy**

Across the border in Argentina, the small town of El Chaltén serves as base camp for treks to Mount Fitz Roy. The Laguna de los Tres hike is a challenging but rewarding full-day trek that culminates in a jaw-dropping view of Fitz Roy's jagged peaks reflected in a glacial lake.

**Wildlife Encounters**

Patagonia's wildlife is as impressive as its landscapes. I watched a family of guanacos graze on the steppe, spotted a pair of Andean condors riding thermals above the mountains, and even caught a glimpse of a puma stalking through the scrubland at dusk.`,
    category: "americas",
    date: "2025-07-22",
    readTime: "7 min read",
    author: "Marco Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20adventure%20photographer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/patagonia%20mountains%20lake%20glacier/1600/900",
    location: "Torres del Paine",
    country: "Chile & Argentina",
    tags: ["trekking", "mountains", "glaciers", "wildlife"],
    featured: true,
  },
  {
    id: "marrakech-medina-magic",
    title: "Lost in the Medina: A Sensory Journey Through Marrakech",
    excerpt: "Spice-scented alleyways, intricate zellige tilework, and the hypnotic call to prayer — Marrakech overwhelms every sense in the most beautiful way.",
    content: `The moment you step through the gates of Marrakech's medina, the modern world dissolves. Narrow alleyways twist and turn past copper workshops, spice stalls piled high with saffron and cumin, and hidden riads where fountains tinkle in tiled courtyards.

**Jemaa el-Fnaa**

The main square is a theater of humanity. By day, orange juice vendors and henna artists compete for attention. By night, it transforms into an open-air food market where smoke from dozens of grills creates a fragrant haze. Find a rooftop café, order mint tea, and watch the spectacle unfold below.

**The Souks**

Each souk specializes in a different craft. The leather souk fills the air with the scent of tanned hides, while the carpet souk is a labyrinth of color and pattern. Bargaining is expected — start at a third of the asking price and enjoy the theatrical negotiation.

**Jardin Majorelle**

This electric-blue garden, once owned by Yves Saint Laurent, is an oasis of calm amid the medina's chaos. Cacti, bougainvillea, and bamboo groves surround pools of water lilies, all set against buildings painted in the most vivid cobalt blue imaginable.`,
    category: "africa",
    date: "2025-10-12",
    readTime: "6 min read",
    author: "Amara Okafor",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20blogger%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/marrakech%20medina%20colorful%20market/1600/900",
    location: "Marrakech",
    country: "Morocco",
    tags: ["culture", "food", "markets", "architecture"],
  },
  {
    id: "iceland-ring-road",
    title: "Driving Iceland's Ring Road in Winter: Fire, Ice, and Northern Lights",
    excerpt: "Black sand beaches, erupting geysers, and the aurora borealis dancing overhead — Iceland in winter is a photographer's fever dream.",
    content: `Driving Iceland's Route 1 in winter is not for the faint of heart. Roads can close without warning, daylight lasts barely five hours, and the weather changes every fifteen minutes. But the rewards are extraordinary.

**The Golden Circle**

Starting from Reykjavik, the Golden Circle hits three iconic sites in a single day. Þingvellir National Park, where the North American and Eurasian tectonic plates visibly drift apart. Geysir, where Strokkur erupts every 5-10 minutes, sending boiling water 30 meters into the frigid air. And Gullfoss, a thundering two-tiered waterfall that freezes into spectacular ice formations.

**The South Coast**

The drive along the south coast reveals one wonder after another. Reynisfjara's black sand beach, with its basalt columns and crashing waves, feels like another planet. The Diamond Beach near Jökulsárlón glacier lagoon, where icebergs wash ashore and glitter like jewels on the black sand, is simply surreal.

**Chasing the Aurora**

On a clear night near Vík, I watched the northern lights explode across the sky in ribbons of green and purple. No photograph can capture the experience of standing alone on a frozen landscape while the sky dances above you.`,
    category: "europe",
    date: "2025-12-03",
    readTime: "7 min read",
    author: "Marco Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20adventure%20photographer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/iceland%20northern%20lights%20landscape/1600/900",
    location: "Ring Road",
    country: "Iceland",
    tags: ["road trip", "northern lights", "winter", "photography"],
  },
  {
    id: "packing-light-guide",
    title: "The Art of Packing Light: How I Travel the World with One Bag",
    excerpt: "After years of overpacking, I've refined my system to a single 35L backpack for any trip, any climate, any duration. Here's exactly how.",
    content: `I used to be the traveler with the oversized suitcase, the "just in case" mentality filling every pocket. Then I missed a connection in Istanbul because I couldn't run through the airport fast enough. That was the turning point.

**The One-Bag Philosophy**

The key insight is that you don't need a different outfit for every day — you need versatile pieces that mix and match. I travel with 5 tops, 2 bottoms, and layers that work for temperatures from 5°C to 35°C.

**My Packing List**

- 3 merino wool t-shirts (they don't smell, dry fast, regulate temperature)
- 2 button-down shirts (one linen, one flannel)
- 1 pair of travel pants with hidden zip pockets
- 1 pair of shorts that double as swim trunks
- A packable down jacket
- A lightweight rain shell
- 5 pairs of merino wool socks and underwear

**The Bag**

After testing dozens of bags, I settled on a 35L travel backpack with a clamshell opening. It fits carry-on requirements for every airline I've flown, has a laptop compartment, and distributes weight comfortably for all-day walking.

**Laundry Strategy**

Merino wool is the secret weapon. I hand-wash items in the sink every 2-3 days using a small tube of travel soap. Everything dries overnight. In a pinch, most hostels and hotels offer laundry service for a few dollars.`,
    category: "tips",
    date: "2025-08-15",
    readTime: "5 min read",
    author: "Elena Vasquez",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20writer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/travel%20backpack%20minimal%20packing/1600/900",
    location: "Worldwide",
    country: "Global",
    tags: ["packing", "tips", "gear", "minimalism"],
  },
  {
    id: "vietnam-motorbike-north",
    title: "Ha Giang Loop: Vietnam's Most Epic Motorbike Adventure",
    excerpt: "Winding mountain passes, terraced rice paddies, and homestays with Hmong families — the Ha Giang Loop is Vietnam's best-kept secret.",
    content: `The road from Ha Giang city climbs relentlessly into the clouds. Around every bend, a new vista unfolds: limestone karsts draped in mist, terraced rice paddies cascading down mountainsides, and tiny villages clinging to impossible slopes.

**The Route**

The Ha Giang Loop is a 350km circuit through Vietnam's northernmost province. Most riders complete it in 3-4 days, though I'd recommend 5 to allow for detours and rest. The road is paved but narrow, with sheer drops and blind corners that demand full attention.

**Ma Pi Leng Pass**

The highlight of the loop is the Ma Pi Leng Pass, one of the most spectacular mountain roads in Southeast Asia. The road clings to the cliff face hundreds of meters above the Nho Quế River, which winds through a deep canyon below. Stop at the Panorama café (controversial for its construction, but the view is undeniable) for coffee and vertigo.

**Homestay Culture**

The best part of the Ha Giang Loop isn't the scenery — it's the people. Hmong, Tay, and Dao families open their homes to travelers, serving home-cooked meals and rice wine around the fire. These connections, bridged by smiles and gestures when language fails, are what travel is really about.`,
    category: "asia",
    date: "2025-06-28",
    readTime: "7 min read",
    author: "Marco Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20adventure%20photographer%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/vietnam%20rice%20terraces%20mountains/1600/900",
    location: "Ha Giang",
    country: "Vietnam",
    tags: ["motorbike", "mountains", "culture", "adventure"],
  },
  {
    id: "budget-travel-europe",
    title: "30 Days in Europe on $50/Day: A Complete Budget Guide",
    excerpt: "From free walking tours to overnight trains, here's how I explored 8 countries in a month without breaking the bank.",
    content: `When people hear I spent a month traveling through Europe for under $1,500, they assume I was roughing it. The truth? I ate incredible food, visited world-class museums, and slept comfortably every night. The secret is strategy, not sacrifice.

**Transportation**

The biggest expense in European travel is getting between cities. I used a combination of budget airlines (booked 6-8 weeks ahead), FlixBus, and overnight trains. The overnight train from Vienna to Venice saved me a night's accommodation while I slept through the Alps.

**Accommodation**

Hostels have evolved far beyond the dingy dorms of the past. Many now offer private rooms, co-working spaces, and social events. I averaged €15-20/night by mixing hostels with the occasional Airbnb shared room. In Portugal and the Balkans, prices dropped to €10-12/night.

**Food**

Eating well on a budget means eating like a local. Market lunches in Barcelona, €3 pastel de nata and espresso in Lisbon, €2 burek in Sarajevo. I cooked breakfast in hostel kitchens and splurged on one nice dinner per city.

**Free Activities**

Most European cities offer free walking tours (tip-based), free museum days, and stunning architecture you can admire from the outside. Parks, beaches, and hiking trails cost nothing. Some of my best memories — watching sunset from a hilltop in Dubrovnik, wandering through Berlin's street art — were completely free.`,
    category: "tips",
    date: "2025-05-10",
    readTime: "6 min read",
    author: "Amara Okafor",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20blogger%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/europe%20train%20scenic%20countryside/1600/900",
    location: "Multiple Cities",
    country: "Europe",
    tags: ["budget", "tips", "europe", "backpacking"],
  },
  {
    id: "tanzania-serengeti-migration",
    title: "Witnessing the Great Migration: Two Weeks on Safari in Tanzania",
    excerpt: "Two million wildebeest thundering across the Serengeti, lions hunting at dawn, and sleeping under the African stars — this is the trip of a lifetime.",
    content: `Nothing prepares you for the scale of the Great Migration. Standing on a kopje in the central Serengeti, I watched as an endless column of wildebeest stretched from horizon to horizon, their hooves raising a dust cloud visible from miles away.

**The Serengeti**

The Serengeti ecosystem covers 30,000 square kilometers of grassland, woodland, and riverine forest. The migration follows a clockwise route through the year, driven by rainfall and grass growth. In July and August, the herds gather at the Mara River for the dramatic crossings that define the migration.

**Ngorongoro Crater**

The world's largest intact volcanic caldera is essentially a natural zoo. Descending into the crater, we spotted lions, elephants, hippos, flamingos, and a rare black rhino — all within a few hours. The crater floor, just 260 square kilometers, supports an astonishing density of wildlife.

**The Night Sky**

Perhaps the most unexpected gift of safari is the night sky. Far from any light pollution, the Milky Way blazes across the heavens with an intensity that brought tears to my eyes. Falling asleep in a canvas tent to the sounds of hyenas whooping and lions rumbling in the distance is an experience that rewires something fundamental in your brain.`,
    category: "africa",
    date: "2025-08-30",
    readTime: "8 min read",
    author: "Amara Okafor",
    authorAvatar: "https://img.vibestack.site/s/woman%20travel%20blogger%20headshot/200/200",
    coverImage: "https://img.vibestack.site/s/serengeti%20safari%20wildebeest%20sunset/1600/900",
    location: "Serengeti",
    country: "Tanzania",
    tags: ["safari", "wildlife", "nature", "photography"],
  },
];

export function getPostById(id: string): BlogPost | undefined {
  return posts.find((p) => p.id === id);
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === "all") return posts;
  return posts.filter((p) => p.category === category);
}

export function getFeaturedPosts(): BlogPost[] {
  return posts.filter((p) => p.featured);
}

export function getRelatedPosts(currentId: string, category: string): BlogPost[] {
  return posts.filter((p) => p.id !== currentId && p.category === category).slice(0, 3);
}
