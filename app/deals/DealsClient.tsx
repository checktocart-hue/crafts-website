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
    'Compare holiday miniature houses, book nooks, 3D wooden puzzles, and festive decor across Rolife, Rowood, ROKR, CUTEBEE, and Amazon—plus companion tools and The Miniature Maker’s Rescue Handbook ($12).',
  primaryCtaLabel: 'Compare Top Holiday Kits ↓',
  secondaryCtaLabel: 'Browse Gift Categories ↓',
  tableHeading: 'Quick Comparison: Featured Holiday & Display Picks',
  tableSubheading:
    'Compare build focus, difficulty, and live store options before picking a gift box below.',
  gridHeading: '🎁 Shop by Gift Intention & Category',
  gridSubheading:
    'Filter by holiday category, budget tier, or store—or search by kit name, SKU, or brand.',
  guideNavLabel: 'Christmas Guide',
  guideHref: '/blog/christmas-miniature-kits',
  guideCtaTitle: 'Want our full breakdown of holiday kits & delivery timing?',
  guideCtaText:
    'Check shipping cutoffs for Christmas delivery vs. Q5/post-Christmas builds, and pair your kit with the Miniature Toolkit.',
  guideCtaButton: 'Read the Christmas Guide →',
  verifiedLabel: 'Dec 2026 Catalogue',
  handbookPrice: '$12',
};

