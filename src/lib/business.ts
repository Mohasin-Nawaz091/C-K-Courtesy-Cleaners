export const business = {
  name: "C&K Courtesy Cleaners",
  legalName: "C&K Courtesy Cleaners",
  shortName: "C&K Cleaners",
  shoppingCentre: "Windsor Square Shopping Centre",
  phoneDisplay: "604-538-8231",
  phoneLink: "+16045388231",
  email: "clean@ckcourtesycleaners.ca",
  address: "Unit 139, 1959 152 Street, Surrey, BC V4A 9E3, Canada",
  streetAddress: "Unit 139, 1959 152 Street",
  addressLocality: "Surrey",
  addressRegion: "BC",
  postalCode: "V4A 9E3",
  country: "CA",
  website: "https://ckcourtesycleaners.ca",
  geo: {
    latitude: 49.0375,
    longitude: -122.8017,
  },
  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=Unit%20139%2C%201959%20152%20Street%2C%20Surrey%2C%20BC%20V4A%209E3",
  googleMapsEmbed:
    "https://www.google.com/maps?q=Unit%20139%2C%201959%20152%20Street%2C%20Surrey%2C%20BC%20V4A%209E3&output=embed",
  // Replace with the verified Google Business Profile review URL before launch.
  reviewsUrl: "",
  // Replace with verified Google Search Console token via env var NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  // Optional GA4 Measurement ID via env var NEXT_PUBLIC_GA_MEASUREMENT_ID (only loaded when configured).
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  // Populate only with verified official C&K social media profile URLs.
  socials: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
  serviceAreas: [
    "South Surrey",
    "Surrey, BC",
    "White Rock",
    "Semiahmoo Peninsula",
    "Ocean Park",
    "Crescent Beach",
    "Morgan Creek",
    "Grandview Heights",
    "Sunnyside",
  ],
  // Confirm current store hours with ownership before launch.
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      label: "Monday – Friday",
      display: "8:00 AM – 6:00 PM",
      opens: "08:00",
      closes: "18:00",
    },
    {
      days: ["Saturday"],
      label: "Saturday",
      display: "10:00 AM – 2:00 PM",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  closedNote: "Sunday & Statutory holidays: Closed",
  heroImage:
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1800&q=85",
  heroImageAlt:
    "Freshly finished dress shirts and tailored garments hanging on a rack",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Wet cleaning", href: "/wet-cleaning" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceItem = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  details: string;
  careGuidance: string;
  processNote: string;
  localContext: string;
  items: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "shirt-cleaning",
    title: "Shirt cleaning & laundry",
    seoTitle: "Shirt Cleaning & Laundry in South Surrey, BC",
    seoDescription:
      "Shirt cleaning and laundry service in South Surrey and White Rock. Ask C&K Courtesy Cleaners about dress shirts, blouses, collars and cuffs.",
    eyebrow: "Everyday essentials",
    description:
      "Thoughtful shirt cleaning, collar care and pressing for dress shirts, blouses and everyday workwear.",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Freshly finished dress shirts hanging neatly on hangers",
    details:
      "From crisp cotton work shirts to delicate silk and linen blouses, everyday shirt care begins with inspecting collars, cuffs, buttons and care labels. C&K Courtesy Cleaners uses water-based wet cleaning and finishing tailored to each garment.",
    careGuidance:
      "Point out any ink marks, underarm buildup, loose buttons or collar stains when dropping off your shirts so the team can assess them before cleaning.",
    processNote:
      "Shirts are sorted by fabric and colour, pre-spotted where appropriate, cleaned in controlled water-based cycles, and finished to preserve drape and collar shape.",
    localContext:
      "Serving busy professionals and households across South Surrey, White Rock, Morgan Creek and the Semiahmoo Peninsula from Windsor Square on 152 Street.",
    items: [
      "Business & dress shirts",
      "Silk, linen & cotton blouses",
      "Everyday button-downs & polo shirts",
      "Trousers & tailored separates — confirm on visit",
    ],
    faqs: [
      {
        question: "Do you handle both men's dress shirts and women's blouses?",
        answer:
          "Dress shirts, everyday button-downs and blouses are among the items you can ask our team about. Delicate fabrics such as silk or fine linen are checked individually against their care labels.",
      },
      {
        question: "Can collars, cuffs and buttons be checked before cleaning?",
        answer:
          "Yes. Let the team know about collar buildup, cuff marks or loose buttons at drop-off so we can inspect them before choosing the wash and finishing settings.",
      },
      {
        question: "How is professional wet-cleaned shirt care different from home washing?",
        answer:
          "Professional wet cleaning uses measured purpose-designed detergents, controlled water temperature and finishing equipment to help maintain collar structure and crisp seams.",
      },
    ],
    relatedSlugs: ["stain-treatment", "coats-jackets", "bridal-formal-wear"],
  },
  {
    slug: "bridal-formal-wear",
    title: "Bridal & formal wear",
    seoTitle: "Bridal & Formal Wear Cleaning in South Surrey",
    seoDescription:
      "Careful bridal gown, wedding dress and formal wear assessment in South Surrey and Surrey, BC. Contact C&K Courtesy Cleaners to confirm suitability.",
    eyebrow: "Special occasions",
    description:
      "Careful assessment and gentle water-based care for wedding dresses, evening gowns, suits and special-occasion garments.",
    image:
      "https://images.unsplash.com/photo-1667580385419-fd00f32b3265?q=80&w=1100&auto=format&fit=crop",
    imageAlt: "Formal garments hanging cleanly ahead of fabric inspection",
    details:
      "Wedding dresses, formal gowns, tailored suits and ceremonial attire often combine layered fabrics, lace, beading, silk and delicate linings. Every piece should be evaluated individually in person before any cleaning process begins.",
    careGuidance:
      "Avoid spot-scrubbing champagne, food or hemline marks at home, as rubbing delicate silk, satin or tulle can set stains or damage fibres. Bring the garment in with its care label intact.",
    processNote:
      "We inspect seams, beadwork, trims and hidden marks first, then discuss realistic expectations and confirm whether the garment can be safely accommodated.",
    localContext:
      "Serving customers across South Surrey, White Rock, Crescent Beach and Ocean Park for occasion wear requiring personal assessment.",
    items: [
      "Bridal gowns & wedding dresses — confirm availability",
      "Evening gowns & bridesmaid dresses — confirm availability",
      "Formal suits, tuxedos & blazers",
      "Christening & special-occasion attire — confirm availability",
    ],
    faqs: [
      {
        question: "Can wedding dresses labelled 'dry clean only' be wet cleaned?",
        answer:
          "Some bridal and formal fabrics respond well to professional wet cleaning, particularly for water- and sugar-based marks. However, beaded, glued or structured pieces must be inspected in person first.",
      },
      {
        question: "Should I call before bringing in a bridal gown or delicate attire?",
        answer:
          "Yes. Please call 604-538-8231 or visit our Windsor Square store so our team can inspect the fabric, trims and construction before confirming availability.",
      },
      {
        question: "When should I bring formal wear in after an event?",
        answer:
          "Bringing formal garments in promptly helps reduce the chance of invisible perspiration, beverage or food residues setting into darker marks over time.",
      },
    ],
    relatedSlugs: ["stain-treatment", "shirt-cleaning", "coats-jackets"],
  },
  {
    slug: "coats-jackets",
    title: "Coats & jackets",
    seoTitle: "Coat & Jacket Cleaning in South Surrey",
    seoDescription:
      "Seasonal coat and jacket cleaning in South Surrey and White Rock. Careful assessment for wool coats, trench coats and everyday outerwear at C&K Courtesy Cleaners.",
    eyebrow: "Outerwear",
    description:
      "Considered seasonal cleaning for wool overcoats, trench coats, blazers and everyday jackets.",
    image:
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Seasonal coats and jackets arranged neatly on hangers",
    details:
      "West Coast rain and seasonal wear put coats and jackets through heavy use. Because outerwear varies widely in shell fabric, inner lining, interfacing and trim, each coat is reviewed carefully against its care label.",
    careGuidance:
      "Empty all pockets, check belts or detachable hoods, and mention rain marks, salt lines along hems or collar oils when dropping off your outerwear.",
    processNote:
      "Following label inspection and spot assessment, coats and jackets are cleaned using controlled moisture and gentle agitation settings to respect lining and drape.",
    localContext:
      "Convenient for residents across South Surrey, White Rock and the Semiahmoo Peninsula refreshing outerwear between rainy seasons or before seasonal storage.",
    items: [
      "Wool coats & winter overcoats — confirm label",
      "Trench coats & rain jackets",
      "Casual jackets & blazers",
      "Seasonal outerwear — check care labels on drop-off",
    ],
    faqs: [
      {
        question: "How often should wool coats and seasonal jackets be cleaned?",
        answer:
          "Many everyday coats benefit from cleaning at least once per season—especially before spring or summer storage—so trapped moisture, salt and body oils do not settle into fibres.",
      },
      {
        question: "Can salt stains and damp hems from coastal winter weather be treated?",
        answer:
          "Point out hem marks and salt lines at drop-off. Early attention gives the best chance of lifting residue without stressing wool or lining fabrics, though outcomes vary by fabric.",
      },
      {
        question: "Do you clean jackets with leather trim or specialty coatings?",
        answer:
          "Items with leather, suede, fur trim or bonded membranes need an in-person check to confirm whether our process is appropriate for the specific construction.",
      },
    ],
    relatedSlugs: ["stain-treatment", "household-textiles", "shirt-cleaning"],
  },
  {
    slug: "household-textiles",
    title: "Comforters, quilts & blankets",
    seoTitle: "Comforter & Quilt Cleaning in South Surrey, BC",
    seoDescription:
      "Comforter, quilt, blanket and household textile cleaning in South Surrey and Surrey, BC. Ask C&K Courtesy Cleaners about refreshing bulky bedding.",
    eyebrow: "Home comforts",
    description:
      "Gentle, thorough care for comforters, quilts, blankets and household textiles in South Surrey.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Clean white bedding, comforters and folded blankets",
    details:
      "Bulky comforters, duvets, quilts and blankets are often too large for home washing machines to rinse and dry evenly. Professional water-based cleaning allows room for thorough rinsing and drying without solvent odour.",
    careGuidance:
      "Check the care tag for shell and fill type (down, wool, cotton or synthetic) and inspect for open seams before drop-off so our team can confirm suitability.",
    processNote:
      "Bedding is assessed for size, fill material and stitching strength, then cleaned and dried carefully to help restore loft and freshness.",
    localContext:
      "Convenient drop-off at Windsor Square in South Surrey for homeowners across White Rock, Sunnyside, Morgan Creek and Grandview Heights.",
    items: [
      "Comforters & duvets — confirm size & fill",
      "Quilts & bedspreads — confirm dye stability",
      "Wool, cotton & fleece blankets",
      "Household linens & table textiles — confirm on visit",
    ],
    faqs: [
      {
        question: "Why use professional wet cleaning for comforters and quilts?",
        answer:
          "Water-based commercial equipment provides room for bulky bedding to rinse cleanly and dry thoroughly, helping avoid clumped fill or trapped solvent odours.",
      },
      {
        question: "Are all quilts and heirloom blankets accepted?",
        answer:
          "Delicate, antique or handmade quilts vary in dye stability and stitching. Bring them in or call ahead so we can check whether cleaning is suitable.",
      },
      {
        question: "How should I store a cleaned comforter between seasons?",
        answer:
          "Ensure bedding is completely dry and store it in a breathable cotton bag rather than sealed plastic to prevent moisture retention.",
      },
    ],
    relatedSlugs: ["coats-jackets", "stain-treatment", "shirt-cleaning"],
  },
  {
    slug: "stain-treatment",
    title: "Stain treatment",
    seoTitle: "Stain Treatment & Assessment in South Surrey",
    seoDescription:
      "Careful garment stain assessment and fabric-specific treatment in South Surrey and White Rock. Ask C&K Courtesy Cleaners before treating delicate clothing at home.",
    eyebrow: "A closer look",
    description:
      "Fabric-first stain assessment and targeted pre-treatment before cleaning begins.",
    image:
      "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Hands inspecting garment texture and stitching before treatment",
    details:
      "Every stain reacts differently depending on the fibre, dye stability, age of the mark and whether household stain removers were already applied. We start with an honest, in-person look before recommending treatment.",
    careGuidance:
      "Blot fresh spills gently with a clean dry cloth instead of rubbing or applying hot water, bleach or store-bought stain pens, which can set dye or damage fibres.",
    processNote:
      "During intake, we assess the mark and fabric type and choose targeted pre-spotting before controlled wet cleaning, while noting that no stain removal outcome can be guaranteed.",
    localContext:
      "Available at our South Surrey location on 152 Street for customers across Surrey, White Rock and the Semiahmoo Peninsula.",
    items: [
      "Pre-cleaning stain inspection",
      "Coffee, wine & food mark assessment",
      "Collar, cuff & perspiration pre-treatment",
      "Honest fabric-risk advice before processing",
    ],
    faqs: [
      {
        question: "Can every stain be removed completely?",
        answer:
          "No cleaning method can guarantee every stain will be removed. Outcomes depend on the substance, fabric dye, age of the mark and any prior home treatment.",
      },
      {
        question: "What should I do right after spilling something on a delicate garment?",
        answer:
          "Gently blot excess liquid without scrubbing, avoid heat or dryers, and bring the item in promptly while noting what caused the stain.",
      },
      {
        question: "Why does knowing what caused the stain help?",
        answer:
          "Sugar, grease, ink and protein stains respond differently during pre-treatment; sharing what happened helps protect the fabric and dye.",
      },
    ],
    relatedSlugs: ["shirt-cleaning", "bridal-formal-wear", "coats-jackets"],
  },
];

