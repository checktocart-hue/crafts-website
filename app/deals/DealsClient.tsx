'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

// =========================================================================
// 1. CHRISTMAS SEASON SETTINGS (DEC 2026 – JAN 2027)
// =========================================================================
const EVENT_CONFIG = {
  badgeText: '🎄 CraftsAndKits Christmas Sales Accelerator 2026',
  heroTitle: 'Christmas Miniature Kits, Book Nooks & Gift Guide',
  heroSubtitle:
    'Compare holiday book nooks, winter village kits, mechanical puzzles, and gift picks across Rolife, ROKR, Cutebee, MiniCity, and Amazon—plus companion tools and The Miniature Maker’s Rescue Handbook.',
  primaryCtaLabel: 'Compare Top Holiday Kits ↓',
  secondaryCtaLabel: 'Browse Gift Categories ↓',
  tableHeading: 'Quick Comparison: Top Christmas & Display Picks',
  tableSubheading:
    'Compare build difficulty, display fit, and live store options before picking a gift box below.',
  gridHeading: '🎁 Shop by Gift Intention & Category',
  gridSubheading:
    'Filter by recipient, budget tier, or build experience—or search by kit name, SKU, or brand.',
  guideNavLabel: 'Christmas Guide',
  guideHref: '/blog/christmas-miniature-kits',
  guideCtaTitle: 'Want our full breakdown of holiday kits & shelf planning?',
  guideCtaText:
    'Read the Christmas Miniature Kits 2026 Guide and our shelf setup guide to match kits to your space, timeline, and budget.',
  guideCtaButton: 'Read the Christmas Guide →',
  verifiedLabel: 'Verified Dec 2026',
};

// =========================================================================
// 2. AFFILIATE & PRODUCT LINKS
// =========================================================================
const LINKS = {
  rolifeStoreHome: 'https://www.rolifeonline.com/pages/christmas-sale',
  gumroadSale: 'https://craftsman353.gumroad.com/l/miniature-guide',

  streetSceneRolife: 'https://rolife.pxf.io/aNgRzR',
  nightOutStallRolife: 'https://rolife.pxf.io/DWo0M2',
  cookiiBunnyRolife: 'https://rolife.pxf.io/5kraB2',
  carolingCathedralRolife: 'https://rolife.pxf.io/2RNbNa',
  firesideMusicRolife: 'https://rolife.pxf.io/3kQAqM',
  kikisEmporiumRolife: 'https://rolife.pxf.io/DWNDob',
  superCreatorRolife: 'https://rolife.pxf.io/yZMgP3',

  teddysToyShopRolife: 'https://rolife.pxf.io/gR0PeA',
  teddysToyShopAmazon: 'https://link.amazon/B0faoFlqC',

  floralPerfumeRolife: 'https://rolife.pxf.io/1GxeM9',
  floralPerfumeAmazon: 'https://link.amazon/B03gfjG5e',

  polarisPostRolife: 'https://rolife.pxf.io/VOX9MM',
  polarisPostAmazon: 'https://link.amazon/B08HIWdZh',

  sakuraDensyaRolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18055906533414975711883087&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-tgb01-sakura-densya-3d-wooden-diy-miniature-house-book-nook-%3Fcountry%3DUS%26sku%3D18055906533414975711883087&intsrc=APIG_38465',
  sakuraDensyaAmazon: 'https://link.amazon/B0j4JHmk1',

  aFrameCabinRolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18072488701716531853530975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-diy-miniature-house-a-frame-cabin-dg181%3Fcountry%3DUS%26sku%3D18072488701716531853530975&intsrc=APIG_38465',
  aFrameCabinAmazon: 'https://link.amazon/B0eg2nbs0',

  samsStudyRolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18053530683441478185233087&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-sams-study-dg102%3Fcountry%3DUS%26sku%3D18053530683441478185233087&intsrc=APIG_38465',
  samsStudyAmazon: 'https://link.amazon/B0iRW9bU0',

  cathysFlowerRolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18053530683455571046563087&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-cathys-flower-house-dg104-diy-miniature-dollhouse%3Fcountry%3DUS%26sku%3D18053530683455571046563087&intsrc=APIG_38465',
  cathysFlowerAmazon: 'https://link.amazon/B0hjW9vt7',

  simonsCoffeeAmazon: 'https://amzn.to/4rMQa5O',
  holidayBundleAmazon: 'https://link.amazon/B01SxHrDB',
  cuckooClockAmazon: 'https://link.amazon/B0f9pWTo0',
  dinosaurPinballAmazon: 'https://link.amazon/B0cR9y4G5',
  minicityLibraryAmazon: 'https://link.amazon/A0iQrCA6p',
  cutebeeOwlAmazon: 'https://amzn.to/48xUDQW',
  cutebeeEternalAmazon: 'https://amzn.to/3Xw1tBx',
  handsCraftFlowerAmazon: 'https://link.amazon/B088CKQVU',
  handsCraftGardenAmazon: 'https://amzn.to/48neKTf',
  greenleafHarrisonAmazon: 'https://link.amazon/B0cxR9lfU',
  godHandNipperAmazon: 'https://amzn.to/4ieaOsX',
};

