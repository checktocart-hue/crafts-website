'use client';

import React, { useState, useEffect } from 'react';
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
    'Curated holiday builds and bookshelf scenes styled as Christmas gift boxes. Click any box to check live store pricing and delivery cutoffs.',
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
// 4. BRAND DEALS CATALOG (GIFT BOX ITEMS)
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
  {
    id: 'tgb13',
    brand: 'Rolife',
    name: 'Rolife Street Scene Book Nook',
    sku: 'TGB13 • Holiday Street Nook',
    categories: ['Rolife Flash Deals', 'Rolife'],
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
    categories: ['Rolife Flash Deals', 'Rolife'],
    badge: '✨ MARKET STALL BOX',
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
    badge: '🍪 BAKERY GIFT BOX',
    regularPrice: '$33.99',
    dealPrice: 'Check Store Price',
    isFlashDeal: true,
    blurb: 'Compact, beginner-friendly miniature cookie shop room box with warm seasonal charm.',
    rolifeUrl: LINKS.cookiiBunnyRolife,
  },
  {
    id: 'tgb26',
    brand: 'Rolife',
    name: 'Rolife Caroling Cathedral Book Nook',
    sku: 'TGB26 • 503 pcs • BUILT',
    categories: ['Rolife'],
    badge: '🎄 2026 CATHEDRAL BOX',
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
    id: 'dg187',
    brand: 'Rolife',
    name: 'Rolife Polaris Post Miniature House',
    sku: 'DG187 • 434 pcs • BUILT',
    categories: ['Rolife'],
    badge: '🎅 SANTA POST BOX',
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
    categories: ['Rolife'],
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
    categories: ['Rolife'],
    badge: '🌿 GREENHOUSE GARDEN BOX',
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
    badge: '🕯️ FIRESIDE MUSIC BOX',
    regularPrice: '$32.99',
    dealPrice: 'Check Store Price',
    blurb: 'Cozy holiday fireplace scene paired with a wind-up music box for a warm seasonal gift.',
    rolifeUrl: LINKS.firesideMusicRolife,
  },
  {
    id: 'lcb01',
    brand: 'ROKR',
    name: 'ROKR Christmas Cuckoo Clock',
    sku: 'LCB01 • 293 pcs • BUILT',
    categories: ['ROKR'],
    badge: '🔔 CUCKOO CLOCK BOX',
    regularPrice: '$67.99',
    dealPrice: 'Check Amazon',
    blurb: 'Working quartz clock with hourly cuckoo call, gliding Santa sleigh, holiday melody, and warm LEDs.',
    reviewSlug: '/blog/rokr-christmas-cuckoo-clock-lcb01-review',
    amazonUrl: LINKS.cuckooClockAmazon,
  },
  {
    id: 'godhand-spn120',
    brand: 'GodHand',
    name: 'GodHand SPN-120 Ultimate Nipper',
    sku: 'Precision Flush Cutter',
    categories: ['Hobby Tools'],
    badge: '✂️ STOCKING TOOL BOX',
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
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-rose-950 flex flex-col text-stone-100 relative">
      {/* BACKGROUND SNOW / SPARKLE DECORATION */}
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

      {/* HERO BANNER WITH TREES & SNOW AMBIENCE */}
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
          {/* CHRISTMAS TREES & GIFT BOX HEADER ACCENT */}
          <div className="flex items-center justify-center gap-2 mb-4 text-2xl sm:text-3xl">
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

          {/* HERO CTA BUTTONS */}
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
                    {/* GIFT BOX RIBBON TOP ACCENT */}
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
                        <span className="text-xl">🎄</span>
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

        {/* SECTION 2: CHRISTMAS GARDEN DEALS GRID */}
        <section aria-labelledby="deals-grid-heading" className="mb-20 scroll-mt-20">
          <div className="flex flex-col gap-4 mb-8">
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
          </div>

          {/* GIFT BOX CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map((deal) => {
              const isCodeCopied = copiedId === `deal-${deal.id}`;
              return (
                <div
                  key={deal.id}
                  className="relative bg-gradient-to-b from-emerald-900 to-emerald-950 rounded-3xl border-2 border-amber-400/60 p-6 shadow-xl flex flex-col justify-between hover:border-amber-300 hover:shadow-2xl transition-all group"
                >
                  {/* RIBBON DECORATION AT CORNER */}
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
                        Read Workbench Review & Build Notes →
                      </Link>
                    )}
                  </div>

                  {/* BUTTONS */}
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
