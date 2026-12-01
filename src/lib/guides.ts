export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GarmentGuide = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  relatedServiceSlugs: string[];
  sections: GuideSection[];
};

export const guides: GarmentGuide[] = [
  {
    slug: "wet-cleaning-vs-dry-cleaning",
    title: "Wet Cleaning vs. Traditional Dry Cleaning: What Is the Difference?",
    seoTitle: "Wet Cleaning vs. Traditional Dry Cleaning | South Surrey, BC",
    seoDescription:
      "Compare professional wet cleaning and solvent dry cleaning for wool, silk, formal wear and bedding. Practical garment-care guidance from C&K Courtesy Cleaners in South Surrey.",
    eyebrow: "GARMENT CARE GUIDE · PROCESS",
    excerpt:
      "Understand how professional water-based wet cleaning differs from chemical solvent dry cleaning and home laundering.",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-01",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Close-up of clean folded garments undergoing fabric inspection for wet cleaning",
    relatedServiceSlugs: ["shirt-cleaning", "bridal-formal-wear", "household-textiles"],
    sections: [
      {
        heading: "How traditional dry cleaning works",
        paragraphs: [
          "Conventional dry cleaning replaces water with liquid chemical solvents—historically perchloroethylene (perc) or hydrocarbon blends—to dissolve oils and greases without saturating structured fibres. Because solvent evaporates quickly, it helps protect tailored interlinings from swelling.",
          "At the same time, chemical solvents can struggle with water-soluble and sugar-based residues such as perspiration, wine, coffee or mud, and may leave a lingering solvent scent inside dense textiles.",
        ],
      },
      {
        heading: "How professional wet cleaning works",
        paragraphs: [
          "Professional wet cleaning is not the same as running a delicate cycle in a home washer. It relies on computer-controlled commercial equipment, cold or carefully regulated water temperatures, biodegradable conditioners and gentle mechanical action.",
          "Because water is an effective carrier for sweat, salt, food spills and everyday dust, professional wet cleaning leaves fabrics feeling fresh and soft without solvent odours—provided the garment's dyes, trims and structure are suitable.",
        ],
        bullets: [
          "Measured water levels and low-agitation drum control help protect wool and knitwear.",
          "Biodegradable conditioners keep natural protein fibres such as silk and wool supple.",
          "Moisture-controlled drying and tension pressing restore tailored drape and collar crispness.",
        ],
      },
      {
        heading: "Why individual inspection still comes first",
        paragraphs: [
          "Every garment deserves a closer look before cleaning begins. Care labels, hidden interfacing, dye fastness and delicate beadwork all determine the safest way forward.",
          "If you are unsure whether an item labelled 'dry clean only' can be wet cleaned safely, bring it into our Windsor Square store on 152 Street in South Surrey so our team can examine it with you.",
        ],
      },
    ],
  },
  {
    slug: "caring-for-delicate-clothing",
    title: "How to Care for Delicate Clothing, Silk, and Fine Wool in South Surrey",
    seoTitle: "Caring for Delicate Clothing, Silk & Wool in South Surrey",
    seoDescription:
      "Practical tips for storing, wearing and cleaning silk blouses, cashmere sweaters and tailored wool in South Surrey and White Rock.",
    eyebrow: "GARMENT CARE GUIDE · FABRICS",
    excerpt:
      "Simple habits between cleanings help protect natural fibres like silk, cashmere, linen and tailored wool from avoidable wear.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-01",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Neatly pressed delicate shirts and lightweight tops on wooden hangers",
    relatedServiceSlugs: ["shirt-cleaning", "stain-treatment"],
    sections: [
      {
        heading: "Start with breathable storage and proper hangers",
        paragraphs: [
          "Heavy wool trousers, structured blouses and silk dresses keep their shape best when hung on contoured wooden or padded hangers with room to breathe. Knitwear such as cashmere and merino wool should be folded flat rather than hung so the shoulders do not stretch.",
          "In South Surrey and White Rock's coastal climate, damp air in crowded closets can trap odours and encourage mildew. Leave space between garments and keep clean seasonal clothing in breathable cotton bags instead of sealed plastic.",
        ],
      },
      {
        heading: "Let perspiration and perfume settle before dressing",
        paragraphs: [
          "Alcohol in fragrance, hairspray and body lotion can subtly discolour silk dyes over repeated wear. Allowing lotions and scents to dry for a few minutes before putting on a delicate blouse reduces collar and underarm buildup.",
        ],
        bullets: [
          "Blot fresh spills lightly with a dry white cloth—never rub silk or linen.",
          "Avoid hot water or household stain pens on delicate protein fibres.",
          "Point out invisible spills like white wine or sparkling water at drop-off before they oxidize.",
        ],
      },
      {
        heading: "Ask before attempting home spot fixes",
        paragraphs: [
          "Many permanent fabric marks happen when well-intentioned spot cleaners ring-stain silk or shrink wool locally. Bringing delicate items to a professional cleaner early gives the garment its best chance.",
        ],
      },
    ],
  },
  {
    slug: "preparing-formal-and-bridal-wear",
    title: "How to Prepare Wedding Dresses and Formal Wear for Professional Cleaning",
    seoTitle: "Preparing Wedding Dresses & Formal Wear for Cleaning | Surrey BC",
    seoDescription:
      "What to check before bringing a wedding dress, evening gown or formal suit for cleaning in South Surrey and Surrey, BC.",
    eyebrow: "GARMENT CARE GUIDE · OCCASIONS",
    excerpt:
      "A pre-drop-off checklist for bridal gowns, bridesmaid dresses, suits and delicate evening wear after an event.",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-01",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1667580385419-fd00f32b3265?q=80&w=1200&auto=format&fit=crop",
    imageAlt:
      "Tailored formal garments arranged carefully before occasion-wear cleaning",
    relatedServiceSlugs: ["bridal-formal-wear", "stain-treatment"],
    sections: [
      {
        heading: "Check hemlines, seams, and trims right after your event",
        paragraphs: [
          "Outdoor photos in parks, gardens and along Crescent Beach or White Rock's promenade often leave subtle grass, damp soil or salt residue on lower hems. Even when a gown looks clean at a glance, invisible sugar from champagne, cake icing or perspiration can yellow over months in a closet.",
        ],
        bullets: [
          "Note any loose beads, sequins, bustle loops or delicate lace edges.",
          "Keep original garment bags and care labels with the outfit.",
          "Share what spilled—especially clear beverages or oily foods—so pre-spotting matches the mark.",
        ],
      },
      {
        heading: "Why in-person inspection matters for bridal and formal attire",
        paragraphs: [
          "Formal wear frequently blends satin, tulle, organza, metallic threads or glued embellishments that react differently to moisture and finishing heat. Confirm availability by calling C&K Courtesy Cleaners at 604-538-8231 or visiting us in South Surrey for an unhurried assessment.",
        ],
      },
    ],
  },
  {
    slug: "caring-for-coats-and-jackets",
    title: "How to Care for Coats, Outerwear, and Seasonal Jackets Between Rainy Seasons",
    seoTitle: "Coat & Jacket Care Tips for South Surrey Weather",
    seoDescription:
      "How to look after wool overcoats, trench coats and seasonal jackets in South Surrey and White Rock before storing them away.",
    eyebrow: "GARMENT CARE GUIDE · OUTERWEAR",
    excerpt:
      "Keep wool coats, trench coats and tailored jackets looking sharp through coastal rain and off-season storage.",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-01",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Wool coats and seasonal outerwear hung neatly for inspection",
    relatedServiceSlugs: ["coats-jackets", "stain-treatment"],
    sections: [
      {
        heading: "Clean coats before putting them away for spring and summer",
        paragraphs: [
          "Putting a coat into storage with collar oils, road splash or dampness still in the lining is one of the fastest ways to invite dullness, fabric fatigue or insect attraction over warmer months.",
          "Cleaning outerwear at the end of winter removes hidden salts and moisture before garments rest in your wardrobe.",
        ],
      },
      {
        heading: "Quick checklist before dropping off your coat",
        paragraphs: [
          "Taking two minutes before visiting our 152 Street location helps ensure belts, linings and buttons stay protected:",
        ],
        bullets: [
          "Empty all outer and inner pockets (especially lip balms, receipts and pens).",
          "Bring detachable belts, faux-fur collars or button-in liners together with the coat.",
          "Mention shoulder bag scuffing, coffee splashes or hem salt marks at intake.",
        ],
      },
    ],
  },
  {
    slug: "cleaning-and-storing-quilts-comforters",
    title: "How to Clean and Store Quilts, Comforters, and Blankets Properly",
    seoTitle: "How to Clean & Store Quilts & Comforters | South Surrey, BC",
    seoDescription:
      "Practical advice for refreshing bulky comforters, duvets, quilts and blankets and storing bedding cleanly between seasons in South Surrey.",
    eyebrow: "GARMENT CARE GUIDE · HOUSEHOLD",
    excerpt:
      "Why oversized comforters need thorough rinsing and drying—and how to store clean seasonal bedding without trapped moisture.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-01",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Freshly cleaned white comforters and folded blankets stacked neatly",
    relatedServiceSlugs: ["household-textiles", "stain-treatment"],
    sections: [
      {
        heading: "Why home washers struggle with king and queen comforters",
        paragraphs: [
          "When a heavy comforter or duvet is packed tightly into a domestic washing machine, water and detergent cannot circulate evenly through the batting or down clusters. Incomplete rinsing leaves detergent residue behind, while damp pockets inside thick fill can cause clumping or musty odours.",
          "Professional water-based cleaning uses spacious equipment that allows comforters, quilts and blankets to rinse freely and dry completely through the core.",
        ],
      },
      {
        heading: "Preparing and storing seasonal bedding",
        paragraphs: [
          "Before bringing in household bedding, check seams for small openings so fill stays secure during cleaning. Once your comforter or wool blanket comes home clean:",
        ],
        bullets: [
          "Avoid vacuum-sealed plastic bags long-term for down or wool, as compression can flatten loft.",
          "Store in a breathable cotton pillowcase or zippered linen storage bag.",
          "Keep bedding in a cool, dry closet away from direct damp exterior walls.",
        ],
      },
    ],
  },
];
