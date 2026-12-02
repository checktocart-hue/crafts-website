'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

// =========================================================================
// 1. SEASONAL EVENT SETTINGS
// =========================================================================
const EVENT_CONFIG = {
  badgeText: '🎄 2026 Christmas Garden & Gift Box Village',
  heroTitle: 'Christmas Miniature Kits & Holiday Garden Deals',
  heroSubtitle:
    'Step into our glowing Christmas garden! Unwrap festive book nooks, winter village sets, mechanical builds, and gift picks across Rolife, ROKR, Cutebee, MiniCity, and Amazon.',
  countdownTargetIso: '',
  countdownLabel: 'Christmas Gifting Showcase:',
  primaryCtaLabel: 'Explore Rolife Christmas Sale 🎄 ↗',
  secondaryCtaLabel: 'Unwrap Garden Gift Boxes ↓',
  gridHeading: '🎁 Christmas Garden Gift Box Collection',
  gridSubheading:
    'Curated holiday builds and bookshelf scenes styled as Christmas gift boxes. Search by kit, brand, or SKU—or filter by holiday angle.',
  guideNavLabel: 'Christmas Hub Guide',
  guideHref: '/blog/christmas-miniature-kits',
  guideCtaTitle: 'Planning a Christmas shelf or picking the right kit?',
  guideCtaText:
    'Read our complete Christmas Miniature Kits 2026 Guide for hands-on build notes, shelf layout rules, and beginner gift advice.',
  guideCtaButton: 'Read the Christmas Guide →',
};

// =========================================================================
// 2. MASTER AFFILIATE LINKS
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
// 3. CHRISTMAS PROMO GIFT BOXES
// =========================================================================
interface PromoCode {
  id: string;
  brand: string;
  badge: string;
  headline: string;
  details: string;
  code: string;
  ctaLabel: string;
  url: string;
  highlight?: boolean;
}

const PROMO_CODES: PromoCode[] = [
  {
    id: 'xmas-garden',
    brand: 'Rolife Christmas Sale',
    badge: '🎄 DECEMBER HOLIDAY BOX',
    headline: 'Holiday Kits & Seasonal Village Sets',
    details:
      'Explore festive book nooks, Christmas village pieces, and seasonal bundle offers directly on Rolife’s Christmas sale page.',
    code: 'CHRISTMAS2026',
    ctaLabel: 'Unwrap Rolife Sale 🎄 ↗',
    url: LINKS.rolifeStoreHome,
    highlight: true,
  },
  {
    id: 'xmas-bundles',
    brand: 'Rolife Multi-Kit Gifting',
    badge: '🎁 BUNDLE GIFT BOX',
    headline: 'Super Creator & Trio Sets',
    details:
      'Pair stackable rooms, winter village kits, or cozy music boxes for holiday gifting—always compare final cart totals against official list prices.',
    code: 'HOLIDAYGIFT',
    ctaLabel: 'Unwrap Super Creator Sets 🎁 ↗',
    url: LINKS.superCreatorRolife,
    highlight: false,
  },
];

// =========================================================================
// 4. EXPANDED CATEGORIES & BRAND DEALS CATALOG
// =========================================================================
type Category =
  | 'All'
  | 'Christmas Nooks & Houses'
  | 'Music & Mechanical'
  | 'Stocking & Quick Builds'
  | 'Rolife'
  | 'ROKR'
  | 'Cutebee & MiniCity'
  | 'Hands Craft & Greenleaf'
  | 'Hobby Tools';

type GiftAngle = 'all' | 'amazon' | 'tested';

interface DealItem {
  id: string;
  brand: string;
  name: string;
  sku: string;
  categories: Exclude<Category, 'All'>[];
  badge: string;
  regularPrice?: string;
  dealPrice: string;
  codeToUse?: string;
  isFlashDeal?: boolean;
  blurb: string;
  reviewSlug?: string;
  rolifeUrl?: string;
  amazonUrl?: string;
}

