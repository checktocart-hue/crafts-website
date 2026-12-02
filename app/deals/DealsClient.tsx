'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// =========================================================================
// 1. SEASONAL EVENT SETTINGS (EDIT ONLY THIS BLOCK FOR CHRISTMAS / EASTER)
// =========================================================================
const EVENT_CONFIG = {
  badgeText: '🎄 2026 Christmas Garden & Holiday Miniature Hub',
  heroTitle: 'Christmas Miniature Kits, Book Nooks & Garden Deals',
  heroSubtitle:
    'Step into a festive miniature garden — explore holiday book nooks, glowing winter villages, mechanical builds, and gift picks across Rolife, ROKR, Cutebee, MiniCity, and Amazon.',
  // Leave '' (empty string) to hide the countdown timer for non-timed events
  countdownTargetIso: '',
  countdownLabel: 'Christmas Gifting & Holiday Showcase:',
  primaryCtaLabel: 'Explore Rolife Christmas Sale 🎄 ↗',
  secondaryCtaLabel: 'Browse Christmas Garden Picks ↓',
  gridHeading: 'Christmas Garden & Holiday Miniature Picks',
  gridSubheading:
    'Curated holiday builds, bookshelf scenes, and tools for December gifting. Check live store pricing and shipping cutoffs before checkout.',
  guideNavLabel: 'Christmas Hub Guide',
  guideHref: '/blog/christmas-miniature-kits',
  guideCtaTitle: 'Planning a Christmas shelf or picking the right kit?',
  guideCtaText:
    'Read our complete Christmas Miniature Kits 2026 Guide for hands-on build notes, shelf layout rules, and beginner gift advice.',
  guideCtaButton: 'Read the Christmas Guide →',
};

// =========================================================================
// 2. MASTER AFFILIATE LINKS (ALL PRODUCT LINKS LIVE)
// =========================================================================
const LINKS = {
  rolifeStoreHome: 'https://www.rolifeonline.com/pages/christmas-sale',
  gumroadSale: 'https://craftsman353.gumroad.com/l/miniature-guide',

  // --- ROLIFE FLASH DEALS & DIRECT-ONLY ---
  streetSceneRolife: 'https://rolife.pxf.io/aNgRzR', // TGB13
  nightOutStallRolife: 'https://rolife.pxf.io/DWo0M2', // DW022
  cookiiBunnyRolife: 'https://rolife.pxf.io/5kraB2', // DG177
  carolingCathedralRolife: 'https://rolife.pxf.io/2RNbNa', // TGB26
  firesideMusicRolife: 'https://rolife.pxf.io/3kQAqM', // AMS03
  kikisEmporiumRolife: 'https://rolife.pxf.io/DWNDob', // DG155
  superCreatorRolife: 'https://rolife.pxf.io/yZMgP3', // Super Creator Hub

  // --- ROLIFE DUAL-CHANNEL (BOTH ROLIFE DIRECT + AMAZON) ---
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

  // --- AMAZON-ONLY ROLIFE, ROKR, OTHER BRANDS & TOOLS ---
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
// 3. CHRISTMAS SEASON PROMO & HOLIDAY HIGHLIGHTS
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
    badge: '🎄 DECEMBER HOLIDAY SPOTLIGHT',
    headline: 'Holiday Kits & Seasonal Sets',
    details:
      'Explore festive book nooks, Christmas village pieces, and seasonal bundle offers directly on Rolife’s Christmas sale page.',
    code: 'CHRISTMAS2026',
    ctaLabel: 'Open Rolife Christmas Sale ↗',
    url: LINKS.rolifeStoreHome,
    highlight: true,
  },
  {
    id: 'xmas-bundles',
    brand: 'Rolife Multi-Kit Gifting',
    badge: '🎁 GIFT BUNDLE PICK',
    headline: 'Super Creator & Trio Sets',
    details:
      'Pair stackable rooms, winter village kits, or cozy music boxes for holiday gifting—always compare final cart totals against official list prices.',
    code: 'HOLIDAYGIFT',
    ctaLabel: 'Browse Super Creator Sets ↗',
    url: LINKS.superCreatorRolife,
    highlight: false,
  },
];