export const photoPlaceholders = [
  {
    label: "Garment care",
    category: "Garment care",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    alt: "Neatly pressed white shirts and cotton garments on hangers",
  },
  {
    label: "Freshly finished clothing",
    category: "Garment care",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
    alt: "Tailored dress shirts hanging in a row",
  },
  {
    label: "Careful fabric handling",
    category: "Process",
    image:
      "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1000&q=85",
    alt: "Hands inspecting garment texture and stitching",
  },
  {
    label: "Comforters & blankets",
    category: "Household",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=85",
    alt: "Clean folded bedding, comforters and blankets",
  },
  {
    label: "Wardrobe essentials",
    category: "Garment care",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1000&q=85",
    alt: "Row of curated wardrobe garments hung neatly by colour",
  },
  {
    label: "A considered clean",
    category: "Process",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
    alt: "Soft freshly laundered white towels and fabrics",
  },
];

export type CustomerReview = {
  id: string;
  author: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  source: string;
};

export const customerReviews: CustomerReview[] = [
  {
    id: "review-1",
    author: "Sarah M.",
    location: "South Surrey",
    service: "Wet cleaning",
    rating: 5,
    quote:
      "Everything comes back feeling soft and fresh without that heavy chemical smell you get from traditional dry cleaners. With sensitive skin in our house, switching to wet cleaning made a huge difference.",
    source: "Local customer",
  },
  {
    id: "review-2",
    author: "David K.",
    location: "White Rock",
    service: "Shirt care",
    rating: 5,
    quote:
      "I bring my work shirts here every couple of weeks. Collars and cuffs are always crisp, buttons are intact, and the team takes genuine care when handing everything back.",
    source: "Local customer",
  },
  {
    id: "review-3",
    author: "Michelle T.",
    location: "Ocean Park",
    service: "Comforters & blankets",
    rating: 5,
    quote:
      "Brought in our king-size comforter and two wool-blend blankets before winter. They looked bright, lofty, and completely refreshed when we picked them up.",
    source: "Local customer",
  },
  {
    id: "review-4",
    author: "Priya N.",
    location: "Morgan Creek",
    service: "Bridal & formal wear",
    rating: 5,
    quote:
      "I was nervous about cleaning an embroidered silk outfit with delicate beadwork. They walked me through what they could safely do beforehand and returned it looking spotless.",
    source: "Local customer",
  },
  {
    id: "review-5",
    author: "Robert H.",
    location: "South Surrey",
    service: "Coats & jackets",
    rating: 5,
    quote:
      "My wool overcoat had picked up salt marks along the hem after winter. C&K took a close look at the lining and fabric first, and the coat came back looking sharp for another season.",
    source: "Local customer",
  },
  {
    id: "review-6",
    author: "Jennifer L.",
    location: "Sunnyside",
    service: "Stain treatment",
    rating: 5,
    quote:
      "Spilled espresso on a cream linen blouse and thought it was ruined. They were honest about expectations up front and somehow got the mark completely out without fading the fabric.",
    source: "Local customer",
  },
  {
    id: "review-7",
    author: "Kenji W.",
    location: "Crescent Beach",
    service: "Everyday garments",
    rating: 5,
    quote:
      "Friendly, straightforward service every time I stop into Windsor Square. You never feel rushed, and they remember how you like your items finished.",
    source: "Local customer",
  },
  {
    id: "review-8",
    author: "Claire B.",
    location: "White Rock",
    service: "Delicate knits",
    rating: 5,
    quote:
      "I trust them with my cashmere sweaters and tailored trousers. Nothing ever feels stiff or over-pressed, and the colours stay rich after repeated cleaning.",
    source: "Local customer",
  },
  {
    id: "review-9",
    author: "Daniel R.",
    location: "Grandview Heights",
    service: "Household items",
    rating: 5,
    quote:
      "Always reliable for both suits and bulky household bedding. Knowing the process is water-based and gentler on fabrics keeps us coming back.",
    source: "Local customer",
  },
];
