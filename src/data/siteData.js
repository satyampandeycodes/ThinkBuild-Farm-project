export const COMPANY = {
  name: 'DSE FRESH',
  industry: 'Agriculture & International Exports',
  location: 'Nashik, Maharashtra, India',
  tagline: 'From Indian Farms to Global Markets.',
  targetMarket: 'International buyers and importers across worldwide markets.',
  about:
    'DSE FRESH is an Indian agricultural export business focused on connecting Indian agricultural producers with international buyers. Our objective is to bring quality Indian agricultural products to the global market through reliable sourcing, quality standards and professional export services.',
  hero: {
    headlineLine1: 'From Indian Farms',
    headlineLine2Prefix: 'to Global',
    headlineAccent: 'Markets',
    subtitle:
      'Connecting Indian agricultural producers with international buyers through reliable sourcing, consistent quality standards, and professional export services.',
    primaryCta: { label: 'Explore Products', to: '/products' },
    secondaryCta: { label: 'Send Business Enquiry', to: '/contact' },
  },
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Quality & Sourcing', to: '/quality-sourcing' },
    { label: 'Export Markets', to: '/export-markets' },
  ],
};

export const PRODUCTS = [
  {
    id: 'banana-leaves',
    name: 'Banana Leaves',
    badge: 'Fresh Foliage',
    badgeBg: '#E8F5E9',
    badgeText: '#1B5E20',
    accentColor: '#43A047',
    shortDesc:
      'Carefully harvested, clean green banana leaves sourced from Indian growers and prepared for international culinary, hospitality, and food-packaging markets.',
    fullDesc:
      'Sourced directly from Indian banana plantations, our banana leaves are selected for intact blade structure, vibrant natural green color, and clean presentation. Prepared with attentive post-harvest handling so international food-service distributors and specialty importers receive dependable, export-ready lots.',
    image: '/media/banana-leaves.jpg',
    imageAlt: 'Lush fresh green banana leaves in an agricultural plantation',
    highlights: [
      'Selected for uniform green color and clean leaf surface',
      'Sourced from experienced Indian agricultural producers',
      'Careful sorting, trimming, and protective export packing',
    ],
  },
  {
    id: 'onion',
    name: 'Onion',
    badge: 'Nashik Signature',
    badgeBg: '#F3EAF7',
    badgeText: '#5B2C6F',
    accentColor: '#5B2C6F',
    shortDesc:
      'Quality Indian onions sourced from the fertile Nashik agricultural belt, graded and packed for international importers and wholesale distributors.',
    fullDesc:
      'Operating from Nashik, Maharashtra—one of India’s foremost onion-producing regions—DSE FRESH connects international importers with freshly cured, firm Indian onions. Every batch undergoes thorough grading and moisture-conscious handling to preserve shelf stability across global transit routes.',
    image: '/media/red-onions.jpg',
    imageAlt: 'Fresh harvested Indian red onions ready for grading and export',
    highlights: [
      'Originating in the renowned Nashik, Maharashtra growing region',
      'Sorted for firmness, clean dry skin, and uniform sizing',
      'Ventilated export packaging tailored to international transit',
    ],
  },
  {
    id: 'corn',
    name: 'Corn',
    badge: 'Fresh Harvest',
    badgeBg: '#F1F8E9',
    badgeText: '#33691E',
    accentColor: '#7CB342',
    shortDesc:
      'Freshly harvested Indian corn sourced through reliable farm networks and inspected for consistent kernel quality and export readiness.',
    fullDesc:
      'DSE FRESH supplies quality corn cultivated by Indian farm partners and evaluated at source for clean husks, healthy grain development, and freshness. Our sourcing and handling workflow supports both bulk commodity buyers and fresh produce importers worldwide.',
    image: '/media/fresh-corn.jpg',
    imageAlt: 'Fresh golden yellow corn cobs with green husks from farm harvest',
    highlights: [
      'Harvested at optimal maturity for firm, bright kernels',
      'Inspected at collection centers for uniform quality',
      'Clean grading and export-ready handling from farm to dispatch',
    ],
  },
  {
    id: 'spices',
    name: 'Spices',
    badge: 'Indian Origin',
    badgeBg: '#E8F5E9',
    badgeText: '#1B5E20',
    accentColor: '#1B5E20',
    shortDesc:
      'Authentic Indian spices sourced for aroma, purity, and culinary character to serve international food importers and trade partners.',
    fullDesc:
      'India is globally recognized for the richness and aroma of its spices. DSE FRESH works closely with trusted producers to source clean, well-dried Indian spices prepared with strict attention to purity, aroma retention, and protective export packaging for global buyers.',
    image: '/media/indian-spices.jpg',
    imageAlt: 'Assortment of authentic whole Indian spices including turmeric, chili, and cardamom',
    highlights: [
      'Authentic Indian-origin spices selected for natural aroma and color',
      'Cleaned, graded, and inspected prior to export packing',
      'Sealed moisture-protective packaging for international shipments',
    ],
  },
];

export const CAPABILITIES_ACCORDION = [
  {
    id: 'sourcing',
    title: 'Reliable Producer Sourcing',
    summary:
      'Direct collaboration with Indian agricultural producers in Nashik and key growing belts ensures steady availability and transparent farm-level origin.',
    to: '/quality-sourcing',
    linkLabel: 'Explore Quality & Sourcing',
  },
  {
    id: 'quality',
    title: 'Consistent Quality Standards',
    summary:
      'Every product lot—across banana leaves, onion, corn, and spices—is checked for cleanliness, freshness, grading consistency, and export suitability.',
    to: '/quality-sourcing',
    linkLabel: 'View Quality Standards',
  },
  {
    id: 'handling',
    title: 'Professional Export Handling',
    summary:
      'From post-harvest sorting to protective packaging and export coordination, our processes are built around the expectations of international importers.',
    to: '/export-markets',
    linkLabel: 'See Export Capabilities',
  },
  {
    id: 'global-focus',
    title: 'Worldwide Buyer Focus',
    summary:
      'Dedicated exclusively to connecting Indian agricultural supply with international buyers and importers across global markets.',
    to: '/contact',
    linkLabel: 'Start a Trade Enquiry',
  },
];

export const BUYER_FAQS = [
  {
    question: 'What agricultural products does DSE FRESH currently export?',
    answer:
      'DSE FRESH focuses on four core Indian agricultural product categories: Banana Leaves, Onion, Corn, and Spices. Each category is sourced through reliable Indian agricultural producers and prepared to meet international buyer expectations.',
  },
  {
    question: 'Where is DSE FRESH located and where do you source from?',
    answer:
      'DSE FRESH is based in Nashik, Maharashtra, India—one of the country’s key agricultural hubs—allowing close coordination with Indian growers, collection centers, and regional supply networks.',
  },
  {
    question: 'Who does DSE FRESH supply to?',
    answer:
      'Our target market consists of international buyers, wholesale produce importers, food-service distributors, and agricultural trade partners across worldwide markets.',
  },
  {
    question: 'How does DSE FRESH approach product quality and handling?',
    answer:
      'We bridge Indian producers and global buyers through disciplined sourcing, careful product selection and grading, hygienic handling, and export-focused preparation tailored to each commodity.',
  },
  {
    question: 'How can international buyers request a quote or begin a trade discussion?',
    answer:
      'Prospective buyers can use our Contact Us page to submit a business enquiry specifying the product category, target destination market, and requirement details so our team can respond promptly.',
  },
];

