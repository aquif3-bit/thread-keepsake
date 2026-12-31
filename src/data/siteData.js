export const NAV_LINKS = [
  { id: 'nav-1', label: 'Shop All', to: '/shop', enabled: true },
  { id: 'nav-2', label: 'Baby & Nursery', to: '/nursery', enabled: true },
  { id: 'nav-3', label: 'For Pet Lovers', to: '/pets', enabled: true },
  { id: 'nav-4', label: 'Gifts', to: '/gifts', enabled: true },
  { id: 'nav-5', label: 'Best Sellers', to: '/shop', enabled: true },
  { id: 'nav-6', label: 'Ornaments', to: '/ornaments', enabled: true },
];

export const OCCASIONS = [
  { label: 'Mom', to: '/shop?for=mom', emoji: '💐' },
  { label: 'Dad', to: '/shop?for=dad', emoji: '👔' },
  { label: 'Couples', to: '/shop?for=couples', emoji: '💑' },
  { label: 'Best friends', to: '/shop?for=besties', emoji: '🤝' },
  { label: 'New baby', to: '/nursery', emoji: '👶' },
  { label: 'Pet lovers', to: '/pets', emoji: '🐾' },
];

export const CATEGORIES = [
  { name: 'Carry-Me Totes', badge: 'NEW', priceFrom: 84.0, image: '/images/tk-tote.jpg', to: '/pets' },
  { name: 'Nursery Mobiles', badge: null, priceFrom: 144.0, image: '/images/tk-nursery.jpg', to: '/nursery' },
  { name: 'Nursery Hoops', badge: 'NEW', priceFrom: 238.0, image: '/images/tk-nursery.jpg', to: '/nursery' },
  { name: 'Crochet Dolls', badge: null, priceFrom: 84.0, image: '/images/tk-doll.jpg', to: '/shop' },
  { name: 'Car Hangers', badge: null, priceFrom: 84.0, image: '/images/tk-tote.jpg', to: '/pets' },
  { name: 'Ornaments', badge: null, priceFrom: 84.0, image: '/images/tk-doll.jpg', to: '/ornaments' },
];

export const PRODUCTS = [
  {
    id: 'memorial-doll',
    slug: 'the-memorial-doll',
    name: 'The Memorial Doll',
    badge: '#1 BEST SELLER',
    category: 'Crochet Dolls',
    subtitle: 'Their face, their outfit, and the words you never got to say.',
    description:
      'Hand-crocheted from your favorite photo by our US-supervised artisan studio. Includes a custom keepsake card and unlimited preview edits before shipping from Portland, OR.',
    image: '/images/tk-doll.jpg',
    rating: 4.9,
    reviewCount: 412,
    enabled: true,
    variants: [
      { id: 'mem-6', label: '6" Keepsake', price: 84.0, available: true },
      { id: 'mem-12', label: '12" Heirloom', price: 144.0, available: true },
    ],
  },
  {
    id: 'dad-doll',
    slug: 'the-dad-doll',
    name: 'The Dad Doll',
    badge: null,
    category: 'Crochet Dolls',
    subtitle: 'For the dad who already has everything else.',
    description:
      'Capture his signature flannel, glasses, or weekend coffee mug in soft cotton yarn. You approve the preview photo before we ship.',
    image: '/images/tk-doll.jpg',
    rating: 4.9,
    reviewCount: 289,
    enabled: true,
    variants: [
      { id: 'dad-6', label: '6" Keepsake', price: 84.0, available: true },
      { id: 'dad-12', label: '12" Heirloom', price: 144.0, available: true },
    ],
  },
  {
    id: 'grandma-doll',
    slug: 'the-grandma-doll',
    name: 'The Grandma Doll',
    badge: null,
    category: 'Crochet Dolls',
    subtitle: 'A mini her, holding a photo of the two of you.',
    description:
      'Stitched with her favorite cardigan and silver curls, holding a printed mini keepsake card. Shipped tracked via USPS Priority from Portland, OR.',
    image: '/images/tk-doll.jpg',
    rating: 5.0,
    reviewCount: 341,
    enabled: true,
    variants: [
      { id: 'gma-6', label: '6" Keepsake', price: 84.0, available: true },
      { id: 'gma-12', label: '12" Heirloom', price: 144.0, available: true },
    ],
  },
  {
    id: 'sweet-bow-tote',
    slug: 'sweet-bow-carry-me-tote',
    name: 'Sweet Bow Carry-Me Tote',
    badge: 'NEW',
    category: 'Carry-Me Totes',
    subtitle: 'Their little face, riding along on your shoulder.',
    description:
      'Heavyweight organic canvas tote paired with a custom-crocheted portrait charm of your pet or loved one. Choose from 7 bag colors.',
    image: '/images/tk-tote.jpg',
    rating: 4.9,
    reviewCount: 198,
    enabled: true,
    colors: ['#1a1a1a', '#f2b5c4', '#7fa8d8', '#c84b4b', '#8d6eb8', '#417746', '#f4f4f0'],
    variants: [
      { id: 'tote-charm', label: 'Charm Only', price: 84.0, available: true },
      { id: 'tote-full', label: 'Full Tote Set', price: 144.0, available: true },
    ],
  },
  {
    id: 'pet-moon-mobile',
    slug: 'pet-moon-nursery-mobile',
    name: 'Pet Moon Nursery Mobile',
    badge: 'BESTSELLER',
    category: 'Baby & Nursery',
    subtitle: 'Custom crocheted pets and felt clouds for the crib.',
    description:
      'Hand-stitched woodland & pet companions suspended from a natural beechwood ring. Tested for nursery safety and shipped from Oregon.',
    image: '/images/tk-nursery.jpg',
    rating: 4.9,
    reviewCount: 164,
    enabled: true,
    variants: [
      { id: 'mob-std', label: 'Mobile Only', price: 144.0, available: true },
      { id: 'mob-oak', label: 'With Oak Arm', price: 238.0, available: true },
    ],
  },
  {
    id: 'family-collector-set',
    slug: 'family-collector-gift-set',
    name: 'Family Collector Gift Set',
    badge: 'SAVE',
    category: 'Gift Sets',
    subtitle: 'Three custom portraits or a complete 3-portrait nursery hoop.',
    description:
      'Ideal for weddings, anniversaries, and growing families. Includes 3 custom crocheted portraits, gift box, and unlimited preview revisions.',
    image: '/images/tk-hero.jpg',
    rating: 5.0,
    reviewCount: 112,
    enabled: true,
    variants: [
      { id: 'fam-3', label: '3-Piece Set', price: 238.0, available: true },
      { id: 'fam-deluxe', label: 'Deluxe Box', price: 409.0, available: true },
      { id: 'fam-corp', label: '15-Piece Event', price: 1240.0, available: true },
    ],
  },
];