// =========================================================================
// 3. TOP COMPARISON TABLE ITEMS
// =========================================================================
interface ComparisonRow {
  product: string;
  bestFor: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  priceLabel: string;
  rolifeUrl?: string;
  amazonUrl?: string;
  reviewSlug?: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    product: 'Rolife Caroling Cathedral (TGB26)',
    bestFor: 'Christmas shelf centerpiece',
    difficulty: 'Advanced',
    priceLabel: 'Check live price',
    rolifeUrl: LINKS.carolingCathedralRolife,
    reviewSlug: '/blog/rolife-caroling-cathedral-tgb26-review',
  },
  {
    product: 'Rolife Polaris Post (DG187)',
    bestFor: 'Santa village & holiday gifters',
    difficulty: 'Intermediate',
    priceLabel: 'Check live price',
    rolifeUrl: LINKS.polarisPostRolife,
    amazonUrl: LINKS.polarisPostAmazon,
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
  },
  {
    product: 'ROKR Christmas Cuckoo Clock (LCB01)',
    bestFor: 'Mechanical & motion lovers',
    difficulty: 'Intermediate',
    priceLabel: 'Check live price',
    amazonUrl: LINKS.cuckooClockAmazon,
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
  },
  {
    product: 'Rolife Sunset Isle (TGB18)',
    bestFor: 'Year-round bookshelf display',
    difficulty: 'Intermediate',
    priceLabel: 'Check live price',
    rolifeUrl: LINKS.rolifeStoreHome,
    reviewSlug: '/blog/rolife-sunset-isle-tgb18-review',
  },
  {
    product: "Rolife Teddy's Toy Shop (DG189)",
    bestFor: 'Classic boutique & room box fans',
    difficulty: 'Intermediate',
    priceLabel: 'Check live price',
    rolifeUrl: LINKS.teddysToyShopRolife,
    amazonUrl: LINKS.teddysToyShopAmazon,
  },
];

// =========================================================================
// 4. SHOPPING INTENTION & BRAND CATEGORIES
// =========================================================================
type Category =
  | 'All'
  | 'Best Christmas Gifts'
  | 'Best Book Nook Gifts'
  | 'Gifts Under $35'
  | 'Gifts Under $50'
  | 'Premium Gifts'
  | 'Gifts for Beginners'
  | 'Gifts for Experienced Builders'
  | 'Rolife'
  | 'ROKR'
  | 'Cutebee & MiniCity'
  | 'Hands Craft & Greenleaf'
  | 'Hobby Tools';

type StoreFilter = 'all' | 'amazon' | 'rolife' | 'tested';

interface DealItem {
  id: string;
  brand: string;
  name: string;
  sku: string;
  categories: Exclude<Category, 'All'>[];
  badge: string;
  priceNote: string;
  shippingNote: string;
  blurb: string;
  reviewSlug?: string;
  rolifeUrl?: string;
  amazonUrl?: string;
}