// =========================================================================
// 2. AFFILIATE & PRODUCT LINKS
// =========================================================================
const LINKS = {
  rolifeStoreHome: 'https://www.rolifeonline.com/pages/christmas-sale',
  gumroadSale: 'https://craftsman353.gumroad.com/l/miniature-rescue-handbook',

  // --- NEW 10 PRIORITY CHRISTMAS PRODUCTS (LINKS & IMAGES) ---
  dg176Rolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18072376935643181293040975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-diy-miniature-house-gingerbread-house-dg176%3Fcountry%3DUS%26sku%3D18072376935643181293040975&intsrc=APIG_38465',
  dg176Amazon: 'https://link.amazon/B02rOoCKm',
  dg176Image:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81jg08znKvL._AC_SL1500_.jpg',

  ds043Rolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18072387844045914840100975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-diy-miniature-house-christmas-candy-stand-ds043%3Fcountry%3DUS%26sku%3D18072387844045914840100975&intsrc=APIG_38465',
  ds043Amazon: 'https://link.amazon/B099rLgwS',
  ds043Image:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81KjI-yYrfL._AC_SL1500_.jpg',

  ams01Rolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18066574825269347446420975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-3d-wooden-puzzle-christmas-melody-tree-ams01%3Fcountry%3DUS%26sku%3D18066574825269347446420975&intsrc=APIG_38465',
  ams01Amazon: 'https://link.amazon/B0ecSQIgR',
  ams01Image:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Rolife-Christmas-2026-AMS01_720x.jpg?h=1600&q=80&w=1600',

  dp006Rolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18072097701352083367270975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-3d-wooden-puzzle-santa%27s-toy-shop-dp006%3Fcountry%3DUS%26sku%3D18072097701352083367270975&intsrc=APIG_38465',
  dp006Amazon: 'https://link.amazon/B056WkmoI',
  dp006Image:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Santa-sToyShopdp006-6_720x.jpg?h=1200&q=80&w=1200',

  dp005Rolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18072097701290343211730975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frolife-3d-wooden-puzzle-christmas-eve-party-dp005%3Fcountry%3DUS%26sku%3D18072097701290343211730975&intsrc=APIG_38465',
  dp005Amazon: 'https://link.amazon/B01eGcG3L',
  dp005Image:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/ChristmasEvePartyDP005-6_720x.jpg?h=1200&q=80&w=1200',

  tw05hRolife:
    'https://rolife.pxf.io/c/8194936/4112999/56826?prodsku=18077436126740391303400975&u=https%3A%2F%2Fwww.rolifeonline.com%2Fproducts%2Frowood-everglow-christmas-tree-tw05h%3Fcountry%3DUS%26sku%3D18077436126740391303400975&intsrc=APIG_38465',
  tw05hAmazon: 'https://link.amazon/B06bscWAc',
  tw05hImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/ChatGPT-2026-10-10-16-47-19-2_720x.jpg?h=1254&q=80&w=1254',

  amb01Amazon: 'https://link.amazon/B06m27Ma9',
  amb01Image:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81JK+LbfQQL._AC_SL1500_.jpg',

  cutebeeCgcAmazon: 'https://link.amazon/B01qHK5Ft',
  cutebeeCgcImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81HicJU8mUL._AC_SL1500_.jpg',

  cutebeeSnpAmazon: 'https://link.amazon/B00sP3VYc',
  cutebeeSnpImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81QcwVCVN9L._AC_SL1500_.jpg',

  cutebeeNdaAmazon: 'https://link.amazon/B0dvoFhUb',
  cutebeeNdaImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81IxoDCczDL._AC_SL1500_.jpg',

  // --- EXISTING CATALOGUE LINKS & IMAGES ---
  streetSceneRolife: 'https://rolife.pxf.io/aNgRzR',
  streetSceneImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/tgb13-4_720x.jpg?h=1200&q=80&w=1200',

  carolingCathedralRolife: 'https://rolife.pxf.io/2RNbNa',
  carolingCathedralImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Rolife-Christmas-2026-TGB26_720x.jpg?h=1600&q=80&w=1600',

  firesideMusicRolife: 'https://rolife.pxf.io/3kQAqM',
  firesideMusicImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Rolife-Christmas-2026-AMS03_720x.jpg?h=1600&q=80&w=1600',

  teddysToyShopRolife: 'https://rolife.pxf.io/gR0PeA',
  teddysToyShopAmazon: 'https://link.amazon/B0faoFlqC',
  teddysToyShopImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Rolife-DIY-Miniature-House-Teddy-s-Toy-Shop-DG189_720x.webp?h=800&q=80&w=800',

  polarisPostRolife: 'https://rolife.pxf.io/VOX9MM',
  polarisPostAmazon: 'https://link.amazon/B08HIWdZh',
  polarisPostImage:
    'https://www.rolifeonline.com/cdn-resource-files-s/img3/2359c5f4bb0569a6/image/store/1649394707320/Rolife-DIY-Miniature-House-Polaris%C2%A0Post-DG187_720x.png?h=1200&q=80&w=1200',

  cuckooClockAmazon: 'https://link.amazon/B0f9pWTo0',
  cuckooClockImage:
    'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81fn1yDHpyL._AC_SL1500_.jpg',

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
    product: 'Rolife Gingerbread House (DG176)',
    bestFor: 'Holiday bakery & festive display',
    difficulty: 'Intermediate',
    priceLabel: 'Ref: $44.99 • Check live',
    rolifeUrl: LINKS.dg176Rolife,
    amazonUrl: LINKS.dg176Amazon,
  },
  {
    product: 'Rolife Christmas Candy Stand (DS043)',
    bestFor: 'Budget holiday gift & quick build',
    difficulty: 'Beginner',
    priceLabel: 'Ref: $29.99 • Check live',
    rolifeUrl: LINKS.ds043Rolife,
    amazonUrl: LINKS.ds043Amazon,
  },
  {
    product: 'Rolife Christmas Melody Tree (AMS01)',
    bestFor: 'Rotating musical holiday centerpiece',
    difficulty: 'Intermediate',
    priceLabel: 'Ref: $64.99 • Check live',
    rolifeUrl: LINKS.ams01Rolife,
    amazonUrl: LINKS.ams01Amazon,
  },
  {
    product: "Rolife Santa's Toy Shop (DP006)",
    bestFor: 'Wooden puzzle & toyshop fans',
    difficulty: 'Intermediate',
    priceLabel: 'From $39.99 • Check live',
    rolifeUrl: LINKS.dp006Rolife,
    amazonUrl: LINKS.dp006Amazon,
  },
  {
    product: "CUTEBEE Nutcracker's Dreamscape",
    bestFor: 'Premium holiday miniature theatre',
    difficulty: 'Advanced',
    priceLabel: 'Ref: $64.99 • Check live',
    amazonUrl: LINKS.cutebeeNdaAmazon,
  },
];

