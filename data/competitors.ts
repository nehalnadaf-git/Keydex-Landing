export interface ComparisonRow {
  feature: string;
  keydex: string;
  gboard: string;
  texpand: string;
  note?: string;
}

export const HOME_COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Custom text & number shortcuts',
    keydex: 'Yes (rich preview pills + word-boundary truncation)',
    gboard: 'Basic (Personal dictionary)',
    texpand: 'Yes (dynamic variables & phrase lists)',
  },
  {
    feature: 'Photo & PDF insertion from chat',
    keydex: 'Yes (photos, Page-1 PDF preview & Draw pad)',
    gboard: 'Clipboard images only (no PDF shortcut)',
    texpand: 'Images & GIFs (PDF shortcuts not listed)',
  },
  {
    feature: 'Dynamic UPI QR & billing receipts',
    keydex: 'Built-in (UPI QR, PayPal, Venmo, Cash App, Revolut, splits)',
    gboard: 'No',
    texpand: 'No',
  },
  {
    feature: 'In-keyboard calculator & smart tools',
    keydex: 'Built-in (5-row calc, inline math, units, tip, age, days)',
    gboard: 'No',
    texpand: 'No',
  },
  {
    feature: 'Cross-app DM teleporting',
    keydex: 'Yes (WhatsApp, Instagram, Telegram deep links)',
    gboard: 'No',
    texpand: 'No',
  },
  {
    feature: 'Requires Android Accessibility permission',
    keydex: 'No (native IME keyboard)',
    gboard: 'No (native IME keyboard)',
    texpand: 'Yes (Accessibility API for live expansion)',
  },
  {
    feature: 'Storage & cloud model',
    keydex: '100% local-first, AES-256-GCM encrypted, zero cloud sync',
    gboard: 'On-device learning; optional Google telemetry',
    texpand: 'Local + optional Google Drive sync (Pro)',
  },
  {
    feature: 'Built-in Translate & cloud voice typing',
    keydex: 'Not built in (focused on speed & offline privacy)',
    gboard: 'Yes (Google Translate & Assistant voice)',
    texpand: 'Uses your existing keyboard',
  },
];