// =========================================================================
// 4. BRAND-ORGANIZED DEALS CATALOG
// =========================================================================
type Category =
  | 'All'
  | 'Rolife Flash Deals'
  | 'Rolife'
  | 'ROKR'
  | 'Cutebee & MiniCity'
  | 'Hands Craft & Greenleaf'
  | 'Hobby Tools';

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
  // --- ROLIFE FLASH DEALS / SEASONAL PICKS ---
  {
    id: 'tgb13',
    brand: 'Rolife',
    name: 'Rolife Street Scene Book Nook',
    sku: 'TGB13 • Holiday Street Nook',
    categories: ['Rolife Flash Deals', 'Rolife'],
    badge: '🎄 FESTIVE STREET PICK',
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
    categories: ['Rolife Flash Deals', 'Rolife'],
    badge: '✨ COZY MARKET GIFT',
    regularPrice: '$43.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Snap-together Super Creator late-night food stall—great for adding lively holiday street energy.',
    rolifeUrl: LINKS.nightOutStallRolife,
  },
  {
    id: 'dg177',
    brand: 'Rolife',
    name: "Rolife Cookii Bunny's Cookie Shop",
    sku: 'DG177 • Holiday Bakery',
    categories: ['Rolife Flash Deals', 'Rolife'],
    badge: '🍪 SWEET STOCKING PICK',
    regularPrice: '$33.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Compact, beginner-friendly miniature cookie shop room box with warm seasonal charm.',
    rolifeUrl: LINKS.cookiiBunnyRolife,
  },

  // --- ROLIFE DUAL-CHANNEL & HOLIDAY ---
  {
    id: 'tgb26',
    brand: 'Rolife',
    name: 'Rolife Caroling Cathedral Book Nook',
    sku: 'TGB26 • 503 pcs • BUILT',
    categories: ['Rolife'],
    badge: '🎄 2026 CHRISTMAS CENTERPIECE',
    regularPrice: '$58.99',
    dealPrice: 'Check Store Price',
    blurb: 'Festive Gothic cathedral book nook with stained-glass accents, pews, holiday trees, and warm LEDs.',
    reviewSlug: '/blog/rolife-caroling-cathedral-tgb26-review',
    rolifeUrl: LINKS.carolingCathedralRolife,
  },
  {
    id: 'dg189',
    brand: 'Rolife',
    name: "Rolife Teddy's Toy Shop",
    sku: 'DG189 • 335 pcs • Type-C',
    categories: ['Rolife'],
    badge: '🎁 CLASSIC TOYSHOP GIFT',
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
    badge: '🌸 BOTANICAL BOUTIQUE',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'Parisian fragrance boutique (~6-hour build) with glowing garden-inspired display shelves.',
    rolifeUrl: LINKS.floralPerfumeRolife,
    amazonUrl: LINKS.floralPerfumeAmazon,
  },
  {
    id: 'dg187',
    brand: 'Rolife',
    name: 'Rolife Polaris Post Miniature House',
    sku: 'DG187 • 434 pcs • BUILT',
    categories: ['Rolife'],
    badge: '🎅 SANTA VILLAGE PICK',
    regularPrice: '$49.99',
    dealPrice: 'Check Store Price',
    blurb: 'Festive North Pole post office miniature build—compare Rolife direct listing vs. Amazon Prime.',
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    rolifeUrl: LINKS.polarisPostRolife,
    amazonUrl: LINKS.polarisPostAmazon,
  },
  {
    id: 'tgb01',
    brand: 'Rolife',
    name: 'Rolife Sakura Densya Book Nook',
    sku: 'TGB01 • Reader Favorite',
    categories: ['Rolife'],
    badge: '🌺 EVERGREEN BLOSSOM NOOK',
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
    categories: ['Rolife'],
    badge: '🌲 WOODLAND CABIN PICK',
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
    badge: '📚 COZY WINTER PROJECT',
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
    categories: ['Rolife'],
    badge: '🌿 WINTER GARDEN GREENHOUSE',
    dealPrice: 'Check Store Price',
    blurb: 'Glass-style miniature greenhouse filled with potted plants, flowers, and garden details.',
    rolifeUrl: LINKS.cathysFlowerRolife,
    amazonUrl: LINKS.cathysFlowerAmazon,
  },
  {
    id: 'ams03',
    brand: 'Rolife',
    name: 'Rolife Fireside Music Night',
    sku: 'AMS03 • DIY Music Box',
    categories: ['Rolife'],
    badge: '🕯️ FIRESIDE HOLIDAY GIFT',
    regularPrice: '$32.99',
    dealPrice: 'Check Store Price',
    blurb: 'Cozy holiday fireplace scene paired with a wind-up music box for a warm seasonal gift.',
    rolifeUrl: LINKS.firesideMusicRolife,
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
    categories: ['Rolife'],
    badge: '🎄 SANTA VILLAGE PAIR',
    dealPrice: 'Check Amazon',
    blurb: 'Festive holiday pair for building a connected Christmas delivery display.',
    reviewSlug: '/blog/rolife-polaris-post-dg187-review',
    amazonUrl: LINKS.holidayBundleAmazon,
  },

  // --- ROKR MECHANICAL (AMAZON) ---
  {
    id: 'lcb01',
    brand: 'ROKR',
    name: 'ROKR Christmas Cuckoo Clock',
    sku: 'LCB01 • 293 pcs • BUILT',
    categories: ['ROKR'],
    badge: '🔔 MOTION & MUSIC PICK',
    regularPrice: '$67.99',
    dealPrice: 'Check Amazon',
    blurb: 'Working quartz clock with hourly cuckoo call, gliding Santa sleigh, holiday melody, and warm LEDs.',
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
    amazonUrl: LINKS.cuckooClockAmazon,
  },
  {
    id: 'mgp01',
    brand: 'ROKR',
    name: 'ROKR Dinosaur Lab Pinball',
    sku: 'MGP01 • Mechanical',
    categories: ['ROKR'],
    badge: '⚙️ INTERACTIVE GIFT',
    dealPrice: 'Check Amazon',
    blurb: 'Playable tabletop wooden pinball build with mechanical action and lights.',
    amazonUrl: LINKS.dinosaurPinballAmazon,
  },

  // --- CUTEBEE & MINICITY (AMAZON) ---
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

  // --- HANDS CRAFT & GREENLEAF (AMAZON) ---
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

  // --- HOBBY TOOLS (AMAZON) ---
  {
    id: 'godhand-spn120',
    brand: 'GodHand',
    name: 'GodHand SPN-120 Ultimate Nipper',
    sku: 'Precision Flush Cutter',
    categories: ['Hobby Tools'],
    badge: '✂️ STOCKING TOOL PICK',
    dealPrice: 'Check Amazon',
    blurb: 'Single-blade precision nippers for clean part removal without stressing delicate tabs.',
    reviewSlug: '/blog/godhand-vs-dspiae-the-real-nipper-comparison',
    amazonUrl: LINKS.godHandNipperAmazon,
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Rolife Flash Deals',
  'Rolife',
  'ROKR',
  'Cutebee & MiniCity',
  'Hands Craft & Greenleaf',
  'Hobby Tools',
];