// =========================================================================
// 4. SHOPPING INTENTION & BRAND CATEGORIES
// =========================================================================
type Category =
  | 'All'
  | 'Christmas Miniature Houses'
  | 'Christmas Wooden Puzzles'
  | 'Christmas Music Boxes'
  | 'Christmas Decorations'
  | 'Christmas Book Nooks'
  | 'Gifts Under $35'
  | 'Gifts Under $50'
  | 'Premium Christmas Gifts'
  | 'Rolife & Rowood'
  | 'ROKR & CUTEBEE';

type StoreFilter = 'all' | 'amazon' | 'rolife' | 'tested';

interface DealItem {
  id: string;
  brand: string;
  name: string;
  sku: string;
  categories: Exclude<Category, 'All'>[];
  badge: string;
  priceNote: string;
  timingNote: string;
  blurb: string;
  imageUrl?: string;
  reviewSlug?: string;
  rolifeUrl?: string;
  amazonUrl?: string;
}

const FEATURED_DEALS: DealItem[] = [
  // --- PRIORITY 1–10 NEW CHRISTMAS PRODUCTS ---
  {
    id: 'dg176',
    brand: 'Rolife',
    name: 'Gingerbread House',
    sku: 'DG176 • 250 pcs • 1:18',
    categories: ['Christmas Miniature Houses', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '🍪 PRIORITY #1 • HOLIDAY HOUSE',
    priceNote: 'Ref: $44.99 • Verify live stock',
    timingNote: 'Check shipping cutoff or save for Q5 restock',
    blurb: 'Festive gingerbread bakery miniature house with warm LED lighting and holiday details.',
    imageUrl: LINKS.dg176Image,
    rolifeUrl: LINKS.dg176Rolife,
    amazonUrl: LINKS.dg176Amazon,
  },
  {
    id: 'ds043',
    brand: 'Rolife',
    name: 'Christmas Candy Stand',
    sku: 'DS043 • 170 pcs • ~2h build',
    categories: ['Christmas Miniature Houses', 'Gifts Under $35', 'Rolife & Rowood'],
    badge: '🍬 PRIORITY #2 • UNDER $35 GIFT',
    priceNote: 'Ref: $29.99 • Check live price',
    timingNote: 'Great budget gift; verify delivery estimate',
    blurb: 'Colorful winter candy stall miniature with lollipops, sweet treats, and cozy LED lights.',
    imageUrl: LINKS.ds043Image,
    rolifeUrl: LINKS.ds043Rolife,
    amazonUrl: LINKS.ds043Amazon,
  },
  {
    id: 'ams01',
    brand: 'Rolife',
    name: 'Christmas Melody Tree',
    sku: 'AMS01 • 319 pcs • Music Box',
    categories: ['Christmas Music Boxes', 'Christmas Decorations', 'Premium Christmas Gifts', 'Rolife & Rowood'],
    badge: '🎶 PRIORITY #3 • MUSICAL TREE',
    priceNote: 'Ref: $64.99 • Check live price',
    timingNote: 'Holiday centerpiece; check delivery window',
    blurb: 'Rotating 3D wooden Christmas tree music box with holiday melodies and festive lighting.',
    imageUrl: LINKS.ams01Image,
    rolifeUrl: LINKS.ams01Rolife,
    amazonUrl: LINKS.ams01Amazon,
  },
  {
    id: 'dp006',
    brand: 'Rolife',
    name: "Santa's Toy Shop",
    sku: 'DP006 • 3D Wooden Puzzle',
    categories: ['Christmas Wooden Puzzles', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '🧸 PRIORITY #4 • WOODEN PUZZLE',
    priceNote: 'From $39.99 • Check live price',
    timingNote: 'Holiday & Q5 gift pick; check shipping',
    blurb: '3D wooden toyshop puzzle expanding your holiday catalogue beyond standard room boxes.',
    imageUrl: LINKS.dp006Image,
    rolifeUrl: LINKS.dp006Rolife,
    amazonUrl: LINKS.dp006Amazon,
  },
  {
    id: 'dp005',
    brand: 'Rolife',
    name: 'Christmas Eve Party',
    sku: 'DP005 • 3D Wooden Puzzle',
    categories: ['Christmas Wooden Puzzles', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '🎉 PRIORITY #5 • FESTIVE PUZZLE',
    priceNote: 'From $39.99 • Check live price',
    timingNote: 'Holiday & Q5 project; verify shipping',
    blurb: 'Festive Christmas Eve celebration 3D wooden puzzle kit for seasonal builders.',
    imageUrl: LINKS.dp005Image,
    rolifeUrl: LINKS.dp005Rolife,
    amazonUrl: LINKS.dp005Amazon,
  },
  {
    id: 'tw05h',
    brand: 'Rowood',
    name: 'Everglow Christmas Tree',
    sku: 'TW05H • 3D Wooden Decor',
    categories: ['Christmas Decorations', 'Christmas Wooden Puzzles', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '✨ PRIORITY #6 • GLOWING TREE',
    priceNote: 'Ref: $44.99 • Check live price',
    timingNote: 'Seasonal decor; check delivery window',
    blurb: 'Illuminated wooden Christmas tree decoration that blends holiday warmth with wooden craft.',
    imageUrl: LINKS.tw05hImage,
    rolifeUrl: LINKS.tw05hRolife,
    amazonUrl: LINKS.tw05hAmazon,
  },
  {
    id: 'amb01',
    brand: 'ROKR',
    name: "Angel's Christmas Pyramid",
    sku: 'AMB01 • Holiday Display',
    categories: ['Premium Christmas Gifts', 'Christmas Decorations', 'Christmas Wooden Puzzles', 'ROKR & CUTEBEE'],
    badge: '👼 PRIORITY #7 • PREMIUM PYRAMID',
    priceNote: 'Ref: $63.99 • Check live price',
    timingNote: 'Check Amazon delivery speed for Dec 25',
    blurb: 'Rotating holiday pyramid centerpiece for buyers seeking a standout seasonal display.',
    imageUrl: LINKS.amb01Image,
    amazonUrl: LINKS.amb01Amazon,
  },
  {
    id: 'cutebee-cgc',
    brand: 'CUTEBEE',
    name: 'Christmas Gingerbread Cottage',
    sku: '249 pcs • LED Lighting',
    categories: ['Christmas Miniature Houses', 'Gifts Under $50', 'ROKR & CUTEBEE'],
    badge: '🏠 PRIORITY #8 • GINGERBREAD COTTAGE',
    priceNote: 'Ref: $39.99 • Check live price',
    timingNote: 'Check Amazon delivery speed for Dec 25',
    blurb: 'Cozy 249-piece Christmas gingerbread cottage kit with LED lighting as a brand alternative.',
    imageUrl: LINKS.cutebeeCgcImage,
    amazonUrl: LINKS.cutebeeCgcAmazon,
  },
  {
    id: 'cutebee-snp',
    brand: 'CUTEBEE',
    name: 'Snowy Night Post',
    sku: '283 pcs • LED Lighting',
    categories: ['Christmas Miniature Houses', 'Gifts Under $50', 'ROKR & CUTEBEE'],
    badge: '❄️ PRIORITY #9 • SNOWY POST',
    priceNote: 'Ref: $39.99 • Check live price',
    timingNote: 'Check Amazon delivery speed for Dec 25',
    blurb: 'Mid-priced 283-piece snowy winter post office miniature house with warm LED illumination.',
    imageUrl: LINKS.cutebeeSnpImage,
    amazonUrl: LINKS.cutebeeSnpAmazon,
  },
  {
    id: 'cutebee-nda',
    brand: 'CUTEBEE',
    name: "The Nutcracker's Dreamscape Adventure",
    sku: 'Christmas Miniature Theatre',
    categories: ['Premium Christmas Gifts', 'ROKR & CUTEBEE'],
    badge: '🎭 PRIORITY #10 • NUTCRACKER THEATRE',
    priceNote: 'Ref: $64.99 • Check live price',
    timingNote: 'Premium gift; check Amazon delivery speed',
    blurb: 'Christmas-themed miniature theatre scene designed for collectors and holiday gift-givers.',
    imageUrl: LINKS.cutebeeNdaImage,
    amazonUrl: LINKS.cutebeeNdaAmazon,
  },

  // --- EXISTING CORE CATALOGUE ITEMS ---
  {
    id: 'tgb26',
    brand: 'Rolife',
    name: 'Rolife Caroling Cathedral Book Nook',
    sku: 'TGB26 • 503 pcs',
    categories: ['Christmas Book Nooks', 'Rolife & Rowood'],
    badge: '🎄 CATHEDRAL BOOK NOOK',
    priceNote: 'Ref: $58.99 • Check live price',
    timingNote: 'Holiday & Q5 bookshelf display',
    blurb: 'Festive Gothic cathedral book nook with stained-glass accents and warm LEDs.',
    imageUrl: LINKS.carolingCathedralImage,
    reviewSlug: '/blog/rolife-caroling-cathedral-tgb26-review',
    rolifeUrl: LINKS.carolingCathedralRolife,
  },
  {
    id: 'dg187',
    brand: 'Rolife',
    name: 'Rolife Polaris Post Miniature House',
    sku: 'DG187 • 434 pcs',
    categories: ['Christmas Miniature Houses', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '🎅 SANTA VILLAGE PICK',
    priceNote: 'Ref: $49.99 • Check live price',
    timingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'North Pole post office miniature build with dual store options.',
    imageUrl: LINKS.polarisPostImage,
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    rolifeUrl: LINKS.polarisPostRolife,
    amazonUrl: LINKS.polarisPostAmazon,
  },
  {
    id: 'tgb13',
    brand: 'Rolife',
    name: 'Rolife Street Scene Book Nook',
    sku: 'TGB13 • Book Nook',
    categories: ['Christmas Book Nooks', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '📚 STREET NOOK PICK',
    priceNote: 'Ref: $49.99 • Check live price',
    timingNote: 'Rolife Official Store',
    blurb: 'Miniature street-alley bookshelf insert with warm lighting.',
    imageUrl: LINKS.streetSceneImage,
    rolifeUrl: LINKS.streetSceneRolife,
  },
  {
    id: 'ams03',
    brand: 'Rolife',
    name: 'Rolife Fireside Music Night',
    sku: 'AMS03 • Music Box',
    categories: ['Christmas Music Boxes', 'Gifts Under $35', 'Rolife & Rowood'],
    badge: '🕯️ UNDER $35 MUSIC BOX',
    priceNote: 'Ref: $32.99 • Check live price',
    timingNote: 'Rolife Official Store',
    blurb: 'Cozy holiday fireplace diorama paired with a wind-up music box.',
    imageUrl: LINKS.firesideMusicImage,
    rolifeUrl: LINKS.firesideMusicRolife,
  },
  {
    id: 'dg189',
    brand: 'Rolife',
    name: "Rolife Teddy's Toy Shop",
    sku: 'DG189 • 335 pcs',
    categories: ['Christmas Miniature Houses', 'Gifts Under $50', 'Rolife & Rowood'],
    badge: '🎁 TOYSHOP GIFT PICK',
    priceNote: 'Ref: $49.99 • Check live price',
    timingNote: 'Rolife Direct or Amazon Prime',
    blurb: 'European-style vintage toy shop with Type-C lighting.',
    imageUrl: LINKS.teddysToyShopImage,
    rolifeUrl: LINKS.teddysToyShopRolife,
    amazonUrl: LINKS.teddysToyShopAmazon,
  },
  {
    id: 'lcb01',
    brand: 'ROKR',
    name: 'ROKR Christmas Cuckoo Clock',
    sku: 'LCB01 • 293 pcs',
    categories: ['Premium Christmas Gifts', 'Christmas Wooden Puzzles', 'ROKR & CUTEBEE'],
    badge: '🔔 MECHANICAL HOLIDAY CLOCK',
    priceNote: 'Ref: $67.99 • Check live price',
    timingNote: 'Check Amazon delivery window',
    blurb: 'Working quartz clock with hourly cuckoo call, gliding Santa sleigh, and warm LEDs.',
    imageUrl: LINKS.cuckooClockImage,
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
    amazonUrl: LINKS.cuckooClockAmazon,
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Christmas Miniature Houses',
  'Christmas Wooden Puzzles',
  'Christmas Music Boxes',
  'Christmas Decorations',
  'Christmas Book Nooks',
  'Gifts Under $35',
  'Gifts Under $50',
  'Premium Christmas Gifts',
  'Rolife & Rowood',
  'ROKR & CUTEBEE',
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
              Rescue Handbook ({EVENT_CONFIG.handbookPrice})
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
            As an Amazon Associate I earn from qualifying purchases. CraftsAndKits also participates in affiliate programmes including Rolife; prices, stock, and delivery windows change frequently—always verify live details at checkout.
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
                  placeholder="Search kits, SKUs, or categories (e.g., Gingerbread, Candy Stand, Melody Tree, Toy Shop)..."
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
                    {/* PRODUCT PHOTOGRAPH */}
                    <div className="mb-4 h-48 w-full rounded-2xl overflow-hidden bg-emerald-950/90 border border-amber-400/30 flex items-center justify-center">
                      {deal.imageUrl ? (
                        <img
                          src={deal.imageUrl}
                          alt={`${deal.name} (${deal.brand})`}
                          loading="lazy"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="text-center px-4 text-xs text-emerald-200/75">
                          <div className="text-2xl mb-1" aria-hidden="true">🎄</div>
                          <div className="font-bold text-amber-200">{deal.name}</div>
                          <div>Photo pending • Click store link to view</div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-400 text-emerald-950">
                        {deal.badge}
                      </span>
                      <span className="text-xs font-bold text-emerald-300 text-right">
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
                        {deal.timingNote} • {EVENT_CONFIG.verifiedLabel}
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

        {/* SECTION 3: TOOLKIT CROSS-SELL & CHRISTMAS GUIDE BANNER */}
        <section
          aria-labelledby="guide-cta-heading"
          className="rounded-3xl bg-gradient-to-r from-rose-900 via-emerald-950 to-emerald-900 text-white p-7 sm:p-10 shadow-2xl border-4 border-amber-400/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-amber-300 text-emerald-950 px-3 py-1 rounded-full mb-3">
              🛠️ PAIR YOUR KIT WITH ESSENTIAL TOOLS
            </span>
            <h2 id="guide-cta-heading" className="text-2xl sm:text-3xl font-black text-amber-100">
              Building your first miniature house? Get the essential tools you need.
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base mt-2 leading-relaxed">
              {EVENT_CONFIG.guideCtaText}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/toolkit"
              className="text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-black py-4 px-6 rounded-2xl shadow-lg transition-transform hover:scale-105 text-sm"
            >
              Explore the Miniature Toolkit →
            </Link>
            <Link
              href={EVENT_CONFIG.guideHref}
              className="text-center bg-emerald-900 hover:bg-emerald-800 border border-amber-300/40 text-amber-100 font-bold py-4 px-5 rounded-2xl text-sm transition-colors"
            >
              {EVENT_CONFIG.guideCtaButton}
            </Link>
          </div>
        </section>

        {/* SECTION 4: RESCUE HANDBOOK COMPANION */}
        <section
          id="rescue-handbook"
          aria-labelledby="handbook-heading"
          className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 border-2 border-amber-400/70 p-7 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-rose-600 text-white px-3 py-1 rounded-full mb-3">
              📖 KIT BUILD COMPANION • {EVENT_CONFIG.handbookPrice}
            </span>
            <h2 id="handbook-heading" className="text-2xl sm:text-3xl font-black text-amber-100">
              The Miniature Maker&apos;s Rescue Handbook (Illustrated Edition v2 — {EVENT_CONFIG.handbookPrice})
            </h2>
            <p className="text-emerald-100/90 text-sm sm:text-base mt-2 leading-relaxed">
              Gifting or opening a miniature kit this holiday season? Pair your build for {EVENT_CONFIG.handbookPrice} with 25 numbered workshop fixes, a pre-build checklist, safe glue notes, and scale charts.
            </p>
          </div>

          <a
            href={LINKS.gumroadSale}
            target="_blank"
            rel="noopener"
            className="shrink-0 bg-rose-600 hover:bg-rose-500 text-white font-black py-4 px-7 rounded-2xl shadow-xl transition-transform hover:scale-105 text-sm"
          >
            Get the Rescue Handbook ({EVENT_CONFIG.handbookPrice}) 🎁 ↗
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
            <a
              href={LINKS.gumroadSale}
              target="_blank"
              rel="noopener"
              className="hover:text-amber-300 transition-colors"
            >
              Rescue Handbook ({EVENT_CONFIG.handbookPrice})
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