export interface CompetitorComparison {
  slug: string;
  competitorName: string;
  shortName: string;
  title: string;
  metaDescription: string;
  h1: string;
  badge: string;
  verifiedDate: string;
  tldr: string;
  rows: {
    feature: string;
    keydex: string;
    competitor: string;
  }[];
  sections: {
    heading: string;
    body: string;
  }[];
  bestForKeydex: string[];
  bestForCompetitor: string[];
  sources: {
    label: string;
    note: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedLinks: {
    label: string;
    href: string;
    desc: string;
  }[];
}

export const COMPETITOR_COMPARISONS: CompetitorComparison[] = [
  {
    slug: 'keydex-vs-gboard',
    competitorName: 'Gboard',
    shortName: 'Gboard',
    title: 'Keydex vs Gboard: Shortcuts, Photos & UPI QR',
    metaDescription:
      'Compare Keydex vs Gboard for Android (Dec 2026): rich text, photo, and PDF shortcuts, dynamic UPI QR billing, Hinglish typing, privacy, and Translate.',
    h1: 'Keydex vs Gboard: Which Android Keyboard Fits You?',
    badge: 'Comparison · Verified Dec 2026',
    verifiedDate: 'December 26, 2026',
    tldr: 'Gboard is the best free all-rounder if you rely heavily on Google Translate and cloud Assistant voice dictation. Keydex is built for people who want to stop switching apps—combining text, photo, PDF, and signature shortcuts, cross-app DM teleporting, dynamic UPI QR and global payment billing, a 5-row calculator, and strict local-only AES-256 storage.',
    rows: [
      {
        feature: 'Text shortcuts',
        keydex: 'Dedicated shortcut engine with preview pills & browser',
        competitor: 'Personal dictionary (basic text-only shorthand)',
      },
      {
        feature: 'Photo & PDF shortcuts',
        keydex: 'Yes — direct 1-tap photo, PDF (Page-1 preview), & Draw PNG',
        competitor: 'Pinned clipboard text/screenshots only; no PDF library',
      },
      {
        feature: 'Dynamic UPI QR & invoices',
        keydex: 'Built-in ("bill 1500", "split 600 4", 6 payment rails)',
        competitor: 'Not available',
      },
      {
        feature: 'In-keyboard product catalog',
        keydex: 'Yes — adaptive grid, cart, Bill +UPI / Bill +Pay & QR',
        competitor: 'Not available',
      },
      {
        feature: 'Calculator & inline tools',
        keydex: '5-row BigDecimal calc + math, units, tip, age, days tools',
        competitor: 'Not available',
      },
      {
        feature: 'Auto-correct default (Hinglish-friendly)',
        keydex: 'OFF by default; suggestions stay tappable in bar',
        competitor: 'Multilingual typing & autocorrect ON by default',
      },
      {
        feature: 'Live Translate & Voice typing',
        keydex: 'Not built in (offline-first design)',
        competitor: 'Built-in Google Translate & strong voice dictation',
      },
      {
        feature: 'Storage & telemetry',
        keydex: 'Local AES-256-GCM; network only for Play Billing verification',
        competitor: 'Local learning + optional usage stats sharing & Google ecosystem',
      },
      {
        feature: 'Spacebar Quick Wheel dial',
        keydex: 'Yes — 260ms corner long-press 5-slot radial dial',
        competitor: 'Not available (spacebar cursor slide only)',
      },
      {
        feature: 'Cost',
        keydex: 'Free core + 2 shortcuts; optional Keydex Pro',
        competitor: 'Free (by Google)',
      },
    ],
    sections: [
      {
        heading: 'Shortcuts Beyond Text',
        body: 'Gboard lets you save simple text phrases inside Android’s Personal Dictionary settings, but it stops at plain text. Keydex treats shortcuts as first-class rich payloads: numbers with clean word-boundary previews, private saved photos (ID cards, visiting cards, static QRs), multi-page PDF documents (menus, price lists, brochures) with offline Page-1 previews, and direct WhatsApp/Instagram/Telegram contact teleports.',
      },
      {
        heading: 'WhatsApp Billing, UPI QR Codes & Freelance Payments',
        body: 'For Indian shopkeepers, small businesses, and global freelancers, Gboard forces you to leave chat, generate a QR code in another app, compute splits in a calculator, and copy everything back. Typing "bill 1500" or "split 600 4" inside Keydex produces an itemized receipt plus a live UPI QR code image (or PayPal, Venmo, Cash App, Revolut, or custom payment URL across 10 currencies) right inside the suggestion strip.',
      },
      {
        heading: 'Where Gboard Still Wins',
        body: 'Gboard excels at Google Translate inside the keyboard bar, multilingual cloud voice dictation, and broad pre-installed language packs across hundreds of scripts. If you translate foreign languages live or dictate long paragraphs by voice every day, Gboard remains hard to beat.',
      },
    ],
    bestForKeydex: [
      'You repeatedly paste addresses, ID numbers, bank IFSC, or canned replies on WhatsApp',
      'You send saved photos, PDFs, signatures, or product price lists from chat',
      'You collect payments via UPI QR (India) or PayPal, Venmo, Cash App, and Revolut',
      'You prefer local-first AES-256 storage with Hinglish-safe default-OFF autocorrect',
    ],
    bestForCompetitor: [
      'You depend on live in-keyboard Google Translate across languages',
      'You rely heavily on Google Assistant voice dictation',
      'You only need standard typing and never send saved media, PDFs, or bills',
    ],
    sources: [
      {
        label: 'Google Play & Gboard Help',
        note: 'Verified Gboard Personal Dictionary, Clipboard, Translate, Voice Typing, and privacy options as of Dec 26, 2026.',
      },
      {
        label: 'Keydex Feature Spec',
        note: 'Current production Android feature set verified against KEYBOARD_FEATURES.md as of Dec 26, 2026.',
      },
    ],
    faqs: [
      {
        question: 'Can I keep Gboard installed while trying Keydex?',
        answer:
          'Yes. Android lets you enable multiple keyboards and switch between them anytime with the system keyboard switcher icon, so you can test Keydex safely without losing Gboard.',
      },
      {
        question: 'Is Keydex slower than Gboard for everyday typing?',
        answer:
          'No. Keydex caches your vault in memory with zero per-keystroke decryption overhead, uses zero-delay key swaps, and supports adaptive swipe typing and spacebar cursor control.',
      },
    ],
    relatedLinks: [
      {
        label: 'UPI QR & Billing Keyboard',
        href: '/features/upi-qr-billing-keyboard',
        desc: 'How "bill 1500" and dynamic UPI QR codes work inside WhatsApp.',
      },
      {
        label: 'Keydex vs Texpand',
        href: '/compare/keydex-vs-texpand',
        desc: 'Native IME keyboard vs Accessibility-service text expansion.',
      },
      {
        label: 'Hinglish Typing Without Autocorrect',
        href: '/guides/hinglish-typing-no-autocorrect',
        desc: 'Stop accidental replacements in Hinglish and Romanized chats.',
      },
    ],
  },
  {
    slug: 'keydex-vs-texpand',
    competitorName: 'Texpand',
    shortName: 'Texpand',
    title: 'Keydex vs Texpand: Native Keyboard vs Expander',
    metaDescription:
      'Compare Keydex vs Texpand for Android (Dec 2026): zero Accessibility permission, PDF & UPI QR billing, calculator, Drive sync, and quick image shortcuts.',
    h1: 'Keydex vs Texpand: Native Shortcut Keyboard vs Text Expander',
    badge: 'Comparison · Verified Dec 2026',
    verifiedDate: 'December 26, 2026',
    tldr: 'Texpand is an established text expander that works on top of your existing keyboard using Android’s Accessibility Service and offers Google Drive sync and phrase lists. Keydex is a full native IME keyboard—so it requires zero Accessibility permission and adds PDF shortcuts, handwriting/signature pad, cross-app DM teleporting, dynamic UPI QR/payment billing, a product catalog, and a 5-row calculator.',
    rows: [
      {
        feature: 'Architecture',
        keydex: 'Native Android IME keyboard',
        competitor: 'Overlay/background service using Accessibility API',
      },
      {
        feature: 'Requires Accessibility permission',
        keydex: 'No',
        competitor: 'Yes (to detect typed triggers across apps)',
      },
      {
        feature: 'Text expansion & custom triggers',
        keydex: 'Yes (candidate bar preview + 1-tap expand)',
        competitor: 'Yes (automatic inline expansion, phrase lists, variables)',
      },
      {
        feature: 'Images & PDFs',
        keydex: 'Images, Page-1 PDF preview, & Draw/Signature PNG',
        competitor: 'Images & GIFs; PDF shortcuts not listed on site',
      },
      {
        feature: 'Billing, UPI QR & product catalog',
        keydex: 'Yes (dynamic UPI QR, PayPal/Venmo/Cash App/Revolut, splits)',
        competitor: 'Not listed',
      },
      {
        feature: 'Built-in calculator & unit/tip tools',
        keydex: 'Yes (5-row calculator + inline smart tools)',
        competitor: 'Not listed',
      },
      {
        feature: 'Cloud backup / multi-device sync',
        keydex: 'Encrypted local .kdxbackup file export (zero cloud sync)',
        competitor: 'Yes — Google Drive backup & multi-device sync (Pro)',
      },
      {
        feature: 'Works over another keyboard',
        keydex: 'Replaces your keyboard (includes swipe, emoji, clipboard)',
        competitor: 'Yes — keep Gboard, SwiftKey, or Samsung Keyboard',
      },
      {
        feature: 'Free tier limit',
        keydex: '2 saved shortcuts + full typing/clipboard/OTP/emoji',
        competitor: 'Up to 10 shortcuts (as listed on texpandapp.com)',
      },
    ],
    sections: [
      {
        heading: 'Native IME Privacy vs. Accessibility Service Access',
        body: 'Because Android blocks normal apps from reading keystrokes inside other apps, standalone text expanders like Texpand rely on Android’s Accessibility Service API. That lets you keep your favorite keyboard, but grants a background service screen/input inspection permissions. Keydex operates strictly as a standard Input Method (IME), uses zero Accessibility permissions, encrypts text shortcuts with Android Keystore AES-256-GCM, and keeps media inside its app-private sandbox.',
      },
      {
        heading: 'More Than Snippet Expansion',
        body: 'If you only need text phrases, dynamic dates, Tasker hooks, or Google Drive multi-device sync on top of Gboard, Texpand is mature and capable. If your daily workflow in WhatsApp and Instagram also involves PDFs, ID photos, handwritten signatures, direct contact teleporting, product catalogs, bill splitting, and dynamic UPI QR codes, Keydex replaces four separate apps in one keyboard.',
      },
    ],
    bestForKeydex: [
      'You want rich shortcuts (text, photos, PDFs, signatures, contacts) with zero Accessibility permission',
      'You run sales, bookings, or freelance work over WhatsApp with UPI QR or payment links',
      'You prefer strictly offline local storage and encrypted manual .kdxbackup files',
    ],
    bestForCompetitor: [
      'You want to keep Gboard/Samsung Keyboard and never switch IMEs',
      'You need automatic Google Drive multi-device sync and Tasker integration',
      'You rely on multi-choice phrase lists and automatic cursor-position variables',
    ],
    sources: [
      {
        label: 'texpandapp.com & Google Play listing',
        note: 'Verified Texpand free limit (10 shortcuts), Google Drive sync, image/GIF support, Tasker, and Accessibility API usage as of Dec 26, 2026.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex need Accessibility permission?',
        answer:
          'No. Keydex is a native Android keyboard (IME), so it never requests Accessibility Service access, READ_CONTACTS, WRITE_CONTACTS, or QUERY_ALL_PACKAGES.',
      },
      {
        question: 'Can I back up my Keydex shortcuts without cloud sync?',
        answer:
          'Yes. Keydex supports passphrase-encrypted .kdxbackup exports saved directly to your device storage or shared where you choose.',
      },
    ],
    relatedLinks: [
      {
        label: 'Photo & PDF Keyboard',
        href: '/features/photo-and-pdf-keyboard',
        desc: 'Send saved photos, Page-1 preview PDFs, and signatures in 1 tap.',
      },
      {
        label: 'Android Text Expander Keyboard',
        href: '/features/text-expander-android',
        desc: 'How native IME expansion compares to background Accessibility expanders.',
      },
      {
        label: 'Keydex vs Typing Hero',
        href: '/compare/keydex-vs-typing-hero',
        desc: 'Compare Keydex with Typing Hero’s forms and auto-send snippets.',
      },
    ],
  },
  {
    slug: 'keydex-vs-typing-hero',
    competitorName: 'Typing Hero',
    shortName: 'Typing Hero',
    title: 'Keydex vs Typing Hero: Android Shortcuts Compared',
    metaDescription:
      'Compare Keydex vs Typing Hero (Dec 2026): free limits, Accessibility access, dynamic forms, WhatsApp auto-send, photo/PDF shortcuts, and UPI QR billing.',
    h1: 'Keydex vs Typing Hero: Text Expander vs All-in-One Keyboard',
    badge: 'Comparison · Verified Dec 2026',
    verifiedDate: 'December 26, 2026',
    tldr: 'Typing Hero shines for text-heavy customer support using dynamic pop-up forms, multiple templates per keyword, and WhatsApp auto-send alongside your existing keyboard (via Accessibility Service). Keydex takes the keyboard-first approach—no Accessibility service required—adding photo/PDF/signature shortcuts, cross-app contact teleporting, a product catalog, dynamic UPI QR codes, and a 5-row calculator.',
    rows: [
      {
        feature: 'Runs as',
        keydex: 'Native Android IME keyboard',
        competitor: 'Background Accessibility Service app',
      },
      {
        feature: 'Free tier',
        keydex: '2 saved shortcuts + full typing, clipboard, OTP, link cleaner',
        competitor: 'Up to 20 text snippets (1 template each, no ads)',
      },
      {
        feature: 'Dynamic pop-up forms & auto-send',
        keydex: 'Not built in (instant 1-tap candidate pills)',
        competitor: 'Yes (Premium tier)',
      },
      {
        feature: 'Photo, PDF & signature shortcuts',
        keydex: 'Yes — direct 1-tap commitContent media dispatch',
        competitor: 'Text-focused; native PDF/signature pad not listed',
      },
      {
        feature: 'Product catalog & UPI QR billing',
        keydex: 'Yes (cart, receipts, UPI QR, PayPal/Venmo/Cash App/Revolut)',
        competitor: 'Not listed',
      },
      {
        feature: 'Quick math & calculator',
        keydex: 'Dedicated 5-row BigDecimal calc + inline math/units/tip/age',
        competitor: 'Inline math on Premium tier',
      },
      {
        feature: 'Privacy model',
        keydex: 'AES-256-GCM local-first; billing-only network',
        competitor: 'Local snippet processing; no ads (Accessibility API)',
      },
    ],
    sections: [
      {
        heading: 'Dynamic Text Templates vs. Rich Media & Commerce',
        body: 'Typing Hero is built around power-user text macros—pop-up fill-in forms, folders, multiple templates per keyword, and WhatsApp auto-send. Keydex focuses on eliminating every app switch inside mobile chat: pasting text/numbers, dropping ID photos and PDFs directly via commitContent, jumping between WhatsApp/Instagram/Telegram DMs, sketching signatures, ringing up orders from an in-keyboard catalog, and sending exact-amount UPI QR images.',
      },
      {
        heading: 'Permission Trade-Off',
        body: 'Typing Hero requires Android’s Accessibility Service to watch typed keywords across apps so it can sit on top of Gboard or SwiftKey. Keydex replaces the keyboard directly, keeping sensitive workflows free of Accessibility permissions while protecting passwords and incognito fields automatically.',
      },
    ],
    bestForKeydex: [
      'You send photos, PDFs, signatures, and payment QR codes alongside text snippets',
      'You want an all-in-one keyboard without enabling Accessibility Service permissions',
      'You sell products or invoice clients in WhatsApp, Instagram, or Telegram',
    ],
    bestForCompetitor: [
      'You only need text templates with fill-in forms and folder organization',
      'You want 20 free text snippets while keeping your current keyboard',
      'You use WhatsApp auto-send text workflows extensively',
    ],
    sources: [
      {
        label: 'typinghero.app & Google Play listing',
        note: 'Verified Typing Hero free tier (20 snippets), Premium forms/auto-send/math, local processing, and Accessibility requirement as of Dec 26, 2026.',
      },
    ],
    faqs: [
      {
        question: 'Which gives more free text snippets?',
        answer:
          'Typing Hero’s free plan allows up to 20 text snippets (with 1 template each). Keydex’s free plan includes 2 saved shortcuts plus full daily typing, swipe-to-type, clipboard manager, OTP chips, link cleaner, and 9-tab emoji picker.',
      },
    ],
    relatedLinks: [
      {
        label: 'For Indian WhatsApp Sellers',
        href: '/for/indian-whatsapp-sellers',
        desc: 'Use the in-keyboard product catalog and Bill +UPI flow.',
      },
      {
        label: 'Keydex vs Texpand',
        href: '/compare/keydex-vs-texpand',
        desc: 'Compare Keydex against another leading Android text expander.',
      },
    ],
  },
  {
    slug: 'keydex-vs-futo-heliboard',
    competitorName: 'FUTO Keyboard & HeliBoard',
    shortName: 'FUTO & HeliBoard',
    title: 'Keydex vs FUTO Keyboard & HeliBoard (Offline)',
    metaDescription:
      'Compare Keydex vs FUTO Keyboard and HeliBoard (Dec 2026): offline privacy, licensing, built-in swipe, voice typing, shortcuts, PDFs, and billing tools.',
    h1: 'Keydex vs FUTO Keyboard & HeliBoard: Offline Privacy Compared',
    badge: 'Comparison · Verified Dec 2026',
    verifiedDate: 'December 26, 2026',
    tldr: 'FUTO Keyboard and HeliBoard are standout choices if your #1 requirement is source-available/open-source code with zero internet permission (and FUTO adds local voice dictation). Keydex is built for users who want local-first AES-256 privacy *plus* an entire productivity suite inside the keyboard: rich text/photo/PDF shortcuts, contact teleporting, dynamic UPI QR & global payment billing, product catalog, and calculator.',
    rows: [
      {
        feature: 'Privacy & keystroke storage',
        keydex: 'Zero keystroke tracking; AES-256-GCM local vault',
        competitor: '100% offline; no Android internet permission requested',
      },
      {
        feature: 'Network permission',
        keydex: 'Billing verification only (Google Play / RevenueCat)',
        competitor: 'None (cannot connect to the internet)',
      },
      {
        feature: 'Source code / License',
        keydex: 'Proprietary commercial app',
        competitor: 'HeliBoard: GPLv3 FOSS · FUTO: Source-First license',
      },
      {
        feature: 'Built-in offline swipe typing',
        keydex: 'Yes (native on-device swipe + Hinglish-safe defaults)',
        competitor: 'FUTO: Yes · HeliBoard: requires external library',
      },
      {
        feature: 'Offline voice dictation',
        keydex: 'Not built in',
        competitor: 'FUTO: Yes (local voice input) · HeliBoard: No',
      },
      {
        feature: 'Rich shortcuts (photos, PDFs, Draw)',
        keydex: 'Yes — full shortcut engine + Page-1 PDF preview + Draw pad',
        competitor: 'Basic AOSP personal dictionary text only',
      },
      {
        feature: 'UPI QR, billing & product catalog',
        keydex: 'Built-in (UPI QR, PayPal/Venmo/Cash App/Revolut, splits)',
        competitor: 'Not available',
      },
      {
        feature: 'In-keyboard calculator & Quick Wheel',
        keydex: 'Built-in (5-row calc, unit/tip/age tools, radial dial)',
        competitor: 'Not available',
      },
    ],
    sections: [
      {
        heading: 'Zero-Permission Open Source vs. Local-First Productivity',
        body: 'HeliBoard (GPLv3) and FUTO Keyboard (FUTO Source First) set the bar for zero-internet-permission typing keyboards. Their trade-off is scope: they focus strictly on typing, theming, and—for FUTO—local voice dictation. Keydex is a local-first productivity engine: zero keystroke telemetry, zero ad SDKs, AES-256-GCM Keystore encryption, and network strictly limited to Google Play Billing/RevenueCat so optional Pro purchases can verify securely.',
      },
      {
        heading: 'Choosing Honestly',
        body: 'If your threat model requires zero network permission and publicly auditable code above everything else, pick HeliBoard or FUTO Keyboard. If you want strong on-device encryption while eliminating constant app switching for shortcuts, ID photos, PDFs, billing QRs, contact teleports, and math, pick Keydex.',
      },
    ],
    bestForKeydex: [
      'You want local-first AES-256 privacy AND rich photo/PDF/text shortcuts in one keyboard',
      'You run daily WhatsApp/Instagram conversations involving IDs, bills, splits, or catalogs',
      'You want built-in swipe typing, Hinglish-safe defaults, calculator, and Quick Wheel',
    ],
    bestForCompetitor: [
      'You require GPLv3 open-source code (HeliBoard) or auditable source-first builds (FUTO)',
      'You strictly forbid any internet permission even for Play Billing',
      'You prioritize local offline voice dictation above shortcuts and media tools (FUTO)',
    ],
    sources: [
      {
        label: 'FUTO Keyboard & HeliBoard docs/GitHub',
        note: 'Verified offline zero-internet-permission architecture, licensing (GPLv3 vs FUTO Source First), swipe, and voice typing support as of Dec 26, 2026.',
      },
    ],
    faqs: [
      {
        question: 'Why does Keydex ask for network permission if it is local-first?',
        answer:
          'Google Play Billing and RevenueCat require network access solely to check subscription plans, verify Keydex Pro or Lifetime purchases, and restore purchases. Keystrokes, clipboard history, shortcuts, photos, and PDFs never leave your device.',
      },
    ],
    relatedLinks: [
      {
        label: 'Private Offline Keyboard Architecture',
        href: '/features/private-offline-keyboard',
        desc: 'AES-256-GCM encryption, incognito compliance, and slide-to-erase wipe.',
      },
      {
        label: 'Save Aadhaar, PAN & IFSC Safely',
        href: '/guides/share-aadhaar-pan-ifsc-safely',
        desc: 'How local-first encryption protects sensitive Indian ID details.',
      },
    ],
  },
];

export function getCompetitorBySlug(slug: string): CompetitorComparison | undefined {
  return COMPETITOR_COMPARISONS.find((c) => c.slug === slug);
}
