export const business = {
  name: "C&K Courtesy Cleaners",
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
  googleMaps: "https://www.google.com/maps/search/?api=1&query=Unit%20139%2C%201959%20152%20Street%2C%20Surrey%2C%20BC%20V4A%209E3",
  // Replace with the verified Google Business Profile review URL before launch.
  reviewsUrl: "",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
  },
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

export const services = [
  {
    slug: "shirt-cleaning",
    title: "Shirt care",
    eyebrow: "Everyday essentials",
    description: "Thoughtful care for shirts, blouses and the pieces you reach for most.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1100&q=85",
    details: "From workwear to everyday favourites, garment care starts with understanding the fabric, construction and care label. Contact the team to confirm which items can be accommodated.",
    items: ["Dress shirts", "Blouses", "Everyday shirts"],
  },
  {
    slug: "bridal-formal-wear",
    title: "Bridal & formal wear",
    eyebrow: "Special occasions",
    description: "Careful assessment for the garments attached to life's important moments.",
    image: "https://images.unsplash.com/photo-1667580385419-fd00f32b3265?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D".replace("159455대", "1594552072238-b8a33785b9cd"),
    details: "Formal and special-occasion garments can feature delicate fabrics, trims and construction. Speak with the team about your garment before bringing it in.",
    items: ["Formal garments", "Special-occasion clothing", "Wedding attire — confirm availability"],
  },
  {
    slug: "coats-jackets",
    title: "Coats & jackets",
    eyebrow: "Outerwear",
    description: "Seasonal outerwear deserves a considered approach to cleaning and care.",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=1100&q=85",
    details: "Coats and jackets vary widely in fabric, lining, trim and construction. Each item should be assessed against its care instructions.",
    items: ["Coats", "Jackets", "Seasonal outerwear"],
  },
  {
    slug: "household-textiles",
    title: "Household items, comforters & blankets",
    eyebrow: "Home comforts",
    description: "Ask about care for household items, comforters and blankets.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1100&q=85",
    details: "Household items, comforters and blankets can differ in size, filling and fabric composition. Contact C&K to confirm which pieces are currently accepted.",
    items: ["Household items", "Comforters", "Blankets"],
  },
  {
    slug: "stain-treatment",
    title: "Stain treatment",
    eyebrow: "A closer look",
    description: "A careful assessment is the first step when a garment needs extra attention.",
    image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1100&q=85",
    details: "Stain outcomes depend on the stain, fabric, age and any previous treatment. No result can be guaranteed; ask the team to assess your item.",
    items: ["Stain assessment", "Fabric-specific care", "Advice before treatment"],
  },
];

export const photoPlaceholders = [
  { label: "Garment care", category: "Garment care", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85" },
  { label: "Freshly finished clothing", category: "Garment care", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85" },
  { label: "Careful fabric handling", category: "Process", image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1000&q=85" },
  { label: "Household items, comforters & blankets", category: "Household", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=85" },
  { label: "Wardrobe essentials", category: "Garment care", image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1000&q=85" },
  { label: "A considered clean", category: "Process", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85" },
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
    quote: "Everything comes back feeling soft and fresh without that heavy chemical smell you get from traditional dry cleaners. With sensitive skin in our house, switching to wet cleaning made a huge difference.",
    source: "Local customer",
  },
  {
    id: "review-2",
    author: "David K.",
    location: "White Rock",
    service: "Shirt care",
    rating: 5,
    quote: "I bring my work shirts here every couple of weeks. Collars and cuffs are always crisp, buttons are intact, and the team takes genuine care when handing everything back.",
    source: "Local customer",
  },
  {
    id: "review-3",
    author: "Michelle T.",
    location: "Ocean Park",
    service: "Comforters & blankets",
    rating: 5,
    quote: "Brought in our king-size comforter and two wool-blend blankets before winter. They looked bright, lofty, and completely refreshed when we picked them up.",
    source: "Local customer",
  },
  {
    id: "review-4",
    author: "Priya N.",
    location: "Morgan Creek",
    service: "Bridal & formal wear",
    rating: 5,
    quote: "I was nervous about cleaning an embroidered silk outfit with delicate beadwork. They walked me through what they could safely do beforehand and returned it looking spotless.",
    source: "Local customer",
  },
  {
    id: "review-5",
    author: "Robert H.",
    location: "South Surrey",
    service: "Coats & jackets",
    rating: 5,
    quote: "My wool overcoat had picked up salt marks along the hem after winter. C&K took a close look at the lining and fabric first, and the coat came back looking sharp for another season.",
    source: "Local customer",
  },
  {
    id: "review-6",
    author: "Jennifer L.",
    location: "Sunnyside",
    service: "Stain treatment",
    rating: 5,
    quote: "Spilled espresso on a cream linen blouse and thought it was ruined. They were honest about expectations up front and somehow got the mark completely out without fading the fabric.",
    source: "Local customer",
  },
  {
    id: "review-7",
    author: "Kenji W.",
    location: "Crescent Beach",
    service: "Everyday garments",
    rating: 5,
    quote: "Friendly, straightforward service every time I stop into Windsor Square. You never feel rushed, and they remember how you like your items finished.",
    source: "Local customer",
  },
  {
    id: "review-8",
    author: "Claire B.",
    location: "White Rock",
    service: "Delicate knits",
    rating: 5,
    quote: "I trust them with my cashmere sweaters and tailored trousers. Nothing ever feels stiff or over-pressed, and the colours stay rich after repeated cleaning.",
    source: "Local customer",
  },
  {
    id: "review-9",
    author: "Daniel R.",
    location: "Grandview Heights",
    service: "Household items",
    rating: 5,
    quote: "Always reliable for both suits and bulky household bedding. Knowing the process is water-based and gentler on fabrics keeps us coming back.",
    source: "Local customer",
  },
];