export const HOW_IT_WORKS = [
  {
    step: 'STEP 01',
    title: 'Upload your photos',
    desc: 'One clear photo of each face is all our artisans need.',
  },
  {
    step: 'STEP 02',
    title: 'We crochet their mini-me',
    desc: 'Stitch by stitch — the hair, the outfit, the smile that is theirs alone.',
  },
  {
    step: 'STEP 03',
    title: 'Checked by hand',
    desc: 'We send you a preview. Unlimited edits — nothing ships until you love it.',
  },
  {
    step: 'STEP 04',
    title: 'Shipped directly from Yemen',
    desc: 'Packed by hand and sent to your door with tracked international shipping.',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Emily Carter',
    location: 'Portland, OR',
    product: 'The Memorial Doll',
    quote: 'When my mom opened the box and saw my dad’s exact plaid shirt, we all cried happy tears.',
  },
  {
    id: 'r2',
    author: 'Michael Brooks',
    location: 'Austin, TX',
    product: 'Sweet Bow Carry-Me Tote',
    quote: 'Bought this for my wife with our golden retriever’s face. The preview edit process was effortless.',
  },
  {
    id: 'r3',
    author: 'Rachel Kim',
    location: 'Brooklyn, NY',
    product: 'Pet Moon Nursery Mobile',
    quote: 'The centerpiece of our baby’s nursery. Soft cotton yarn and arrived in 5 days from Oregon.',
  },
  {
    id: 'r4',
    author: 'Trevor Hayes',
    location: 'Denver, CO',
    product: 'The Dad Doll',
    quote: 'Spot-on likeness right down to the beard and hiking boots. Best Father’s Day gift I have ever given.',
  },
];

export const FAQS = [
  {
    q: 'How many photos do I need to upload?',
    a: 'Just one clear front-facing photo per person or pet is enough. You can also add notes for favorite outfits, glasses, or accessories.',
  },
  {
    q: 'Do I get to approve the doll before it ships?',
    a: 'Yes! Every order includes a high-resolution studio preview photo. You can request unlimited tweaks until it looks just right.',
  },
  {
    q: 'Where do you ship from and how long does delivery take?',
    a: 'Our products are shipped directly from Yemen. Because every parcel travels internationally and passes through customs clearance, delivery may take additional time — we kindly ask for your patience while your order makes its way to you.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept PayPal for fast, buyer-protected checkout across all US and international orders.',
  },
];