const FEATURED_DEALS: DealItem[] = [
  // --- CORE BENCHMARK & FLAGSHIP CHRISTMAS PICKS ---
  {
    id: 'tgb26',
    brand: 'Rolife',
    name: 'Rolife Caroling Cathedral Book Nook',
    sku: 'TGB26 • 503 pcs • BUILT',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🎄 CHRISTMAS CENTERPIECE',
    regularPrice: '$58.99',
    dealPrice: 'Check Store Price',
    blurb: 'Festive Gothic cathedral book nook with stained-glass accents, pews, holiday trees, and warm LEDs.',
    reviewSlug: '/blog/rolife-caroling-cathedral-tgb26-review',
    rolifeUrl: LINKS.carolingCathedralRolife,
  },
  {
    id: 'dg187',
    brand: 'Rolife',
    name: 'Rolife Polaris Post Miniature House',
    sku: 'DG187 • 434 pcs • BUILT',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🎅 SANTA VILLAGE PICK',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'Festive North Pole post office miniature build—compare Rolife direct listing vs. Amazon Prime.',
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    rolifeUrl: LINKS.polarisPostRolife,
    amazonUrl: LINKS.polarisPostAmazon,
  },
  {
    id: 'lcb01',
    brand: 'ROKR',
    name: 'ROKR Christmas Cuckoo Clock',
    sku: 'LCB01 • 293 pcs • BUILT',
    categories: ['Music & Mechanical', 'ROKR'],
    badge: '🔔 MOTION & MUSIC PICK',
    regularPrice: '$67.99',
    dealPrice: 'Check Amazon',
    blurb: 'Working quartz clock with hourly cuckoo call, gliding Santa sleigh, holiday melody, and warm LEDs.',
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
    amazonUrl: LINKS.cuckooClockAmazon,
  },
  {
    id: 'ams03',
    brand: 'Rolife',
    name: 'Rolife Fireside Music Night',
    sku: 'AMS03 • DIY Music Box',
    categories: ['Music & Mechanical', 'Stocking & Quick Builds', 'Rolife'],
    badge: '🕯️ FIRESIDE MUSIC BOX',
    regularPrice: '$32.99',
    dealPrice: 'Check Store Price',
    blurb: 'Cozy holiday fireplace diorama paired with a wind-up music box for a warm seasonal gift.',
    rolifeUrl: LINKS.firesideMusicRolife,
  },

  // --- SCOUTED CHRISTMAS BOOK NOOKS & HOLIDAY HOUSES ---
  {
    id: 'tgc07',
    brand: 'Rolife',
    name: 'Rolife Christmas Indoor Scene Book Nook',
    sku: 'TGC07 • 206 pcs • ~3 hrs',
    categories: ['Christmas Nooks & Houses', 'Stocking & Quick Builds', 'Rolife'],
    badge: '🎄 HOLIDAY LIVING ROOM NOOK',
    regularPrice: '$39.99',
    dealPrice: 'Check Store Price',
    blurb: 'Cozy holiday room nook with touch-activated LEDs and a snowy window scene outside.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'tgc06',
    brand: 'Rolife',
    name: 'Rolife Christmas Street Book Nook',
    sku: 'TGC06 • Holiday Street Insert',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '❄️ FESTIVE STREET NOOK',
    dealPrice: 'Check Store Price',
    blurb: 'Holiday street-scene bookshelf insert with warm seasonal lighting and festive shop details.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'ds059',
    brand: 'Rolife',
    name: 'Rolife Reindeer Express',
    sku: 'DS059 • Santa Delivery Village',
    categories: ['Christmas Nooks & Houses', 'Stocking & Quick Builds', 'Rolife'],
    badge: '🦌 SLEIGH DELIVERY PICK',
    dealPrice: 'Check Store Price',
    blurb: 'Beginner-friendly holiday sleigh delivery kit that pairs with Polaris Post for a village display.',
    amazonUrl: LINKS.holidayBundleAmazon,
  },
  {
    id: 'dp006',
    brand: 'Rolife',
    name: "Rolife Santa's Toy Shop",
    sku: 'DP006 • Santa Delivery Village',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🧸 TOY WORKSHOP PICK',
    dealPrice: 'Check Store Price',
    blurb: 'Festive toy-making room box designed to sit alongside Polaris Post and Reindeer Express.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'xmas-eve-89',
    brand: 'Robotime',
    name: 'Robotime Twinkling Christmas Eve',
    sku: '89 pcs • ~1 hr Quick Build',
    categories: ['Christmas Nooks & Houses', 'Stocking & Quick Builds', 'Rolife'],
    badge: '⚡ 1-HOUR HOLIDAY BUILD',
    dealPrice: 'Check Store Price',
    blurb: 'Fast, approachable holiday miniature build ideal for first-time builders or stocking gifting.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'cutebee-snowy-post',
    brand: 'Cutebee',
    name: 'Cutebee Christmas Book Nook (Snowy Night Post)',
    sku: 'Holiday Post Nook',
    categories: ['Christmas Nooks & Houses', 'Cutebee & MiniCity'],
    badge: '❄️ SNOWY POST NOOK',
    dealPrice: 'Check Amazon',
    blurb: 'Snowy winter post office bookshelf insert with warm LEDs; bring 2 AAA batteries and craft glue.',
    amazonUrl: '',
  },
  {
    id: 'cutebee-gingerbread',
    brand: 'Cutebee',
    name: 'Cutebee Christmas Gingerbread Cottage',
    sku: '249 pcs • ~4–5 hrs',
    categories: ['Christmas Nooks & Houses', 'Cutebee & MiniCity'],
    badge: ' gingerbread COTTAGE',
    dealPrice: 'Check Amazon',
    blurb: 'Sweet holiday gingerbread house miniature kit with warm festive detailing.',
    amazonUrl: '',
  },
  {
    id: 'roroom-chalet',
    brand: 'Roroom',
    name: 'Roroom Winter Holiday Chalet',
    sku: 'With LED & Dust Cover',
    categories: ['Christmas Nooks & Houses'],
    badge: '🏔️ ALPINE CHALET PICK',
    dealPrice: 'Check Amazon',
    blurb: 'Cozy winter chalet miniature house that includes LED lighting and a protective dust cover.',
    amazonUrl: '',
  },
  {
    id: 'sunnino-lodge',
    brand: 'Sunnino',
    name: 'Sunnino Snowy Christmas Lodge',
    sku: '763 pcs • Detailed Build',
    categories: ['Christmas Nooks & Houses'],
    badge: '🌲 HIGH-DETAIL LODGE',
    dealPrice: 'Check Amazon',
    blurb: 'Larger 763-piece snowy lodge build for builders who want a fuller holiday project.',
    amazonUrl: '',
  },

  // --- SCOUTED MUSICAL, MECHANICAL & STOCKING PICKS ---
  {
    id: 'amb01',
    brand: 'ROKR',
    name: "ROKR Angel's Christmas Pyramid",
    sku: 'AMB01 • Holiday 3D Puzzle',
    categories: ['Music & Mechanical', 'ROKR'],
    badge: '👼 CHRISTMAS PYRAMID',
    regularPrice: '$63.99',
    dealPrice: 'Check Store Price',
    blurb: 'Classic spinning holiday pyramid centerpiece in wooden 3D puzzle form.',
    amazonUrl: '',
  },
  {
    id: 'mcd05',
    brand: 'ROKR',
    name: 'ROKR Santa on Sleigh',
    sku: 'MCD05 • Balance 3D Puzzle',
    categories: ['Music & Mechanical', 'Stocking & Quick Builds', 'ROKR'],
    badge: '🎁 UNDER $25 STOCKING PICK',
    regularPrice: '$21.99',
    dealPrice: 'Check Store Price',
    blurb: 'Playful balancing Santa sleigh wooden puzzle—great budget gift or stocking stuffer.',
    amazonUrl: '',
  },
  {
    id: 'mcd06',
    brand: 'ROKR',
    name: 'ROKR Santa on Skis',
    sku: 'MCD06 • Balance 3D Puzzle',
    categories: ['Music & Mechanical', 'Stocking & Quick Builds', 'ROKR'],
    badge: '🎿 UNDER $25 STOCKING PICK',
    regularPrice: '$21.99',
    dealPrice: 'Check Store Price',
    blurb: 'Compact skiing Santa balancing puzzle at an easy stocking-stuffer price point.',
    amazonUrl: '',
  },
  {
    id: 'rolife-xmas-tree-music',
    brand: 'Rolife',
    name: 'Rolife Musical Christmas Tree',
    sku: 'Festive Music Box',
    categories: ['Music & Mechanical', 'Stocking & Quick Builds', 'Rolife'],
    badge: '🎶 HOLIDAY MUSIC BOX',
    dealPrice: 'Check Store Price',
    blurb: 'Musical Christmas tree build that adds holiday sound and seasonal spirit to a desk or shelf.',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'nutcracker-music-box',
    brand: 'Cutebee',
    name: "Cutebee The Nutcracker's Dreamscape Adventure",
    sku: 'Holiday Music Box',
    categories: ['Music & Mechanical', 'Cutebee & MiniCity'],
    badge: '🩰 NUTCRACKER GIFT BOX',
    dealPrice: 'Check Amazon',
    blurb: 'Nutcracker-themed miniature music box scene tailored to classic Christmas gifting.',
    amazonUrl: '',
  },

  // --- EXISTING EVERGREEN / GARDEN / TOOL PICKS ---
  {
    id: 'tgb13',
    brand: 'Rolife',
    name: 'Rolife Street Scene Book Nook',
    sku: 'TGB13 • Holiday Street Nook',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🎄 FESTIVE STREET BOX',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Charming miniature street-alley bookshelf insert with warm lighting for cozy winter shelf displays.',
    rolifeUrl: LINKS.streetSceneRolife,
  },
  {
    id: 'dw022',
    brand: 'Rolife',
    name: 'Rolife Night Out Food Stall',
    sku: 'DW022 • Super Creator',
    categories: ['Rolife'],
    badge: '✨ MARKET STALL BOX',
    regularPrice: '$43.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Snap-together Super Creator late-night food stall—great for adding lively street energy.',
    rolifeUrl: LINKS.nightOutStallRolife,
  },
  {
    id: 'dg177',
    brand: 'Rolife',
    name: "Rolife Cookii Bunny's Cookie Shop",
    sku: 'DG177 • Holiday Bakery',
    categories: ['Stocking & Quick Builds', 'Rolife'],
    badge: '🍪 BAKERY GIFT BOX',
    regularPrice: '$33.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Compact, beginner-friendly miniature cookie shop room box with warm seasonal charm.',
    rolifeUrl: LINKS.cookiiBunnyRolife,
  },
  {
    id: 'dg189',
    brand: 'Rolife',
    name: "Rolife Teddy's Toy Shop",
    sku: 'DG189 • 335 pcs • Type-C',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🎁 TOYSHOP GIFT BOX',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'European-style vintage toy shop (~6-hour build) with Type-C lighting. Available direct or via Amazon.',
    rolifeUrl: LINKS.teddysToyShopRolife,
    amazonUrl: LINKS.teddysToyShopAmazon,
  },
  {
    id: 'dg188',
    brand: 'Rolife',
    name: 'Rolife Floral Perfume Shop',
    sku: 'DG188 • 347 pcs • Type-C',
    categories: ['Rolife'],
    badge: '🌸 GARDEN BOUTIQUE BOX',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'Parisian fragrance boutique (~6-hour build) with glowing garden-inspired display shelves.',
    rolifeUrl: LINKS.floralPerfumeRolife,
    amazonUrl: LINKS.floralPerfumeAmazon,
  },
  {
    id: 'tgb01',
    brand: 'Rolife',
    name: 'Rolife Sakura Densya Book Nook',
    sku: 'TGB01 • Reader Favorite',
    categories: ['Rolife'],
    badge: '🌺 CHERRY BLOSSOM BOX',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'Iconic cherry-blossom tram book nook with touch-switch warm LED lighting for year-round display.',
    reviewSlug: '/blog/robotime-sakura-densya-review',
    rolifeUrl: LINKS.sakuraDensyaRolife,
    amazonUrl: LINKS.sakuraDensyaAmazon,
  },
  {
    id: 'dg181',
    brand: 'Rolife',
    name: 'Rolife A-Frame Cabin',
    sku: 'DG181 • Snap-Fit Build',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🌲 WOODLAND CABIN BOX',
    dealPrice: 'Check Store Price',
    blurb: 'Cozy woodland A-frame cabin designed for clean snap-fit assembly with warm winter cabin vibes.',
    rolifeUrl: LINKS.aFrameCabinRolife,
    amazonUrl: LINKS.aFrameCabinAmazon,
  },
  {
    id: 'dg102',
    brand: 'Rolife',
    name: "Rolife Sam's Study Miniature Library",
    sku: 'DG102 • Classic Study',
    categories: ['Rolife'],
    badge: '📚 MINI LIBRARY BOX',
    dealPrice: 'Check Store Price',
    blurb: 'Classic miniature study packed with tiny books and warm lamps for quiet holiday evenings.',
    rolifeUrl: LINKS.samsStudyRolife,
    amazonUrl: LINKS.samsStudyAmazon,
  },
  {
    id: 'dg104',
    brand: 'Rolife',
    name: "Rolife Cathy's Flower House",
    sku: 'DG104 • Greenhouse',
    categories: ['Hands Craft & Greenleaf', 'Rolife'],
    badge: '🌿 GREENHOUSE GARDEN BOX',
    dealPrice: 'Check Store Price',
    blurb: 'Glass-style miniature greenhouse filled with potted plants, flowers, and garden details.',
    rolifeUrl: LINKS.cathysFlowerRolife,
    amazonUrl: LINKS.cathysFlowerAmazon,
  },
  {
    id: 'dg155',
    brand: 'Rolife',
    name: "Rolife Kiki's Magic Emporium",
    sku: 'DG155 • Classic Shop',
    categories: ['Rolife'],
    badge: '✨ MAGICAL GIFT IDEA',
    dealPrice: 'Check Store Price',
    blurb: 'Whimsical shop filled with glowing bottles, lanterns, and detailed shelves.',
    rolifeUrl: LINKS.kikisEmporiumRolife,
  },
  {
    id: 'super-creator',
    brand: 'Rolife',
    name: 'Rolife Super Creator Multi-Kit Sets',
    sku: 'Stackable Snap-Fit Rooms',
    categories: ['Rolife'],
    badge: '🎁 MULTI-GIFT BUNDLE',
    dealPrice: 'Check Store Price',
    blurb: 'Combine stackable Super Creator rooms for siblings, couples, or a connected miniature row.',
    rolifeUrl: LINKS.superCreatorRolife,
  },
  {
    id: 'dg109',
    brand: 'Rolife',
    name: "Rolife Simon's Coffee",
    sku: 'DG109 • Amazon Pick',
    categories: ['Rolife'],
    badge: '☕ WARM CAFÉ GIFT',
    dealPrice: 'Check Amazon',
    blurb: 'Inviting coffee shop room box with warm interior lighting and café details.',
    amazonUrl: LINKS.simonsCoffeeAmazon,
  },
  {
    id: 'bundle-xmas',
    brand: 'Rolife',
    name: 'Reindeer Express + Polaris Post Bundle',
    sku: 'DS059 + DG187 • 2-Kit Set',
    categories: ['Christmas Nooks & Houses', 'Rolife'],
    badge: '🎄 SANTA VILLAGE PAIR',
    dealPrice: 'Check Amazon',
    blurb: 'Festive holiday pair for building a connected Christmas delivery display.',
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    amazonUrl: LINKS.holidayBundleAmazon,
  },
  {
    id: 'tgb18',
    brand: 'Rolife',
    name: 'Rolife Sunset Isle Book Nook',
    sku: 'TGB18 • 246 pcs • BUILT',
    categories: ['Rolife'],
    badge: '🌅 YEAR-ROUND DISPLAY',
    dealPrice: 'Check Store Price',
    blurb: 'Warm coastal book nook with touch LEDs that stays up cleanly after the holiday season ends.',
    reviewSlug: '/blog/rolife-sunset-isle-tgb18-review',
    rolifeUrl: LINKS.rolifeStoreHome,
  },
  {
    id: 'mgp01',
    brand: 'ROKR',
    name: 'ROKR Dinosaur Lab Pinball',
    sku: 'MGP01 • Mechanical',
    categories: ['Music & Mechanical', 'ROKR'],
    badge: '⚙️ INTERACTIVE GIFT',
    dealPrice: 'Check Amazon',
    blurb: 'Playable tabletop wooden pinball build with mechanical action and lights.',
    amazonUrl: LINKS.dinosaurPinballAmazon,
  },
  {
    id: 'minicity-lib',
    brand: 'MiniCity',
    name: 'MiniCity Beyond Library Book Nook',
    sku: 'Amazon Bestseller',
    categories: ['Cutebee & MiniCity'],
    badge: '📚 SHELF CLASSIC',
    dealPrice: 'Check Amazon',
    blurb: 'Detailed library book nook insert with dust cover and warm LED lighting.',
    reviewSlug: '/blog/minicity-library-book-nook-review',
    amazonUrl: LINKS.minicityLibraryAmazon,
  },
  {
    id: 'cutebee-owl',
    brand: 'Cutebee',
    name: 'Cutebee Owl Bookstore Book Nook',
    sku: 'SD02 • Cozy Build',
    categories: ['Cutebee & MiniCity'],
    badge: '🦉 COZY BOOKSTORE GIFT',
    dealPrice: 'Check Amazon',
    blurb: 'Charming vintage bookstore insert well-suited for relaxed holiday crafting.',
    amazonUrl: LINKS.cutebeeOwlAmazon,
  },
  {
    id: 'cutebee-eternal',
    brand: 'Cutebee',
    name: 'Cutebee Eternal Bookstore',
    sku: 'Book Nook Kit',
    categories: ['Cutebee & MiniCity'],
    badge: '📖 WARM LITERARY PICK',
    dealPrice: 'Check Amazon',
    blurb: 'Multi-tier wooden bookshop insert with warm lighting for bookshelf displays.',
    amazonUrl: LINKS.cutebeeEternalAmazon,
  },
  {
    id: 'hc-flower',
    brand: 'Hands Craft',
    name: 'Hands Craft Flower Shop Book Nook',
    sku: 'Floral Book Nook',
    categories: ['Hands Craft & Greenleaf'],
    badge: '🌷 GARDEN FLORAL PICK',
    dealPrice: 'Check Amazon',
    blurb: 'Bright floral shop bookshelf insert bringing cheerful garden color to winter shelves.',
    amazonUrl: LINKS.handsCraftFlowerAmazon,
  },
  {
    id: 'hc-garden',
    brand: 'Hands Craft',
    name: 'Hands Craft Secret Garden',
    sku: 'Miniature Kit',
    categories: ['Hands Craft & Greenleaf'],
    badge: '🌿 SECRET GARDEN PICK',
    dealPrice: 'Check Amazon',
    blurb: 'Lush botanical garden miniature scene with foliage, trellises, and seating.',
    amazonUrl: LINKS.handsCraftGardenAmazon,
  },
  {
    id: 'greenleaf-harrison',
    brand: 'Greenleaf',
    name: 'Greenleaf Harrison Dollhouse Kit',
    sku: '1:12 Traditional Shell',
    categories: ['Hands Craft & Greenleaf'],
    badge: '🏡 LARGE PROJECT GIFT',
    dealPrice: 'Check Amazon',
    blurb: 'Classic 1:12 wooden dollhouse shell for custom holiday or winter decorating.',
    amazonUrl: LINKS.greenleafHarrisonAmazon,
  },
  {
    id: 'godhand-spn120',
    brand: 'GodHand',
    name: 'GodHand SPN-120 Ultimate Nipper',
    sku: 'Precision Flush Cutter',
    categories: ['Stocking & Quick Builds', 'Hobby Tools'],
    badge: '✂️ STOCKING TOOL BOX',
    dealPrice: 'Check Amazon',
    blurb: 'Single-blade precision nippers for clean part removal without stressing delicate tabs.',
    reviewSlug: '/blog/godhand-vs-dspiae-the-real-nipper-comparison',
    amazonUrl: LINKS.godHandNipperAmazon,
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Christmas Nooks & Houses',
  'Music & Mechanical',
  'Stocking & Quick Builds',
  'Rolife',
  'ROKR',
  'Cutebee & MiniCity',
  'Hands Craft & Greenleaf',
  'Hobby Tools',
];

export default function DealsClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [giftAngle, setGiftAngle] = useState<GiftAngle>('all');

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = code;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const filteredDeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return FEATURED_DEALS.filter((deal) => {
      const matchesCategory =
        activeCategory === 'All' || deal.categories.includes(activeCategory);

      const matchesAngle =
        giftAngle === 'all' ||
        (giftAngle === 'amazon' && Boolean(deal.amazonUrl && deal.amazonUrl.trim() !== '')) ||
        (giftAngle === 'tested' && Boolean(deal.reviewSlug));

      const matchesSearch =
        !q ||
        deal.name.toLowerCase().includes(q) ||
        deal.brand.toLowerCase().includes(q) ||
        deal.sku.toLowerCase().includes(q) ||
        deal.badge.toLowerCase().includes(q) ||
        deal.blurb.toLowerCase().includes(q) ||
        deal.categories.some((c) => c.toLowerCase().includes(q));

      return matchesCategory && matchesAngle && matchesSearch;
    });
  }, [activeCategory, giftAngle, searchQuery]);

  const hasActiveFilters =
    activeCategory !== 'All' || giftAngle !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setActiveCategory('All');
    setGiftAngle('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-rose-950 flex flex-col text-stone-100 relative">
      {/* BACKGROUND SPARKLE DECORATION */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-20 bg-[radial-gradient(#fef08a_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* STICKY CHRISTMAS GARDEN NAV */}
      <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-md border-b border-amber-400/30 text-emerald-50 text-xs sm:text-sm shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-amber-300 hover:text-white transition-colors inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <span aria-hidden="true">🎄</span>
            <span>CraftsAndKits.com</span>
          </Link>

          <nav aria-label="Christmas garden quick nav" className="flex items-center gap-4 sm:gap-6 font-semibold">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <Link
              href={EVENT_CONFIG.guideHref}
              className="hover:text-amber-300 transition-colors"
            >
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

      {/* HERO BANNER WITH TREES & GARDEN AMBIENCE */}
      <section className="relative overflow-hidden py-14 md:py-20 px-4 text-center border-b-4 border-amber-400/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-rose-500/20 blur-3xl"
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4 text-2xl sm:text-3xl" aria-hidden="true">
            <span className="animate-bounce">🌲</span>
            <span>🎄</span>
            <span className="text-amber-300 text-3xl font-extrabold">🎁</span>
            <span>🎄</span>
            <span className="animate-bounce">🌲</span>
          </div>

          <span className="inline-flex items-center gap-2 bg-amber-300 text-emerald-950 text-xs md:text-sm font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5 shadow-lg border border-amber-100">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
            {EVENT_CONFIG.badgeText}
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4 text-amber-100 drop-shadow-md">
            {EVENT_CONFIG.heroTitle}
          </h1>
          <p className="text-emerald-100 text-base sm:text-xl max-w-3xl mx-auto mb-8 leading-relaxed font-medium">
            {EVENT_CONFIG.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={LINKS.rolifeStoreHome}
              target="_blank"
              rel="sponsored noopener"
              className="bg-rose-600 hover:bg-rose-500 text-white font-extrabold py-4 px-8 rounded-2xl shadow-xl border-2 border-amber-300/60 transition-transform hover:scale-105 text-base"
            >
              {EVENT_CONFIG.primaryCtaLabel}
            </a>
            <a
              href="#deals-grid-heading"
              className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-4 px-8 rounded-2xl shadow-xl transition-transform hover:scale-105 text-base"
            >
              {EVENT_CONFIG.secondaryCtaLabel}
            </a>
          </div>

          <p className="text-xs text-emerald-200/80 mt-6">
            Affiliate Disclosure: As an Amazon Associate and Rolife affiliate, CraftsAndKits earns from qualifying purchases at no extra cost to you.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-20 relative z-10">
        {/* SECTION 1: PROMO CODE GIFT BOXES */}
        {PROMO_CODES.length > 0 && (
          <section aria-labelledby="codes-heading" className="mb-16">
            <h2 id="codes-heading" className="sr-only">
              Featured Christmas Gift Boxes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {PROMO_CODES.map((promo) => {
                const isCopied = copiedId === promo.id;
                return (
                  <div
                    key={promo.id}
                    className="relative rounded-3xl p-7 bg-gradient-to-br from-emerald-900 via-emerald-950 to-rose-950 shadow-2xl border-4 border-amber-400/80 flex flex-col justify-between transition-all hover:scale-[1.02]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-emerald-950 font-black text-xs px-3 py-1 rounded-full shadow border border-amber-200 flex items-center gap-1"
                    >
                      <span>🎀</span>
                      <span>CHRISTMAS GIFT BOX</span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mt-2 mb-3">
                        <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-rose-600 text-white shadow-sm">
                          {promo.badge}
                        </span>
                        <span className="text-xl" aria-hidden="true">🎄</span>
                      </div>
                      <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        {promo.brand}
                      </p>
                      <h3 className="text-2xl font-black text-white mt-1 mb-2">
                        {promo.headline}
                      </h3>
                      <p className="text-sm text-emerald-100/90 leading-relaxed mb-6">
                        {promo.details}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 bg-emerald-950/90 border-2 border-dashed border-amber-400/70 rounded-2xl p-2.5 pl-4">
                        <code className="font-mono font-black text-base sm:text-lg text-amber-300 tracking-wider">
                          {promo.code}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(promo.id, promo.code)}
                          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-colors cursor-pointer ${
                            isCopied
                              ? 'bg-emerald-500 text-emerald-950'
                              : 'bg-rose-600 hover:bg-rose-500 text-white'
                          }`}
                        >
                          {isCopied ? '🎁 Unwrapped!' : 'Copy Code'}
                        </button>
                      </div>

                      <a
                        href={promo.url}
                        target="_blank"
                        rel="sponsored noopener"
                        className="block w-full text-center bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black py-3.5 px-4 rounded-xl text-sm transition-colors shadow-lg"
                      >
                        {promo.ctaLabel}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 2: SEARCH, FILTER BAR & CHRISTMAS GARDEN DEALS GRID */}
        <section aria-labelledby="deals-grid-heading" className="mb-20 scroll-mt-20">
          <div className="flex flex-col gap-5 mb-8">
            <div className="text-center sm:text-left">
              <h2
                id="deals-grid-heading"
                className="text-2xl sm:text-4xl font-black text-amber-200 flex items-center justify-center sm:justify-start gap-2 scroll-mt-20"
              >
                <span>🎄</span>
                <span>{EVENT_CONFIG.gridHeading}</span>
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base mt-2">
                {EVENT_CONFIG.gridSubheading}
              </p>
            </div>

            {/* SEARCH & QUICK ANGLE BAR */}
            <div className="bg-emerald-950/85 border-2 border-amber-400/50 rounded-2xl p-4 shadow-lg flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              <div className="relative flex-1">
                <label htmlFor="deals-search-input" className="sr-only">
                  Search Christmas miniature kits, brands, or SKUs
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
                  placeholder="Search kits, SKUs, or themes (e.g., Cathedral, Cuckoo, TGB26, Santa, Music)..."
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

              {/* QUICK GIFT ANGLE FILTERS */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGiftAngle('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    giftAngle === 'all'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  🎄 All Gift Boxes
                </button>
                <button
                  type="button"
                  onClick={() => setGiftAngle('amazon')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    giftAngle === 'amazon'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  🎁 With Amazon Link
                </button>
                <button
                  type="button"
                  onClick={() => setGiftAngle('tested')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    giftAngle === 'tested'
                      ? 'bg-rose-600 text-white ring-2 ring-amber-300'
                      : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  ⭐ Has Full Review
                </button>
              </div>
            </div>

            {/* CATEGORY TABS */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-amber-300 text-emerald-950 shadow-md ring-2 ring-rose-500 scale-105'
                      : 'bg-emerald-900/90 text-emerald-100 border border-emerald-700/80 hover:bg-emerald-800'
                  }`}
                >
                  {cat === 'All' ? '🎄 All Garden Picks' : cat}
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

          {/* GIFT BOX CARDS GRID OR EMPTY STATE */}
          {filteredDeals.length === 0 ? (
            <div className="rounded-3xl bg-emerald-950/90 border-2 border-amber-400/50 p-10 text-center space-y-4 shadow-xl">
              <p className="text-2xl" aria-hidden="true">🎄 🔍</p>
              <h3 className="text-xl font-black text-amber-200">
                No Christmas gift boxes matched your search
              </h3>
              <p className="text-sm text-emerald-100/80 max-w-md mx-auto">
                Try searching for a different kit name, SKU, or brand (like &ldquo;Rolife&rdquo;, &ldquo;ROKR&rdquo;, &ldquo;Cathedral&rdquo;, or &ldquo;Music&rdquo;), or reset your filters.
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
              {filteredDeals.map((deal) => {
                const isCodeCopied = copiedId === `deal-${deal.id}`;
                return (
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

                      <div className="flex items-baseline gap-2.5 mb-3 flex-wrap">
                        <span className="text-xl font-black text-amber-300">
                          {deal.dealPrice}
                        </span>
                        {deal.regularPrice && (
                          <span className="text-xs font-semibold text-emerald-300/70">
                            Ref: {deal.regularPrice}
                          </span>
                        )}
                        {deal.codeToUse && (
                          <button
                            type="button"
                            onClick={() => handleCopy(`deal-${deal.id}`, deal.codeToUse!)}
                            className="ml-auto text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-amber-300 border border-amber-400/50 cursor-pointer"
                          >
                            {isCodeCopied ? '🎁 Unwrapped' : deal.codeToUse}
                          </button>
                        )}
                      </div>

                      <p className="text-sm text-emerald-100/80 leading-relaxed mb-4">
                        {deal.blurb}
                      </p>

                      {deal.reviewSlug && (
                        <Link
                          href={deal.reviewSlug}
                          className="inline-block text-xs font-bold text-amber-300 hover:text-white hover:underline mb-4"
                        >
                          Read Workbench Review &amp; Build Notes →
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
                          Unwrap on Rolife Store 🎄 ↗
                        </a>
                      )}
                      {deal.amazonUrl && (
                        <a
                          href={deal.amazonUrl}
                          target="_blank"
                          rel="sponsored noopener"
                          className="w-full text-center bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-md"
                        >
                          Check Prime on Amazon 🎁 ↗
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 3: CHRISTMAS HUB CALLOUT BANNER */}
        <section
          aria-labelledby="guide-cta-heading"
          className="mb-16 rounded-3xl bg-gradient-to-r from-rose-900 via-emerald-950 to-emerald-900 text-white p-7 sm:p-10 shadow-2xl border-4 border-amber-400/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-amber-300 text-emerald-950 px-3 py-1 rounded-full mb-3">
              🎅 CHRISTMAS HUB GUIDE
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

        {/* SECTION 4: RESCUE HANDBOOK GIFT PROMO */}
        <section
          id="rescue-handbook"
          aria-labelledby="handbook-heading"
          className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 border-2 border-amber-400/70 p-7 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-black uppercase tracking-wider bg-rose-600 text-white px-3 py-1 rounded-full mb-3">
              🛠️ WORKBENCH GIFT COMPANION
            </span>
            <h2 id="handbook-heading" className="text-2xl sm:text-3xl font-black text-amber-100">
              The Miniature Maker&apos;s Rescue Handbook (Illustrated Edition v2)
            </h2>
            <p className="text-emerald-100/90 text-sm sm:text-base mt-2 leading-relaxed">
              Opening a kit on Christmas morning? Keep 25 numbered workshop fixes, a pre-build checklist, a glue-to-material matrix, and scale charts beside your cutting mat.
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
            🎄 <strong className="text-amber-300">CraftsAndKits.com</strong> — Christmas Village &amp; Garden Deals
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <Link href={EVENT_CONFIG.guideHref} className="hover:text-amber-300 transition-colors">
              Christmas Guide
            </Link>
            <Link href="/toolkit" className="hover:text-amber-300 transition-colors">
              Toolkit
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