export default function DealsClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!EVENT_CONFIG.countdownTargetIso) {
      setTimeLeft(null);
      return;
    }

    const targetDate = new Date(EVENT_CONFIG.countdownTargetIso).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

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

  const filteredDeals =
    activeCategory === 'All'
      ? FEATURED_DEALS
      : FEATURED_DEALS.filter((d) => d.categories.includes(activeCategory));

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-rose-50/40 to-amber-50/70 flex flex-col text-stone-800">
      {/* SLIM STICKY CHRISTMAS GARDEN NAVIGATION */}
      <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-sm border-b border-amber-400/25 text-emerald-50 text-xs sm:text-sm shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-amber-200 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">🌿</span>
            <span>CraftsAndKits.com</span>
          </Link>

          <nav aria-label="Christmas deals quick navigation" className="flex items-center gap-4 sm:gap-6 font-semibold">
            <Link href="/" className="hover:text-amber-200 transition-colors">
              Home
            </Link>
            <Link
              href={EVENT_CONFIG.guideHref}
              className="hover:text-amber-200 transition-colors"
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

      {/* CHRISTMAS GARDEN HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-green-800 to-rose-900 text-white py-12 md:py-16 px-4 border-b-4 border-amber-400/70">
        {/* Soft festive garden light accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-amber-300/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-rose-400/15 blur-3xl"
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-amber-300 text-emerald-950 text-xs md:text-sm font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
            {EVENT_CONFIG.badgeText}
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4 text-amber-50">
            {EVENT_CONFIG.heroTitle}
          </h1>
          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {EVENT_CONFIG.heroSubtitle}
          </p>

          {/* OPTIONAL COUNTDOWN (SHOWN ONLY IF countdownTargetIso IS SET) */}
          {timeLeft && (
            <div className="inline-flex items-center gap-3 sm:gap-4 bg-emerald-950/60 backdrop-blur-sm border border-amber-300/30 rounded-2xl px-5 py-3 mb-8">
              <span className="text-xs uppercase tracking-wider text-amber-300 font-bold hidden sm:inline">
                {EVENT_CONFIG.countdownLabel}
              </span>
              {[
                { label: 'Days', val: timeLeft.days },
                { label: 'Hrs', val: timeLeft.hours },
                { label: 'Min', val: timeLeft.minutes },
                { label: 'Sec', val: timeLeft.seconds },
              ].map((unit) => (
                <div key={unit.label} className="text-center min-w-[44px]">
                  <div className="text-xl sm:text-2xl font-extrabold tabular-nums text-amber-200">
                    {String(unit.val).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] uppercase text-emerald-200">{unit.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* QUICK JUMP BUTTONS */}
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={LINKS.rolifeStoreHome}
              target="_blank"
              rel="sponsored noopener"
              className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-3.5 px-7 rounded-xl shadow-lg border border-amber-200/30 transition-transform hover:scale-105"
            >
              {EVENT_CONFIG.primaryCtaLabel}
            </a>
            <a
              href="#deals-grid-heading"
              className="bg-amber-300 hover:bg-amber-200 text-emerald-950 font-bold py-3.5 px-7 rounded-xl shadow-lg transition-transform hover:scale-105"
            >
              {EVENT_CONFIG.secondaryCtaLabel}
            </a>
          </div>

          <p className="text-xs text-emerald-100/80 mt-6">
            Affiliate Disclosure: As an Amazon Associate and Rolife affiliate, CraftsAndKits earns from qualifying purchases at no extra cost to you.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 pb-16">
        {/* SECTION 1: CHRISTMAS GARDEN PROMO / SEASONAL CARDS */}
        {PROMO_CODES.length > 0 && (
          <section aria-labelledby="codes-heading" className="mb-14">
            <h2 id="codes-heading" className="sr-only">
              Christmas Season Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {PROMO_CODES.map((promo) => {
                const isCopied = copiedId === promo.id;
                return (
                  <div
                    key={promo.id}
                    className={`rounded-2xl p-6 bg-white/95 shadow-md flex flex-col justify-between border-2 transition-all hover:shadow-lg ${
                      promo.highlight
                        ? 'border-emerald-600 ring-2 ring-amber-200/60'
                        : 'border-rose-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                          {promo.badge}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-rose-700 uppercase tracking-wide">
                        {promo.brand}
                      </p>
                      <h3 className="text-2xl font-extrabold text-emerald-950 mt-1 mb-2">
                        {promo.headline}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed mb-5">
                        {promo.details}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 bg-amber-50/90 border border-dashed border-emerald-600/60 rounded-xl p-2 pl-4">
                        <code className="font-mono font-extrabold text-sm sm:text-base text-emerald-950 tracking-wider">
                          {promo.code}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(promo.id, promo.code)}
                          className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                            isCopied
                              ? 'bg-emerald-700 text-white'
                              : 'bg-rose-600 hover:bg-rose-700 text-white'
                          }`}
                        >
                          {isCopied ? '✓ Copied!' : 'Copy Tag'}
                        </button>
                      </div>

                      <a
                        href={promo.url}
                        target="_blank"
                        rel="sponsored noopener"
                        className="block w-full text-center bg-emerald-800 hover:bg-emerald-900 text-amber-50 font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                      >
                        {promo.ctaLabel}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-center text-xs sm:text-sm text-stone-600 mt-4 max-w-3xl mx-auto bg-white/80 rounded-xl py-2.5 px-4 border border-emerald-200/70">
              <strong className="text-emerald-900">🎄 Christmas Shopping Tip:</strong> Always compare holiday sale tags against the manufacturer’s official list price, check shipping cutoffs for Christmas delivery, and use the Amazon buttons below when you want fast Prime shipping.
            </p>
          </section>
        )}

        {/* SECTION 2: FILTERABLE CHRISTMAS GARDEN DEALS GRID */}
        <section aria-labelledby="deals-grid-heading" className="mb-16 scroll-mt-16">
          <div className="flex flex-col gap-4 mb-6">
            <div>
              <h2
                id="deals-grid-heading"
                className="text-2xl sm:text-3xl font-extrabold text-emerald-950 scroll-mt-16"
              >
                {EVENT_CONFIG.gridHeading}
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-1">
                {EVENT_CONFIG.gridSubheading}
              </p>
            </div>

            {/* CHRISTMAS GARDEN CATEGORY TABS */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-emerald-800 text-amber-100 shadow-sm ring-2 ring-amber-300'
                      : 'bg-white text-emerald-950 border border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map((deal) => {
              const isCodeCopied = copiedId === `deal-${deal.id}`;
              return (
                <div
                  key={deal.id}
                  className="bg-white/95 rounded-2xl border border-emerald-200/90 p-6 shadow-sm hover:shadow-md hover:border-rose-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                          deal.isFlashDeal
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        {deal.badge}
                      </span>
                      <span className="text-xs font-semibold text-stone-500">
                        {deal.sku}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-1">
                      {deal.brand}
                    </p>

                    <h3 className="text-lg font-extrabold text-emerald-950 leading-snug mb-2">
                      {deal.name}
                    </h3>

                    <div className="flex items-baseline gap-2.5 mb-3 flex-wrap">
                      <span className="text-xl font-extrabold text-emerald-800">
                        {deal.dealPrice}
                      </span>
                      {deal.regularPrice && (
                        <span className="text-xs font-medium text-stone-400">
                          Ref: {deal.regularPrice}
                        </span>
                      )}
                      {deal.codeToUse && (
                        <button
                          type="button"
                          onClick={() => handleCopy(`deal-${deal.id}`, deal.codeToUse!)}
                          className="ml-auto text-xs font-mono font-bold px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-emerald-950 border border-emerald-300 cursor-pointer"
                          title="Click to copy note tag"
                        >
                          {isCodeCopied ? '✓ Copied' : deal.codeToUse}
                        </button>
                      )}
                      {deal.isFlashDeal && !deal.codeToUse && (
                        <span className="ml-auto text-[11px] font-bold px-2.5 py-1 rounded bg-rose-50 text-rose-800 border border-rose-200">
                          Holiday Pick
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-stone-600 leading-relaxed mb-4">
                      {deal.blurb}
                    </p>

                    {deal.reviewSlug && (
                      <Link
                        href={deal.reviewSlug}
                        className="inline-block text-xs font-bold text-emerald-700 hover:text-rose-700 hover:underline mb-4"
                      >
                        Read Hands-On Review & Build Notes →
                      </Link>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-emerald-100">
                    {deal.rolifeUrl && (
                      <a
                        href={deal.rolifeUrl}
                        target="_blank"
                        rel="sponsored noopener"
                        className="w-full text-center bg-emerald-800 hover:bg-emerald-900 text-amber-50 font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition-colors"
                      >
                        View on Rolife Store 🎄 ↗
                      </a>
                    )}
                    {deal.amazonUrl && (
                      <a
                        href={deal.amazonUrl}
                        target="_blank"
                        rel="sponsored noopener"
                        className="w-full text-center bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition-colors"
                      >
                        Check on Amazon 🎁 ↗
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: CHRISTMAS GUIDE CALLOUT BANNER */}
        <section
          aria-labelledby="guide-cta-heading"
          className="mb-14 rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-rose-900 text-white p-6 sm:p-8 shadow-md border border-amber-300/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-amber-300 text-emerald-950 px-3 py-1 rounded-full mb-2">
              🎅 Holiday Buying Hub
            </span>
            <h2 id="guide-cta-heading" className="text-2xl font-extrabold text-amber-50">
              {EVENT_CONFIG.guideCtaTitle}
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base mt-1 max-w-2xl">
              {EVENT_CONFIG.guideCtaText}
            </p>
          </div>
          <Link
            href={EVENT_CONFIG.guideHref}
            className="shrink-0 bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold py-3.5 px-6 rounded-xl shadow transition-transform hover:scale-105 text-sm"
          >
            {EVENT_CONFIG.guideCtaButton}
          </Link>
        </section>

        {/* SECTION 4: RESCUE HANDBOOK PROMO */}
        <section
          id="rescue-handbook"
          aria-labelledby="handbook-heading"
          className="rounded-2xl bg-white border-2 border-emerald-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-rose-100 text-rose-800 px-3 py-1 rounded-full mb-2">
              🛠️ Holiday Workbench Companion
            </span>
            <h2 id="handbook-heading" className="text-2xl font-extrabold text-emerald-950">
              The Miniature Maker&apos;s Rescue Handbook (Illustrated Edition v2)
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 leading-relaxed">
              Opening a kit on Christmas morning? Keep 25 numbered workshop fixes, a pre-build checklist, a glue-to-material matrix, and scale charts beside your cutting mat.
            </p>
          </div>

          <a
            href={LINKS.gumroadSale}
            target="_blank"
            rel="noopener"
            className="shrink-0 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-xl shadow transition-colors text-sm"
          >
            Get the Rescue Handbook ↗
          </a>
        </section>
      </main>

      {/* CHRISTMAS GARDEN FOOTER */}
      <footer className="bg-emerald-950 text-emerald-100/80 py-8 px-4 border-t border-amber-400/20 text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            🌿 <strong className="text-amber-200">CraftsAndKits.com</strong> — Christmas Garden &amp; Miniature Kit Guide
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-amber-200 transition-colors">
              Home
            </Link>
            <Link href={EVENT_CONFIG.guideHref} className="hover:text-amber-200 transition-colors">
              Christmas Guide
            </Link>
            <Link href="/toolkit" className="hover:text-amber-200 transition-colors">
              Toolkit
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