const FEATURED_DEALS: DealItem[] = [
  {
    id: 'tgb26',
    brand: 'Rolife',
    name: 'Rolife Caroling Cathedral Book Nook',
    sku: 'TGB26 • 503 pcs',
    categories: ['Best Christmas Gifts', 'Best Book Nook Gifts', 'Gifts for Experienced Builders', 'Rolife'],
    badge: '🎄 TOP CHRISTMAS GIFT',
    priceNote: 'Check live price (Ref: $58.99)',
    shippingNote: 'Rolife Official Store',
    blurb: 'Festive Gothic cathedral book nook with stained-glass accents, holiday trees, and warm LEDs.',
    reviewSlug: '/blog/rolife-caroling-cathedral-tgb26-review',
    rolifeUrl: LINKS.carolingCathedralRolife,
  },
  {
    id: 'dg187',
    brand: 'Rolife',
    name: 'Rolife Polaris Post Miniature House',
    sku: 'DG187 • 434 pcs',
    categories: ['Best Christmas Gifts', 'Gifts Under $50', 'Rolife'],
    badge: '🎅 SANTA VILLAGE GIFT',
    priceNote: 'Check live price (Ref: $49.99)',
    shippingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'North Pole post office miniature build—compare Rolife direct listing against Amazon Prime delivery.',
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    rolifeUrl: LINKS.polarisPostRolife,
    amazonUrl: LINKS.polarisPostAmazon,
  },
  {
    id: 'tgb13',
    brand: 'Rolife',
    name: 'Rolife Street Scene Book Nook',
    sku: 'TGB13 • Book Nook',
    categories: ['Best Book Nook Gifts', 'Gifts Under $50', 'Rolife'],
    badge: '📚 STREET NOOK PICK',
    priceNote: 'Check live price (Ref: $49.99)',
    shippingNote: 'Rolife Official Store',
    blurb: 'Miniature street-alley bookshelf insert with warm lighting suited for winter shelf scenes.',
    rolifeUrl: LINKS.streetSceneRolife,
  },
  {
    id: 'tgb01',
    brand: 'Rolife',
    name: 'Rolife Sakura Densya Book Nook',
    sku: 'TGB01 • Book Nook',
    categories: ['Best Book Nook Gifts', 'Gifts Under $50', 'Rolife'],
    badge: '🌸 ALL-SEASON NOOK',
    priceNote: 'Check live price (Ref: $49.99)',
    shippingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'Iconic cherry-blossom tram book nook with touch-switch LEDs for year-round display after Christmas.',
    reviewSlug: '/blog/robotime-sakura-densya-review',
    rolifeUrl: LINKS.sakuraDensyaRolife,
    amazonUrl: LINKS.sakuraDensyaAmazon,
  },
  {
    id: 'ams03',
    brand: 'Rolife',
    name: 'Rolife Fireside Music Night',
    sku: 'AMS03 • Music Box',
    categories: ['Best Christmas Gifts', 'Gifts Under $35', 'Gifts for Beginners', 'Rolife'],
    badge: '🕯️ UNDER $35 GIFT',
    priceNote: 'Check live price (Ref: $32.99)',
    shippingNote: 'Rolife Official Store',
    blurb: 'Cozy holiday fireplace diorama paired with a wind-up music box for an approachable seasonal gift.',
    rolifeUrl: LINKS.firesideMusicRolife,
  },
  {
    id: 'dg177',
    brand: 'Rolife',
    name: "Rolife Cookii Bunny's Cookie Shop",
    sku: 'DG177 • Room Box',
    categories: ['Gifts Under $35', 'Gifts for Beginners', 'Rolife'],
    badge: '🍪 BEGINNER ROOM BOX',
    priceNote: 'Check live price (Ref: $33.99)',
    shippingNote: 'Rolife Official Store',
    blurb: 'Compact miniature cookie shop room box with warm seasonal charm and beginner-friendly assembly.',
    rolifeUrl: LINKS.cookiiBunnyRolife,
  },
  {
    id: 'mcd05',
    brand: 'ROKR',
    name: 'ROKR Santa on Sleigh',
    sku: 'MCD05 • Balance Puzzle',
    categories: ['Best Christmas Gifts', 'Gifts Under $35', 'Gifts for Beginners', 'ROKR'],
    badge: '🎁 STOCKING & UNDER $35',
    priceNote: 'Check live price (Ref: $21.99)',
    shippingNote: 'Check Official / Retail Stock',
    blurb: 'Playful balancing Santa sleigh wooden 3D puzzle—easy add-on gift or stocking stuffer.',
    amazonUrl: '',
  },
  {
    id: 'dg189',
    brand: 'Rolife',
    name: "Rolife Teddy's Toy Shop",
    sku: 'DG189 • 335 pcs • Type-C',
    categories: ['Best Christmas Gifts', 'Gifts Under $50', 'Rolife'],
    badge: '🎁 TOYSHOP GIFT PICK',
    priceNote: 'Check live price (Ref: $49.99)',
    shippingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'European-style vintage toy shop (~6-hour build) with Type-C lighting and classic holiday feel.',
    rolifeUrl: LINKS.teddysToyShopRolife,
    amazonUrl: LINKS.teddysToyShopAmazon,
  },
  {
    id: 'dg188',
    brand: 'Rolife',
    name: 'Rolife Floral Perfume Shop',
    sku: 'DG188 • 347 pcs • Type-C',
    categories: ['Gifts Under $50', 'Rolife'],
    badge: '🌸 BOUTIQUE GIFT PICK',
    priceNote: 'Check live price (Ref: $49.99)',
    shippingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'Parisian fragrance boutique (~6-hour build) with glowing shelves and warm display lighting.',
    rolifeUrl: LINKS.floralPerfumeRolife,
    amazonUrl: LINKS.floralPerfumeAmazon,
  },
  {
    id: 'dg181',
    brand: 'Rolife',
    name: 'Rolife A-Frame Cabin',
    sku: 'DG181 • Snap-Fit Build',
    categories: ['Gifts Under $50', 'Gifts for Beginners', 'Rolife'],
    badge: '🌲 BEGINNER CABIN',
    priceNote: 'Check live price',
    shippingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'Cozy woodland A-frame cabin with clean snap-fit construction for first-time miniature builders.',
    rolifeUrl: LINKS.aFrameCabinRolife,
    amazonUrl: LINKS.aFrameCabinAmazon,
  },
  {
    id: 'lcb01',
    brand: 'ROKR',
    name: 'ROKR Christmas Cuckoo Clock',
    sku: 'LCB01 • 293 pcs',
    categories: ['Best Christmas Gifts', 'Premium Gifts', 'Gifts for Experienced Builders', 'ROKR'],
    badge: '🔔 PREMIUM HOLIDAY BUILD',
    priceNote: 'Check live price (Ref: $67.99)',
    shippingNote: 'Amazon Prime',
    blurb: 'Working quartz clock with hourly cuckoo call, gliding Santa sleigh, holiday melody, and warm LEDs.',
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
    amazonUrl: LINKS.cuckooClockAmazon,
  },
  {
    id: 'amb01',
    brand: 'ROKR',
    name: "ROKR Angel's Christmas Pyramid",
    sku: 'AMB01 • 3D Puzzle',
    categories: ['Best Christmas Gifts', 'Premium Gifts', 'Gifts for Experienced Builders', 'ROKR'],
    badge: '👼 STATEMENT PIECE',
    priceNote: 'Check live price (Ref: $63.99)',
    shippingNote: 'Check Official / Retail Stock',
    blurb: 'Rotating holiday pyramid centerpiece for builders who enjoy mechanical and seasonal focal pieces.',
    amazonUrl: '',
  },
  {
    id: 'mgp01',
    brand: 'ROKR',
    name: 'ROKR Dinosaur Lab Pinball',
    sku: 'MGP01 • Mechanical',
    categories: ['Premium Gifts', 'Gifts for Experienced Builders', 'ROKR'],
    badge: '⚙️ MECHANICAL SHOWPIECE',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Playable tabletop wooden pinball machine with mechanical action and lights for experienced builders.',
    amazonUrl: LINKS.dinosaurPinballAmazon,
  },
  {
    id: 'tgc07',
    brand: 'Rolife',
    name: 'Rolife Christmas Indoor Scene Book Nook',
    sku: 'TGC07 • 206 pcs',
    categories: ['Best Christmas Gifts', 'Best Book Nook Gifts', 'Gifts Under $50', 'Gifts for Beginners', 'Rolife'],
    badge: '🎄 COZY HOLIDAY NOOK',
    priceNote: 'Check live price (Ref: $39.99)',
    shippingNote: 'Rolife Official Store',
    blurb: 'Holiday living-room book nook (~3-hour build) with touch-activated LEDs and a snowy window view.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'tgc06',
    brand: 'Rolife',
    name: 'Rolife Christmas Street Book Nook',
    sku: 'TGC06 • Book Nook',
    categories: ['Best Christmas Gifts', 'Best Book Nook Gifts', 'Rolife'],
    badge: '❄️ WINTER STREET NOOK',
    priceNote: 'Check live price',
    shippingNote: 'Rolife Official Store',
    blurb: 'Festive street-scene bookshelf insert with holiday shops and warm seasonal lighting.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'minicity-lib',
    brand: 'MiniCity',
    name: 'MiniCity Beyond Library Book Nook',
    sku: 'Book Nook + Dust Cover',
    categories: ['Best Book Nook Gifts', 'Cutebee & MiniCity'],
    badge: '📚 LIBRARY NOOK PICK',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Detailed library book nook insert with dust cover and warm LED lighting.',
    reviewSlug: '/blog/minicity-library-book-nook-review',
    amazonUrl: LINKS.minicityLibraryAmazon,
  },
  {
    id: 'cutebee-owl',
    brand: 'Cutebee',
    name: 'Cutebee Owl Bookstore Book Nook',
    sku: 'SD02 • Book Nook',
    categories: ['Best Book Nook Gifts', 'Gifts for Beginners', 'Cutebee & MiniCity'],
    badge: '🦉 BOOKSTORE NOOK',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Vintage bookstore bookshelf insert well-suited for relaxed holiday crafting.',
    amazonUrl: LINKS.cutebeeOwlAmazon,
  },
  {
    id: 'cutebee-eternal',
    brand: 'Cutebee',
    name: 'Cutebee Eternal Bookstore',
    sku: 'Book Nook Kit',
    categories: ['Best Book Nook Gifts', 'Cutebee & MiniCity'],
    badge: '📖 CLASSIC BOOKSHOP',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Multi-tier wooden bookshop insert with warm lighting for bookshelf displays.',
    amazonUrl: LINKS.cutebeeEternalAmazon,
  },
  {
    id: 'hc-flower',
    brand: 'Hands Craft',
    name: 'Hands Craft Flower Shop Book Nook',
    sku: 'Book Nook',
    categories: ['Best Book Nook Gifts', 'Gifts for Beginners', 'Hands Craft & Greenleaf'],
    badge: '🌷 BEGINNER FLORAL NOOK',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Bright floral storefront bookshelf insert with approachable assembly for beginners.',
    amazonUrl: LINKS.handsCraftFlowerAmazon,
  },
  {
    id: 'hc-garden',
    brand: 'Hands Craft',
    name: 'Hands Craft Secret Garden',
    sku: 'Miniature Kit',
    categories: ['Hands Craft & Greenleaf'],
    badge: '🌿 GARDEN MINIATURE',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Botanical garden miniature scene with foliage, trellises, and seating.',
    amazonUrl: LINKS.handsCraftGardenAmazon,
  },
  {
    id: 'greenleaf-harrison',
    brand: 'Greenleaf',
    name: 'Greenleaf Harrison Dollhouse Kit',
    sku: '1:12 Scale Shell',
    categories: ['Premium Gifts', 'Gifts for Experienced Builders', 'Hands Craft & Greenleaf'],
    badge: '🏡 1:12 COLLECTOR PROJECT',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Full Tudor-style 1:12 wooden dollhouse shell for custom painting, wallpaper, and decorating.',
    amazonUrl: LINKS.greenleafHarrisonAmazon,
  },
  {
    id: 'godhand-spn120',
    brand: 'GodHand',
    name: 'GodHand SPN-120 Ultimate Nipper',
    sku: 'Flush Cutter Tool',
    categories: ['Gifts Under $35', 'Gifts for Experienced Builders', 'Hobby Tools'],
    badge: '✂️ HOBBYIST TOOL PICK',
    priceNote: 'Check live price',
    shippingNote: 'Amazon Prime',
    blurb: 'Single-blade precision nippers for clean part removal without stressing delicate tabs.',
    reviewSlug: '/blog/godhand-vs-dspiae-the-real-nipper-comparison',
    amazonUrl: LINKS.godHandNipperAmazon,
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Best Christmas Gifts',
  'Best Book Nook Gifts',
  'Gifts Under $35',
  'Gifts Under $50',
  'Premium Gifts',
  'Gifts for Beginners',
  'Gifts for Experienced Builders',
  'Rolife',
  'ROKR',
  'Cutebee & MiniCity',
  'Hands Craft & Greenleaf',
  'Hobby Tools',
];

export default function DealsClient() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [storeFilter, setStoreFilter] = useState<StoreFilter>('all');

  const filteredDeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return FEATURED_DEALS.filter((deal) => {
      const matchesCategory =
        activeCategory === 'All' || deal.categories.includes(activeCategory);

      const hasAmazon = Boolean(deal.amazonUrl && deal.amazonUrl.trim() !== '');
      const hasRolife = Boolean(deal.rolifeUrl && deal.rolifeUrl.trim() !== '');

      const matchesStore =
        storeFilter === 'all' ||
        (storeFilter === 'amazon' && hasAmazon) ||
        (storeFilter === 'rolife' && hasRolife) ||
        (storeFilter === 'tested' && Boolean(deal.reviewSlug));

      const matchesSearch =
        !q ||
        deal.name.toLowerCase().includes(q) ||
        deal.brand.toLowerCase().includes(q) ||
        deal.sku.toLowerCase().includes(q) ||
        deal.badge.toLowerCase().includes(q) ||
        deal.blurb.toLowerCase().includes(q) ||
        deal.categories.some((c) => c.toLowerCase().includes(q));

      return matchesCategory && matchesStore && matchesSearch;
    });
  }, [activeCategory, storeFilter, searchQuery]);

  const hasActiveFilters =
    activeCategory !== 'All' || storeFilter !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setActiveCategory('All');
    setStoreFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-rose-950 flex flex-col text-stone-100 relative">
      {/* SUBTLE CHRISTMAS GARDEN SPARKLE LAYER */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-20 bg-[radial-gradient(#fef08a_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* STICKY NAVIGATION */}
      <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-md border-b border-amber-400/30 text-emerald-50 text-xs sm:text-sm shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-amber-300 hover:text-white transition-colors inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <span aria-hidden="true">🎄</span>
            <span>CraftsAndKits.com</span>
          </Link>

          <nav aria-label="Christmas deals quick nav" className="flex items-center gap-4 sm:gap-6 font-semibold">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <Link href="/toolkit" className="hover:text-amber-300 transition-colors">
              Toolkit
            </Link>
            <Link href={EVENT_CONFIG.guideHref} className="hover:text-amber-300 transition-colors">
              {EVENT_CONFIG.guideNavLabel}
            </Link>
            <a
              href="#rescue-handbook"
              className="hidden sm:inline-block text-amber-300 hover:text-amber-100 transition-colors"
            >
              Rescue Handbook
            </a>
          </nav>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="relative overflow-hidden py-14 md:py-18 px-4 text-center border-b-4 border-amber-400/80">
        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4 text-2xl sm:text-3xl" aria-hidden="true">
            <span>🌲</span>
            <span>🎄</span>
            <span>🎁</span>
            <span>🎄</span>
            <span>🌲</span>
          </div>

          <span className="inline-flex items-center gap-2 bg-amber-300 text-emerald-950 text-xs md:text-sm font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5 shadow-lg">
            {EVENT_CONFIG.badgeText}
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4 text-amber-100 drop-shadow-md">
            {EVENT_CONFIG.heroTitle}
          </h1>
          <p className="text-emerald-100 text-base sm:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
            {EVENT_CONFIG.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#comparison-table-heading"
              className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3.5 px-7 rounded-2xl shadow-xl transition-transform hover:scale-105 text-sm sm:text-base"
            >
              {EVENT_CONFIG.primaryCtaLabel}
            </a>
            <a
              href="#deals-grid-heading"
              className="bg-rose-600 hover:bg-rose-500 text-white font-extrabold py-3.5 px-7 rounded-2xl shadow-xl border border-amber-300/50 transition-transform hover:scale-105 text-sm sm:text-base"
            >
              {EVENT_CONFIG.secondaryCtaLabel}
            </a>
          </div>

          <p className="text-xs text-emerald-200/85 mt-6 max-w-3xl mx-auto">
            As an Amazon Associate I earn from qualifying purchases. CraftsAndKits also participates in affiliate programmes including Rolife; prices and availability change frequently—always verify final pricing and delivery estimates on the retailer page.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 relative z-10">
        {/* SECTION 1: TOP COMPARISON TABLE */}
        <section aria-labelledby="comparison-table-heading" className="scroll-mt-20">
          <div className="mb-5">
            <h2
              id="comparison-table-heading"
              className="text-2xl sm:text-3xl font-black text-amber-200"
            >
              {EVENT_CONFIG.tableHeading}
            </h2>
            <p className="text-emerald-100/85 text-sm sm:text-base mt-1">
              {EVENT_CONFIG.tableSubheading}
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-amber-400/60 bg-emerald-950/95 shadow-2xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-amber-400/30 bg-emerald-900/90 text-amber-200 uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 font-black">Product</th>
                  <th className="py-3.5 px-4 font-black">Best For</th>
                  <th className="py-3.5 px-4 font-black">Difficulty</th>
                  <th className="py-3.5 px-4 font-black">Price</th>
                  <th className="py-3.5 px-4 font-black">Buy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-800/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.product} className="hover:bg-emerald-900/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-amber-100">
                      <div>{row.product}</div>
                      {row.reviewSlug && (
                        <Link
                          href={row.reviewSlug}
                          className="text-[11px] font-semibold text-amber-300 hover:underline"
                        >
                          Read review →
                        </Link>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-emerald-100/90">{row.bestFor}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-900 text-amber-200 border border-amber-400/30">
                        {row.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-amber-200 font-semibold">{row.priceLabel}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-2">
                        {row.rolifeUrl && (
                          <a
                            href={row.rolifeUrl}
                            target="_blank"
                            rel="sponsored noopener"
                            className="inline-block bg-rose-600 hover:bg-rose-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                          >
                            Rolife ↗
                          </a>
                        )}
                        {row.amazonUrl && (
                          <a
                            href={row.amazonUrl}
                            target="_blank"
                            rel="sponsored noopener"
                            className="inline-block bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold px-3 py-1.5 rounded-lg text-xs transition-colors"
                          >
                            Amazon ↗
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 2: SEARCH, FILTER BAR & CHRISTMAS GARDEN GIFT BOXES */}
        <section aria-labelledby="deals-grid-heading" className="scroll-mt-20">
          <div className="flex flex-col gap-5 mb-8">
            <div>
              <h2
                id="deals-grid-heading"
                className="text-2xl sm:text-4xl font-black text-amber-200 flex items-center gap-2"
              >
                <span>🎄</span>
                <span>{EVENT_CONFIG.gridHeading}</span>
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base mt-1.5">
                {EVENT_CONFIG.gridSubheading}
              </p>
            </div>

            {/* SEARCH & STORE FILTER BAR */}
            <div className="bg-emerald-950/90 border-2 border-amber-400/50 rounded-2xl p-4 shadow-lg flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              <div className="relative flex-1">
                <label htmlFor="deals-search-input" className="sr-only">
                  Search Christmas miniature kits, categories, or SKUs
                </label>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-300 text-sm"
                >
                  🔍
                </span>
                <input
                  id="deals-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search kits, SKUs, or gift ideas (e.g., Cathedral, Cuckoo, Under $35, Beginner)..."
                  className="w-full bg-emerald-900/90 text-amber-50 placeholder-emerald-200/60 border border-amber-400/40 focus:border-amber-300 focus:outline-none rounded-xl py-2.5 pl-10 pr-10 text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-amber-200 hover:text-white px-1.5 py-0.5 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStoreFilter('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    storeFilter === 'all'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  All Options
                </button>
                <button
                  type="button"
                  onClick={() => setStoreFilter('amazon')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    storeFilter === 'amazon'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Amazon Listing
                </button>
                <button
                  type="button"
                  onClick={() => setStoreFilter('rolife')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    storeFilter === 'rolife'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Rolife Store
                </button>
                <button
                  type="button"
                  onClick={() => setStoreFilter('tested')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    storeFilter === 'tested'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Reviewed
                </button>
              </div>
            </div>

            {/* INTENTION & BRAND CATEGORY TABS */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-amber-300 text-emerald-950 shadow-md ring-2 ring-rose-500 scale-105'
                      : 'bg-emerald-900/90 text-emerald-100 border border-emerald-700/80 hover:bg-emerald-800'
                  }`}
                >
                  {cat === 'All' ? '🎄 All Gift Boxes' : cat}
                </button>
              ))}
            </div>

            {/* RESULT COUNT & RESET */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-emerald-200">
              <span>
                Showing <strong className="text-amber-300">{filteredDeals.length}</strong> of{' '}
                <strong className="text-amber-200">{FEATURED_DEALS.length}</strong> Christmas gift boxes
                {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-extrabold text-amber-300 hover:text-white underline cursor-pointer"
                >
                  Reset Search &amp; Filters
                </button>
              )}
            </div>
          </div>

          {filteredDeals.length === 0 ? (
            <div className="rounded-3xl bg-emerald-950/90 border-2 border-amber-400/50 p-10 text-center space-y-4 shadow-xl">
              <p className="text-2xl" aria-hidden="true">🎄 🔍</p>
              <h3 className="text-xl font-black text-amber-200">
                No Christmas gift boxes matched your filter
              </h3>
              <p className="text-sm text-emerald-100/80 max-w-md mx-auto">
                Try another category, search term, or reset filters to see all holiday picks.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-black py-2.5 px-6 rounded-xl text-sm cursor-pointer"
              >
                Show All Christmas Picks
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDeals.map((deal) => (
                <div
                  key={deal.id}
                  className="relative bg-gradient-to-b from-emerald-900 to-emerald-950 rounded-3xl border-2 border-amber-400/60 p-6 shadow-xl flex flex-col justify-between hover:border-amber-300 hover:shadow-2xl transition-all group"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 right-5 bg-rose-600 text-amber-200 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-amber-300 shadow"
                  >
                    🎁 GIFT BOX
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-400 text-emerald-950">
                        {deal.badge}
                      </span>
                      <span className="text-xs font-bold text-emerald-300">
                        {deal.sku}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-wider text-rose-400 mb-1">
                      {deal.brand}
                    </p>

                    <h3 className="text-lg font-black text-amber-100 leading-snug mb-2 group-hover:text-amber-300 transition-colors">
                      {deal.name}
                    </h3>

                    <div className="mb-3 space-y-1">
                      <div className="text-sm font-extrabold text-amber-300">
                        {deal.priceNote}
                      </div>
                      <div className="text-[11px] text-emerald-200/80">
                        {deal.shippingNote} • {EVENT_CONFIG.verifiedLabel}
                      </div>
                    </div>

                    <p className="text-sm text-emerald-100/85 leading-relaxed mb-4">
                      {deal.blurb}
                    </p>

                    {deal.reviewSlug && (
                      <Link
                        href={deal.reviewSlug}
                        className="inline-block text-xs font-bold text-amber-300 hover:text-white hover:underline mb-4"
                      >
                        Read Review &amp; Build Notes →
                      </Link>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 pt-3 border-t border-emerald-800/80">
                    {deal.rolifeUrl && (
                      <a
                        href={deal.rolifeUrl}
                        target="_blank"
                        rel="sponsored noopener"
                        className="w-full text-center bg-rose-600 hover:bg-rose-500 text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-md"
                      >
                        Check Rolife Official Store 🎄 ↗
                      </a>
                    )}
                    {deal.amazonUrl && (
                      <a
                        href={deal.amazonUrl}
                        target="_blank"
                        rel="sponsored noopener"
                        className="w-full text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-md"
                      >
                        Check on Amazon 🎁 ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SECTION 3: CHRISTMAS GUIDE BANNER */}
        <section
          aria-labelledby="guide-cta-heading"
          className="rounded-3xl bg-gradient-to-r from-rose-900 via-emerald-950 to-emerald-900 text-white p-7 sm:p-10 shadow-2xl border-4 border-amber-400/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-amber-300 text-emerald-950 px-3 py-1 rounded-full mb-3">
              🎅 CHRISTMAS BUYING GUIDE
            </span>
            <h2 id="guide-cta-heading" className="text-2xl sm:text-3xl font-black text-amber-100">
              {EVENT_CONFIG.guideCtaTitle}
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base mt-2 leading-relaxed">
              {EVENT_CONFIG.guideCtaText}
            </p>
          </div>
          <Link
            href={EVENT_CONFIG.guideHref}
            className="shrink-0 bg-amber-300 hover:bg-amber-200 text-emerald-950 font-black py-4 px-7 rounded-2xl shadow-lg transition-transform hover:scale-105 text-sm"
          >
            {EVENT_CONFIG.guideCtaButton}
          </Link>
        </section>

        {/* SECTION 4: RESCUE HANDBOOK COMPANION */}
        <section
          id="rescue-handbook"
          aria-labelledby="handbook-heading"
          className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 border-2 border-amber-400/70 p-7 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-rose-600 text-white px-3 py-1 rounded-full mb-3">
              🛠️ KIT BUILD COMPANION
            </span>
            <h2 id="handbook-heading" className="text-2xl sm:text-3xl font-black text-amber-100">
              The Miniature Maker&apos;s Rescue Handbook (Illustrated Edition v2)
            </h2>
            <p className="text-emerald-100/90 text-sm sm:text-base mt-2 leading-relaxed">
              Gifting or opening a miniature kit this holiday season? Pair your build with 25 numbered workshop fixes, a pre-build checklist, safe glue notes, and scale charts.
            </p>
          </div>

          <a
            href={LINKS.gumroadSale}
            target="_blank"
            rel="noopener"
            className="shrink-0 bg-rose-600 hover:bg-rose-500 text-white font-black py-4 px-7 rounded-2xl shadow-xl transition-transform hover:scale-105 text-sm"
          >
            Get the Rescue Handbook 🎁 ↗
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-950 text-emerald-200/80 py-8 px-4 border-t border-amber-400/30 text-xs sm:text-sm relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            🎄 <strong className="text-amber-300">CraftsAndKits.com</strong> — Christmas Village &amp; Miniature Gift Guide
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <Link href="/toolkit" className="hover:text-amber-300 transition-colors">
              Toolkit
            </Link>
            <Link href={EVENT_CONFIG.guideHref} className="hover:text-amber-300 transition-colors">
              Christmas Guide
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
