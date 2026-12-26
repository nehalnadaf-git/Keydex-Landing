export type SeoPageCategory = 'features' | 'for' | 'guides';

export interface SeoPageEntry {
  category: SeoPageCategory;
  slug: string;
  regionTag: 'India & Global' | 'India-First' | 'Universal';
  badge: string;
  cardTitle: string;
  cardDesc: string;
  title: string;
  metaDescription: string;
  h1: string;
  answerFirst: string;
  darkImg: string;
  lightImg: string;
  imageAlt: string;
  highlights: {
    title: string;
    desc: string;
  }[];
  steps?: {
    title: string;
    desc: string;
  }[];
  sections: {
    heading: string;
    body: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  related: {
    label: string;
    href: string;
    desc: string;
  }[];
}

export const FEATURE_PAGES: SeoPageEntry[] = [
  {
    category: 'features',
    slug: 'upi-qr-billing-keyboard',
    regionTag: 'India-First',
    badge: 'Feature · India & Global Billing',
    cardTitle: 'UPI QR & Billing Keyboard',
    cardDesc: 'Type "bill 1500" or "split 600 4" to generate dynamic UPI QR images, PayPal/Venmo links, and itemized receipts in chat.',
    title: 'UPI QR & Billing Keyboard for WhatsApp | Keydex',
    metaDescription:
      'Generate dynamic UPI QR codes with exact amounts, itemized receipts, bill splits, and PayPal/Venmo/Cash App links directly inside WhatsApp using Keydex.',
    h1: 'Dynamic UPI QR & Billing Keyboard for WhatsApp',
    answerFirst:
      'Keydex is an Android keyboard that generates dynamic UPI QR code images and itemized payment receipts directly inside WhatsApp, Instagram, or Telegram. Type "bill 1500" or "split 600 4" to drop an exact-amount QR code (for GPay, PhonePe, or Paytm) or global payment links across PayPal, Venmo, Cash App, and Revolut.',
    darkImg: '/screenshots/v2/dark/product-catalog.webp',
    lightImg: '/screenshots/v2/light/product-catalog.webp',
    imageAlt: 'Keydex in-keyboard product catalog generating an itemized Bill and dynamic UPI QR code inside WhatsApp',
    highlights: [
      {
        title: 'Dynamic Exact-Amount UPI QR',
        desc: 'Embeds the exact rupee amount right inside the QR matrix. Buyers scan with GPay, PhonePe, or Paytm with the total pre-filled.',
      },
      {
        title: 'In-Keyboard Product Catalog & Cart',
        desc: 'Tap items from a clean 2–6 column grid directly inside your keyboard, view live item counts, and send Bill Only, Bill +UPI, or a standalone QR.',
      },
      {
        title: 'Conversational Bill Splitter',
        desc: 'Type "split 600 4", "split 100+50 3", or "split 70 x 4" to calculate per-person shares and drop both the split receipt and dynamic QR.',
      },
      {
        title: '6 Payment Rails & 10 Currencies',
        desc: 'Supports UPI (India), PayPal, Cash App, Venmo, Revolut, and custom HTTPS links across INR, USD, EUR, GBP, CAD, AUD, AED, SGD, JPY, and SAR.',
      },
    ],
    steps: [
      {
        title: 'Add your payment ID once in Business Profile',
        desc: 'Enter your UPI ID (for INR) or PayPal/Venmo/Cash App/Revolut/custom link and choose one of 4 receipt templates (Minimalist, Retail Slip, Service Invoice, Split Bill).',
      },
      {
        title: 'Type a natural billing phrase in any chat',
        desc: 'Write "bill 1500", "pay 500", "invoice 2400", or "split 1200 4" in WhatsApp or Instagram DMs.',
      },
      {
        title: 'Tap once to send receipt + live QR',
        desc: 'Keydex pins the matching QR chip right after you send the bill (and vice versa), so both dispatch in two quick taps with zero app switching.',
      },
    ],
    sections: [
      {
        heading: 'Built for Chats, Not Heavy Accounting Apps',
        body: 'Most Indian sellers and freelancers close orders inside WhatsApp or Instagram DMs, then jump between a billing app, QR generator, gallery, and calculator just to collect one payment. Keydex turns the typing bar itself into a lightweight checkout counter—with an optional "Bill Only" chip when you want to send a receipt without a payment link.',
      },
      {
        heading: '100% On-Device Generation',
        body: 'Your UPI handle, product catalog, prices, and generated QR images stay locally on your phone inside encrypted Keystore-backed storage and private sandbox folders. Keydex does not touch your bank account, process payments, or upload sales logs to any server.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex process my UPI payments or take transaction fees?',
        answer:
          'No. Keydex only generates standard upi://pay links and QR images locally using your own UPI ID. Money goes directly from your customer’s UPI app (GPay, PhonePe, Paytm, BHIM) to your bank account with zero commission.',
      },
      {
        question: 'Can I turn off billing chips when chatting with friends?',
        answer:
          'Yes. Disabling "Enable Business Profile" in Keydex settings instantly hides all billing, payment link, and QR suggestion chips across the keyboard.',
      },
    ],
    related: [
      {
        label: 'How to Send Dynamic UPI QR Codes in WhatsApp',
        href: '/guides/send-upi-qr-code-whatsapp-keyboard',
        desc: 'Step-by-step walkthrough for Android users in India.',
      },
      {
        label: 'Keydex for Indian WhatsApp Sellers',
        href: '/for/indian-whatsapp-sellers',
        desc: 'Turn WhatsApp DMs into a 1-tap storefront with Product Catalog.',
      },
      {
        label: 'Keydex vs Gboard',
        href: '/compare/keydex-vs-gboard',
        desc: 'See how Keydex compares with Gboard for billing and shortcuts.',
      },
    ],
  },
  {
    category: 'features',
    slug: 'photo-and-pdf-keyboard',
    regionTag: 'Universal',
    badge: 'Feature · Rich Media Shortcuts',
    cardTitle: 'Photo, PDF & Signature Keyboard',
    cardDesc: 'Send saved ID photos, product cards, Page-1 preview PDFs, and handwritten signatures directly into chats with zero gallery scrolling.',
    title: 'Photo & PDF Keyboard for Android | Keydex',
    metaDescription:
      'Send saved photos, payment QR codes, PDF menus, brochures, and handwritten signatures straight from your Android keyboard without opening your Gallery.',
    h1: 'Send Photos, PDFs & Signatures Straight From Your Keyboard',
    answerFirst:
      'Keydex lets you store important photos, ID cards, product shots, and PDF documents once inside private on-device storage, then insert them directly into WhatsApp, Telegram, or Messages in one tap via Android commitContent. It also includes an in-keyboard Draw & Signature pad that sends clean transparent-trimmed PNG images straight into chat.',
    darkImg: '/screenshots/v2/dark/my-photo.webp',
    lightImg: '/screenshots/v2/light/my-photo.webp',
    imageAlt: 'Keydex keyboard showing a full-bleed photo thumbnail shortcut pill inserting an image straight into chat',
    highlights: [
      {
        title: 'Full-Bleed Micro-Thumbnail Pills',
        desc: 'Type your keyword (like "ID", "ME", or "CARD") and tap the crisp thumbnail pill directly above the keys—no system clipboard clutter.',
      },
      {
        title: 'Offline PDF Page-1 Previews',
        desc: 'Menus, price lists, resumes, and brochures render Page 1 locally via Android PdfRenderer right inside the suggestion pill before you send.',
      },
      {
        title: 'In-Keyboard Draw & Signature Pad',
        desc: 'Tap the Pen pill (or type "sign") to sketch diagrams or sign notes with smooth Bézier strokes, eraser, undo, and 1-tap PNG dispatch.',
      },
      {
        title: 'Zero Broad Gallery Permissions',
        desc: 'Uses the Android system Photo and Document Pickers so Keydex only touches the exact file you select—never scanning your camera roll.',
      },
    ],
    sections: [
      {
        heading: 'Stop Scrolling Past 5,000 Screenshots',
        body: 'Every time someone asks for your visiting card, driving licence, restaurant menu, or product photo, switching to Gallery breaks your conversation flow and exposes unrelated photos on screen. Keydex stores a dedicated local copy inside app-private sandbox storage so the right image or PDF is always two keystrokes away.',
      },
      {
        heading: 'Direct commitContent Dispatch',
        body: 'Unlike hacks that overwrite your system clipboard, Keydex delivers images, PDFs, and signatures via Android InputConnectionCompat.commitContent and a strictly confined FileProvider cache that automatically prunes temporary share files.',
      },
    ],
    faqs: [
      {
        question: 'Which apps support direct photo and PDF insertion from Keydex?',
        answer:
          'Major messaging apps including WhatsApp, Telegram, and Messages accept direct image and media commits via Android commitContent. File handling follows each host app’s supported MIME types.',
      },
      {
        question: 'Are my ID photos or PDFs uploaded to the cloud?',
        answer:
          'No. Saved media stays solely inside your Android device’s app-private sandbox storage with zero cloud upload or developer server sync.',
      },
    ],
    related: [
      {
        label: 'How to Send Photos & PDFs From Android Keyboard',
        href: '/guides/send-photos-pdfs-android-keyboard',
        desc: 'Complete setup guide for zero-gallery media sharing.',
      },
      {
        label: 'Save Aadhaar, PAN & IFSC Safely',
        href: '/guides/share-aadhaar-pan-ifsc-safely',
        desc: 'Pair encrypted text shortcuts with private ID card images.',
      },
      {
        label: 'Keydex vs Texpand',
        href: '/compare/keydex-vs-texpand',
        desc: 'Native PDF/photo/signature keyboard vs Accessibility expander.',
      },
    ],
  },
  {
    category: 'features',
    slug: 'text-expander-android',
    regionTag: 'Universal',
    badge: 'Feature · Priority #1',
    cardTitle: 'Android Text Expander Keyboard',
    cardDesc: 'Expand addresses, numbers, emails, bank details, and replies in 1 tap—without granting Android Accessibility Service access.',
    title: 'Android Text Expander Keyboard (No Accessibility)',
    metaDescription:
      'Replace repetitive typing with a native Android text expander keyboard. Save text, numbers, addresses, and IDs offline with zero Accessibility API access.',
    h1: 'Native Text Expander Keyboard for Android — Zero Accessibility Needed',
    answerFirst:
      'Keydex is a native Android text expander keyboard that saves frequently used text, numbers, addresses, emails, and replies inside encrypted on-device storage. Type a short keyword like "ADDR", "BANK", or "EMAIL" and tap the preview pill to paste the full entry instantly—without granting Android’s sensitive Accessibility Service permission.',
    darkImg: '/screenshots/v2/dark/text-shortcut.webp',
    lightImg: '/screenshots/v2/light/text-shortcut.webp',
    imageAlt: 'Keydex text shortcut preview pill expanding a full street address after typing the keyword Addr',
    highlights: [
      {
        title: 'Smart Word-Boundary Previews',
        desc: 'Shows full 10-digit phone numbers and cleanly truncated address previews ("Mantur Road...") inside compact pills that never stretch the bar.',
      },
      {
        title: 'Instant Clipboard & Smart OTP Chips',
        desc: 'Surfaces copied text at empty field starts and detects verification codes in transient RAM only (3-minute window, never written to disk).',
      },
      {
        title: 'Zero Accessibility Permission',
        desc: 'Because Keydex is a native Input Method (IME), it never asks for background screen-reading Accessibility permissions that third-party expanders require.',
      },
      {
        title: 'URL Tracking Tag Cleaner',
        desc: 'Automatically strips utm_*, igshid, si, and fbclid tracking tags from copied links so you share clean, private URLs.',
      },
    ],
    sections: [
      {
        heading: 'Built for Mobile Speed, Not Desktop Macros',
        body: 'Desktop-style text expanders often rely on tricky symbol prefixes and background Accessibility overlays that conflict with app updates or battery savers. Keydex puts your triggers directly inside a crisp 3-slot predictive bar with a persistent All Shortcuts browser (☰) and optional Spacebar Quick Wheel radial dial.',
      },
      {
        heading: 'Hinglish & Multilingual Friendly',
        body: 'Auto-correction defaults to OFF so Hinglish, Roman Urdu, Kannada, slang, and short shortcut keywords are never accidentally replaced when you hit Spacebar.',
      },
    ],
    faqs: [
      {
        question: 'How many shortcuts are included on the free plan?',
        answer:
          'The free plan includes 2 saved shortcuts alongside full typing, swipe-to-type, clipboard manager, OTP chips, link cleaner, and emoji picker. Keydex Pro unlocks unlimited shortcuts and advanced tools.',
      },
      {
        question: 'Can I save multi-line addresses or bank details safely?',
        answer:
          'Yes. Text shortcuts are encrypted at rest using Android Keystore-backed AES-256-GCM encryption and never leave your phone.',
      },
    ],
    related: [
      {
        label: 'Keydex vs Texpand',
        href: '/compare/keydex-vs-texpand',
        desc: 'Compare native IME expansion vs Accessibility + Drive sync.',
      },
      {
        label: 'Keydex vs Typing Hero',
        href: '/compare/keydex-vs-typing-hero',
        desc: 'Compare free limits, forms, and rich media support.',
      },
      {
        label: 'Private Offline Keyboard',
        href: '/features/private-offline-keyboard',
        desc: 'Deep dive into Keydex encryption and incognito safety.',
      },
    ],
  },
  {
    category: 'features',
    slug: 'private-offline-keyboard',
    regionTag: 'Universal',
    badge: 'Foundation · Trust & Security',
    cardTitle: 'Private Offline Keyboard',
    cardDesc: 'AES-256-GCM Keystore encryption, zero keystroke tracking, zero ad SDKs, incognito compliance, and irreversible slide-to-erase wipe.',
    title: 'Private Offline Android Keyboard (AES-256) | Keydex',
    metaDescription:
      'Learn how Keydex protects your typing with Android Keystore AES-256-GCM encryption, zero keystroke telemetry, incognito compliance, and billing-only network.',
    h1: 'A Private, Local-First Offline Keyboard Built for Trust',
    answerFirst:
      'Keydex is a local-first Android keyboard that keeps your keystrokes, saved shortcuts, learned words, clipboard history, photos, and PDFs strictly on your device. Text data uses Android Keystore-backed AES-256-GCM encryption, ad SDKs and analytics trackers are completely absent, and network access is used solely by Google Play Billing and RevenueCat to verify optional Pro purchases.',
    darkImg: '/screenshots/v2/dark/settings-screen.webp',
    lightImg: '/screenshots/v2/light/settings-screen.webp',
    imageAlt: 'Keydex security settings screen showing local-first encrypted storage, backup, and privacy controls',
    highlights: [
      {
        title: 'AES-256-GCM + Android Keystore',
        desc: 'Text shortcuts, clipboard history, quick wheel configuration, business profile, and adaptive user lexicon are encrypted at rest on-device.',
      },
      {
        title: 'Password & Incognito Compliance',
        desc: 'Automatically disables predictions, clipboard history, and lexicon learning in password, PIN, numeric-sensitive, and IME_FLAG_NO_PERSONALIZED_LEARNING fields.',
      },
      {
        title: 'Android 13+ Sensitive Clipboard Mask',
        desc: 'Skips clipboard entries marked EXTRA_IS_SENSITIVE and automatically expires unpinned clips after 24 hours. OTP chips live in transient RAM only.',
      },
      {
        title: 'Encrypted .kdxbackup & Nuclear Wipe',
        desc: 'Export passphrase-encrypted backups directly to device storage (android:allowBackup="false"), or wipe everything permanently with slide-to-erase.',
      },
    ],
    sections: [
      {
        heading: 'Zero Invasive Permissions',
        body: 'Keydex never requests READ_CONTACTS, WRITE_CONTACTS, CALL_PHONE, QUERY_ALL_PACKAGES, camera access, or Accessibility Services. Importing a contact or photo uses Android’s official zero-permission system pickers so the app only sees the single item you choose.',
      },
      {
        heading: 'Honest Disclosure About Network Permission',
        body: 'Unlike open-source pure typing keyboards (such as HeliBoard or FUTO Keyboard) that omit internet permission entirely, Keydex includes network access strictly for Google Play Billing and RevenueCat entitlement checks. There is no cloud shortcut server, no keystroke upload, and no advertising SDK anywhere in the app.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex ever sync my typed words or IDs to a developer server?',
        answer:
          'No. There is zero cloud shortcut sync, zero keystroke logging, and zero remote analytics. Everything stays on your phone inside encrypted storage and private sandbox directories.',
      },
      {
        question: 'How does Keydex compare to open-source keyboards like HeliBoard or FUTO?',
        answer:
          'HeliBoard and FUTO are open-source/source-available keyboards with zero internet permission, focused on core typing (and offline voice for FUTO). Keydex is a commercial local-first productivity keyboard adding rich media shortcuts, PDFs, billing QRs, catalog, and calculator.',
      },
    ],
    related: [
      {
        label: 'Keydex vs FUTO & HeliBoard',
        href: '/compare/keydex-vs-futo-heliboard',
        desc: 'Transparent privacy, licensing, and feature trade-offs.',
      },
      {
        label: 'Save Aadhaar, PAN & IFSC Safely',
        href: '/guides/share-aadhaar-pan-ifsc-safely',
        desc: 'Practical privacy setup for sensitive Indian ID numbers.',
      },
      {
        label: 'Privacy Policy',
        href: '/privacy',
        desc: 'Read our full DPDP Act, IT Rules, and GDPR-aligned policy.',
      },
    ],
  },
  {
    category: 'features',
    slug: 'in-keyboard-calculator',
    regionTag: 'Universal',
    badge: 'Feature · Priority #6',
    cardTitle: 'In-Keyboard Calculator & Math',
    cardDesc: '5-row BigDecimal calculator plus inline math, unit conversion, tip calculator, age countdown, and days-to-date tools.',
    title: 'In-Keyboard Calculator & Inline Math | Keydex',
    metaDescription:
      'Calculate totals, percentages, tips, unit conversions, ages, and date countdowns directly inside any Android chat using Keydex’s offline calculator tool.',
    h1: 'In-Keyboard Calculator & Smart Inline Math Tools',
    answerFirst:
      'Keydex builds a 5-row BigDecimal calculator and instant inline utility suite directly into your Android keyboard. Compute totals, type "450*3" or "1200+18%", convert units ("12 kg to grams"), calculate tips, or check ages and day countdowns—all 100% offline—then tap once to insert the formatted answer straight into chat.',
    darkImg: '/screenshots/v2/dark/calculator.webp',
    lightImg: '/screenshots/v2/light/calculator.webp',
    imageAlt: 'Keydex 5-row in-keyboard calculator showing equation 2+2 and one-tap result pills above the keys',
    highlights: [
      {
        title: 'Exact 64-Digit BigDecimal Engine',
        desc: 'Zero floating-point rounding glitches. State persists across field switches until you tap AC, with tap-to-copy on the answer display.',
      },
      {
        title: '3 Context-Triggered Insert Pills',
        desc: 'Insert plain number ("1,700"), currency formatted ("₹1,700" / "$1,700"), or the transparent equation ("1,250+450 = 1,700") in one tap.',
      },
      {
        title: 'Conversational Inline Tools',
        desc: 'Works right inside normal text: "15% of 2400", "10 km to meters", "tip 1500 15%", "born 15 aug 2004", "days to 25 dec", "today", and "now".',
      },
      {
        title: 'Adaptive Cross-Device Layout',
        desc: 'Compact landscape/Flip tabletop modes and split/one-handed support keep keys legible and never cropped.',
      },
    ],
    sections: [
      {
        heading: 'No More Copy-Pasting Between Calculator and WhatsApp',
        body: 'Whether you are negotiating freelance rates, quoting three items to a buyer, or tallying trip costs with friends, leaving chat to open a calculator breaks focus. Keydex keeps the math right inside the conversation so both you and the other person can verify the exact equation immediately.',
      },
    ],
    faqs: [
      {
        question: 'Do bare measurements like "15kg" trigger annoying conversion popups?',
        answer:
          'No. Keydex only triggers unit conversions on explicit conversational phrases like "12 kg to grams" or "100 f to c", keeping normal typing clean.',
      },
    ],
    related: [
      {
        label: 'How to Split Bills Inside WhatsApp',
        href: '/guides/split-bills-in-whatsapp-chat',
        desc: 'Split group expenses with exact per-person UPI QRs.',
      },
      {
        label: 'UPI QR & Billing Keyboard',
        href: '/features/upi-qr-billing-keyboard',
        desc: 'Combine math, catalogs, and instant payment receipts.',
      },
    ],
  },
  {
    category: 'features',
    slug: 'cross-app-contact-teleport',
    regionTag: 'India & Global',
    badge: 'Feature · Priority #3',
    cardTitle: 'Cross-App Contact Teleporting',
    cardDesc: 'Type a contact keyword like "RAHUL" to jump straight into their WhatsApp, Instagram, or Telegram DM thread without returning home.',
    title: 'Cross-App Contact Teleporting Keyboard | Keydex',
    metaDescription:
      'Jump directly into WhatsApp, Instagram DM, or Telegram threads from any Android app by typing a contact keyword inside Keydex. Zero contacts permission.',
    h1: 'Cross-App Contact Teleporting: WhatsApp ⇄ Instagram ⇄ Telegram',
    answerFirst:
      'Keydex lets you assign short keywords like "RAHUL", "BOSS", or "CLIENT" to frequent contacts and launch straight into their exact WhatsApp, Instagram DM, or Telegram conversation from the typing bar. It uses official public deep-link URLs (wa.me, ig.me, t.me) with zero address-book harvesting permissions.',
    darkImg: '/screenshots/v2/dark/insta-quick.webp',
    lightImg: '/screenshots/v2/light/insta-quick.webp',
    imageAlt: 'Keydex suggestion bar teleporting directly into an Instagram DM thread from WhatsApp',
    highlights: [
      {
        title: 'Locked Daily Channel Order',
        desc: 'Displays quick-launch pills for WhatsApp, Instagram, and Telegram in one consistent tap sequence.',
      },
      {
        title: '1-Tap Import From System Contact Picker',
        desc: 'Automatically grabs name and international dial code via Android’s picker without requesting READ_CONTACTS or WRITE_CONTACTS.',
      },
      {
        title: 'Also Built Into Spacebar Quick Wheel',
        desc: 'Hold the corner of the spacebar for 260ms to launch top contacts or tools from a smooth 5-slot radial dial.',
      },
    ],
    sections: [
      {
        heading: 'Stay Out of Home-Screen App Hunting',
        body: 'When a teammate asks "Did Rahul confirm on Instagram?" while you are inside WhatsApp, Keydex deletes your typed keyword and drops you directly into Rahul’s Instagram DM thread—no home button, no app drawer, no searching through chats.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex read my entire phone address book?',
        answer:
          'No. Keydex requests zero READ_CONTACTS, WRITE_CONTACTS, CALL_PHONE, or QUERY_ALL_PACKAGES permissions. You choose each contact individually.',
      },
    ],
    related: [
      {
        label: 'For Freelancers & Consultants',
        href: '/for/freelancers-and-consultants',
        desc: 'Jump across client chats and drop rate cards or payment links.',
      },
      {
        label: 'Keydex vs Gboard',
        href: '/compare/keydex-vs-gboard',
        desc: 'See every workflow tool Keydex adds beyond standard typing.',
      },
    ],
  },
];

export const USE_CASE_PAGES: SeoPageEntry[] = [
  {
    category: 'for',
    slug: 'indian-whatsapp-sellers',
    regionTag: 'India-First',
    badge: 'Use Case · Indian Commerce',
    cardTitle: 'For Indian WhatsApp Sellers',
    cardDesc: 'Send product photos, PDF price lists, itemized ₹ bills, and exact-amount UPI QR codes without leaving WhatsApp or Instagram.',
    title: 'Shortcut Keyboard for Indian WhatsApp Sellers | Keydex',
    metaDescription:
      'Close more WhatsApp and Instagram orders in India with Keydex: in-keyboard product catalog, PDF price lists, itemized ₹ bills, and dynamic UPI QR codes.',
    h1: 'The Shortcut Keyboard Built for Indian WhatsApp & Instagram Sellers',
    answerFirst:
      'Keydex helps Indian small businesses, boutique owners, and D2C sellers handle customer chats faster inside WhatsApp and Instagram. Browse your product catalog right inside the keyboard, send PDF catalogs or product photos in one tap, and drop itemized ₹ bills paired with exact-amount UPI QR codes—without switching apps.',
    darkImg: '/screenshots/v2/dark/product-catalog.webp',
    lightImg: '/screenshots/v2/light/product-catalog.webp',
    imageAlt: 'Indian seller using Keydex product catalog and Bill +UPI inside WhatsApp',
    highlights: [
      {
        title: 'Product Catalog Inside the Keyboard',
        desc: 'Tap items to build an order cart, long-press any product to drop its photo straight into chat, and send a neat itemized bill when finished.',
      },
      {
        title: 'Bill +UPI & Bill Only Options',
        desc: 'Pick "Bill +UPI" for prepaid orders with an embedded GPay/PhonePe/Paytm link, or toggle "Bill Only" for cash-on-delivery confirmations.',
      },
      {
        title: 'Instant Price Lists & Policies',
        desc: 'Save shipping terms, return policies, bank IFSC/GSTIN, and PDF brochures behind 1-word triggers.',
      },
      {
        title: 'Hinglish-Safe Typing',
        desc: 'Auto-correct defaults OFF so Hinglish customer replies like "bhaiya dispatch ho gaya" stay untouched.',
      },
    ],
    sections: [
      {
        heading: 'Keep Your Sales Data Strictly on Your Phone',
        body: 'Unlike cloud CRMs or browser plugins that ingest your customer conversations, Keydex keeps your catalog, pricing, UPI handle, and shortcuts encrypted locally on your Android device—with zero monthly sales commission.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex work with WhatsApp Business as well as personal WhatsApp?',
        answer:
          'Yes. Keydex works as your system Android keyboard, so it functions identically inside WhatsApp, WhatsApp Business, Instagram DMs, Telegram, and SMS.',
      },
    ],
    related: [
      {
        label: 'UPI QR & Billing Keyboard',
        href: '/features/upi-qr-billing-keyboard',
        desc: 'Explore all 4 receipt templates and split billing.',
      },
      {
        label: 'How to Send Dynamic UPI QR Codes in WhatsApp',
        href: '/guides/send-upi-qr-code-whatsapp-keyboard',
        desc: 'Step-by-step setup guide.',
      },
    ],
  },
  {
    category: 'for',
    slug: 'freelancers-and-consultants',
    regionTag: 'Universal',
    badge: 'Use Case · Global Freelancers',
    cardTitle: 'For Freelancers & Consultants',
    cardDesc: 'Share PDF portfolios, payment links (PayPal, Venmo, Cash App, Revolut, UPI), signatures, and instant quotes inside any client chat.',
    title: 'Keyboard for Freelancers: Quotes, PDFs & Pay Links | Keydex',
    metaDescription:
      'Quote clients faster from mobile with Keydex: PDF rate cards, PayPal/Venmo/Cash App/Revolut/UPI payment links across 10 currencies, Draw & Sign, and math.',
    h1: 'Quote, Sign & Collect Payments From Any Client Chat',
    answerFirst:
      'Freelancers, agencies, and independent consultants use Keydex on Android to send PDF rate cards, calculate project totals inside the keyboard, hand-sign quick confirmations, jump between client WhatsApp/Telegram/Instagram threads, and drop pre-filled PayPal, Venmo, Cash App, Revolut, or UPI payment links across 10 supported currencies.',
    darkImg: '/screenshots/v2/dark/draw-sign.webp',
    lightImg: '/screenshots/v2/light/draw-sign.webp',
    imageAlt: 'Keydex in-keyboard draw and signature pad sending a handwritten PNG directly into chat',
    highlights: [
      {
        title: 'Global Multi-Rail Payment Links',
        desc: 'Type "pay 450" or "invoice 1200" to insert normalized PayPal, Venmo, Cash App, Revolut, UPI, or custom checkout links in USD, EUR, GBP, INR, CAD, AUD, AED, SGD, JPY, or SAR.',
      },
      {
        title: 'PDF Portfolios & Rate Cards',
        desc: 'Drop PDFs straight into Telegram or WhatsApp with offline Page-1 previews—no hunting through cloud drives on mobile.',
      },
      {
        title: 'Quick Math & Percentage Quotes',
        desc: 'Compute deposits inline ("30% of 1500" or "1200+18%") and insert the exact figure with one tap.',
      },
    ],
    sections: [
      {
        heading: 'Built for Client Work on the Move',
        body: 'When a prospect pings you for your portfolio, availability, or deposit link while you are away from your laptop, switching between 5 mobile apps costs momentum. Keydex keeps your entire freelancer kit one keyword away.',
      },
    ],
    faqs: [
      {
        question: 'Which currencies and payment apps are supported?',
        answer:
          'Keydex supports INR, USD, EUR, GBP, CAD, AUD, AED, SGD, JPY, and SAR across UPI, PayPal, Cash App, Venmo, Revolut, and custom HTTPS payment links with {amount} and {currency} placeholders.',
      },
    ],
    related: [
      {
        label: 'In-Keyboard Calculator & Math',
        href: '/features/in-keyboard-calculator',
        desc: 'Compute retainers, taxes, and deposits inline.',
      },
      {
        label: 'Photo, PDF & Signature Keyboard',
        href: '/features/photo-and-pdf-keyboard',
        desc: 'Send rate cards and signatures in one tap.',
      },
    ],
  },
  {
    category: 'for',
    slug: 'everyday-privacy-users',
    regionTag: 'India & Global',
    badge: 'Use Case · Everyday Speed',
    cardTitle: 'For Everyday Private Users',
    cardDesc: 'Keep home addresses, ID numbers, passport/licence scans, family contacts, and clean URLs strictly encrypted on your phone.',
    title: 'Everyday Private Shortcut Keyboard for Android | Keydex',
    metaDescription:
      'Store home addresses, phone numbers, ID cards, and family contacts offline with AES-256-GCM encryption and zero keystroke tracking on Android with Keydex.',
    h1: 'Everything You Repeat Every Day — Private & Offline',
    answerFirst:
      'Keydex helps everyday Android users stop retyping home addresses, phone numbers, emails, Wi-Fi codes, and ID details. Save them once in AES-256-GCM encrypted local storage—alongside clean ID photos and frequent family contacts—and insert them into any app in a second with zero cloud sync or tracking.',
    darkImg: '/screenshots/v2/dark/number-shortcut-3.webp',
    lightImg: '/screenshots/v2/light/number-shortcut-3.webp',
    imageAlt: 'Keydex pasting a saved phone number in one tap inside a WhatsApp chat',
    highlights: [
      {
        title: '1-Tap IDs, Numbers & Addresses',
        desc: 'Type "ADDR", "EMAIL", "PAN", or "MOM" to see the exact value right above the keyboard and paste cleanly.',
      },
      {
        title: 'Smart OTP & Link Tracking Cleaner',
        desc: 'Auto-detects SMS OTPs in transient RAM (never saved to disk) and strips utm_*, igshid, and fbclid trackers from copied links.',
      },
      {
        title: 'One-Swipe Slide-to-Erase',
        desc: 'Full control over your data with passphrase-encrypted local backups and irreversible wipe in Settings.',
      },
    ],
    sections: [
      {
        heading: 'Convenience Without Handing Over Your Life',
        body: 'Personal details belong on your device, not in a random cloud notes server or an Accessibility-based macro app. Keydex blends everyday typing ergonomics (swipe, Spacebar trackpad, emoji search, Quick Wheel) with strict on-device storage.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex save my OTP verification codes permanently?',
        answer:
          'No. Detected OTP codes appear only inside transient RAM for a 3-minute window and are never saved into disk clipboard history.',
      },
    ],
    related: [
      {
        label: 'Save Aadhaar, PAN & IFSC Safely',
        href: '/guides/share-aadhaar-pan-ifsc-safely',
        desc: 'Best practices for keeping Indian ID shortcuts private.',
      },
      {
        label: 'Private Offline Keyboard',
        href: '/features/private-offline-keyboard',
        desc: 'Inspect the full Keydex security design.',
      },
    ],
  },
];

export const GUIDE_PAGES: SeoPageEntry[] = [
  {
    category: 'guides',
    slug: 'send-upi-qr-code-whatsapp-keyboard',
    regionTag: 'India-First',
    badge: 'Guide · India Blue-Ocean Workflow',
    cardTitle: 'Send Dynamic UPI QR Codes in WhatsApp',
    cardDesc: 'The fastest Android way to generate exact-amount UPI QR images (GPay, PhonePe, Paytm) right inside WhatsApp—no gallery hunting.',
    title: 'How to Send Dynamic UPI QR Codes in WhatsApp',
    metaDescription:
      'Step-by-step guide to creating and sending exact-amount dynamic UPI QR codes directly inside WhatsApp on Android using Keydex—no separate QR app needed.',
    h1: 'How to Send Dynamic UPI QR Codes Directly From Your WhatsApp Keyboard',
    answerFirst:
      'Most Android keyboards like Gboard cannot generate dynamic, amount-embedded UPI QR images natively. With Keydex Keyboard, you add your UPI ID once locally, then type "bill 1500" or "split 600 4" inside WhatsApp to generate a scannable QR code image pre-filled with the exact amount for GPay, PhonePe, or Paytm—and insert it in one tap.',
    darkImg: '/screenshots/v2/dark/product-catalog.webp',
    lightImg: '/screenshots/v2/light/product-catalog.webp',
    imageAlt: 'Generating a dynamic ₹15,700 UPI QR and bill receipt directly inside WhatsApp with Keydex',
    highlights: [
      {
        title: 'Why Static Gallery QRs Cause Mistakes',
        desc: 'With a static screenshot, customers have to manually type the amount and often underpay or ask you to confirm totals twice.',
      },
      {
        title: 'Dynamic Exact-Amount QR Works Everywhere',
        desc: 'Scanning a dynamic Keydex QR opens GPay, PhonePe, Paytm, or BHIM with your name and exact rupee amount already locked in.',
      },
    ],
    steps: [
      {
        title: 'Install Keydex & enable the keyboard',
        desc: 'Download Keydex from Google Play and follow the 2-step activation flow inside onboarding.',
      },
      {
        title: 'Set your UPI ID in Business Profile',
        desc: 'Enter your VPA (e.g., name@okaxis or shop@ybl) and pick INR. Everything saves locally in encrypted Keystore storage.',
      },
      {
        title: 'Type "bill [amount]" inside WhatsApp',
        desc: 'For example, type "bill 1500" in any chat. Keydex shows an instant [ QR ₹1,500 ] chip and a [ ₹1,500 + UPI ] receipt chip.',
      },
      {
        title: 'Tap once to send the QR (and receipt)',
        desc: 'Tap the QR chip to drop the live PNG directly into WhatsApp via commitContent. Keydex pins the matching bill text right after for a 2-tap checkout.',
      },
    ],
    sections: [
      {
        heading: 'How This Compares to Gboard Clipboard Workarounds',
        body: 'Many guides suggest saving a static UPI QR screenshot and pinning it inside Gboard’s clipboard. That works only for one fixed blank QR, breaks whenever you clear clipboard pins, and never embeds the exact invoice amount or receipt breakdown. Generating dynamic QRs inside Keydex handles changing totals, splits, and multi-item catalogs cleanly.',
      },
      {
        heading: 'Is It Safe to Save Your UPI ID in a Keyboard?',
        body: 'Your UPI ID (VPA) is strictly a receive-only address—nobody can withdraw money from it. Still, Keydex encrypts your Business Profile on-device using Android Keystore AES-256-GCM and never uploads it to developer servers.',
      },
    ],
    faqs: [
      {
        question: 'Does the buyer need Keydex installed to scan the UPI QR?',
        answer:
          'No. Keydex sends a standard PNG QR code image using the official NPCI upi://pay format, so any UPI app (GPay, PhonePe, Paytm, BHIM, Amazon Pay, Cred) scans it normally.',
      },
      {
        question: 'Can I split a group dinner bill with dynamic UPI QRs?',
        answer:
          'Yes. Type "split 1200 4" in WhatsApp to get ₹300 per person plus a dynamic ₹300 QR chip ready to send.',
      },
    ],
    related: [
      {
        label: 'UPI QR & Billing Keyboard Feature',
        href: '/features/upi-qr-billing-keyboard',
        desc: 'See all billing templates and supported payment rails.',
      },
      {
        label: 'For Indian WhatsApp Sellers',
        href: '/for/indian-whatsapp-sellers',
        desc: 'Use Product Catalog + Bill +UPI for customer orders.',
      },
      {
        label: 'Keydex vs Gboard',
        href: '/compare/keydex-vs-gboard',
        desc: 'Why Keydex replaces static clipboard hacks.',
      },
    ],
  },
  {
    category: 'guides',
    slug: 'share-aadhaar-pan-ifsc-safely',
    regionTag: 'India-First',
    badge: 'Guide · Indian Everyday Privacy',
    cardTitle: 'Save Aadhaar, PAN & IFSC Offline Safely',
    cardDesc: 'How to store repeated Indian ID numbers, bank details, and addresses for 1-tap typing without cloud notes or trackers.',
    title: 'Save & Type Aadhaar, PAN & IFSC Offline Safely',
    metaDescription:
      'Stop keeping Aadhaar, PAN, and bank IFSC in unsecured cloud notes. Save them locally with AES-256-GCM encryption and paste in 1 tap on Android with Keydex.',
    h1: 'How to Save & Paste Aadhaar, PAN, Bank IFSC & Addresses Safely Offline',
    answerFirst:
      'Instead of leaving Aadhaar, PAN, GSTIN, or bank IFSC numbers inside cloud-synced notes or WhatsApp "Message Yourself" chats, save them once inside Keydex on Android. Keydex encrypts text shortcuts locally using Android Keystore AES-256-GCM with zero cloud sync, letting you type a keyword like "PAN" or "IFSC" and paste cleanly in one tap.',
    darkImg: '/screenshots/v2/dark/text-shortcut.webp',
    lightImg: '/screenshots/v2/light/text-shortcut.webp',
    imageAlt: 'Keydex inserting a saved address shortcut privately from on-device encrypted storage',
    highlights: [
      {
        title: 'Always Verify Masked vs. Full ID Sharing',
        desc: 'Only share full ID numbers with trusted recipients. You can store both a masked reference and your official details separately.',
      },
      {
        title: 'Zero Cloud Exposure',
        desc: 'Keydex sets android:allowBackup="false" and stores text inside Keystore-backed AES-256-GCM storage—never synced to a remote server.',
      },
    ],
    steps: [
      {
        title: 'Open Keydex and pick an ID or Bank template',
        desc: 'Tap Add Shortcut and choose Aadhaar, PAN, Driving Licence, Bank Details, or a custom text entry.',
      },
      {
        title: 'Set a memorable short keyword',
        desc: 'Use clean uppercase or lowercase triggers like "PAN", "IFSC", "ADDR", or "GST".',
      },
      {
        title: 'Type the keyword inside any form or chat',
        desc: 'Keydex displays a compact, word-boundary-safe preview pill. Tap once to replace the keyword with the full saved value.',
      },
    ],
    sections: [
      {
        heading: 'Why "Message Yourself" on WhatsApp Isn’t Ideal',
        body: 'Searching old self-chats or generic cloud notes exposes sensitive numbers to account backups and clumsy copy-paste loops. Keeping ID numbers and card photos in encrypted on-device storage reduces friction while keeping data strictly under your control.',
      },
    ],
    faqs: [
      {
        question: 'Can I wipe all saved IDs instantly if needed?',
        answer:
          'Yes. Keydex includes an irreversible Slide-to-Erase wipe inside Settings that permanently clears saved text shortcuts, clipboard history, lexicon, and sandboxed files.',
      },
    ],
    related: [
      {
        label: 'Private Offline Keyboard Architecture',
        href: '/features/private-offline-keyboard',
        desc: 'Full technical details on Keystore encryption and sandboxing.',
      },
      {
        label: 'Photo & PDF Keyboard',
        href: '/features/photo-and-pdf-keyboard',
        desc: 'Attach private ID card photos without scanning your Gallery.',
      },
    ],
  },
  {
    category: 'guides',
    slug: 'hinglish-typing-no-autocorrect',
    regionTag: 'India-First',
    badge: 'Guide · Indian Typing Comfort',
    cardTitle: 'Hinglish Typing Without Bad Autocorrect',
    cardDesc: 'Why standard autocorrect ruins Hinglish, Roman Urdu, and Kannada chats—and how Keydex keeps suggestions tappable without overwriting words.',
    title: 'Hinglish Typing Keyboard Without Bad Autocorrect',
    metaDescription:
      'Tired of autocorrect changing Hinglish words like "nahi", "kya", or "bhai"? Keydex defaults auto-correction OFF while keeping smart suggestions tappable.',
    h1: 'How to Type Hinglish on Android Without Annoying Autocorrect',
    answerFirst:
      'If standard keyboards keep changing Hinglish, Roman Urdu, or Romanized regional words ("kya" → "key", "nahi" → "nail") every time you tap Space, Keydex fixes this by default. Auto-Correction starts OFF so your exact words stay intact, while the 3-slot predictive bar keeps optional word completions and your personal vocabulary one tap away.',
    darkImg: '/screenshots/v2/dark/keyboard.webp',
    lightImg: '/screenshots/v2/light/keyboard.webp',
    imageAlt: 'Keydex minimalist keyboard with 3-slot predictive bar and clean key spacing for Hinglish typing',
    highlights: [
      {
        title: 'Auto-Correction OFF by Default',
        desc: 'Hit Spacebar with confidence—Romanized words, Indian names, and custom shortcut keywords never get overwritten unexpectedly.',
      },
      {
        title: 'Adaptive On-Device Lexicon',
        desc: 'Keydex learns your frequent Hinglish words and word-pairs locally (encrypted on device) and promotes them only after you type them 3+ times.',
      },
      {
        title: 'Long-Press to Forget Typos',
        desc: 'Accidentally learned a typo? Long-press Slot 2 or Slot 3 in the candidate bar to forget that word or word-pair immediately.',
      },
    ],
    sections: [
      {
        heading: 'Built for Code-Switching Chats Across India',
        body: 'Millions of people in India mix English with Hindi, Urdu, Kannada, Marathi, Tamil, or Telugu inside the same sentence. Aggressive English autocorrect makes every reply feel like a battle. Keydex keeps typing calm, preserves Instagram-style next-word predictions even where host apps disable them, and gives you full manual control.',
      },
    ],
    faqs: [
      {
        question: 'Can I turn Auto-Correction ON if I only type strict English?',
        answer:
          'Yes. Auto-Correction can be toggled ON anytime inside Keyboard Preferences → Typing, and it still automatically skips saved shortcuts, passwords, URLs, and emails.',
      },
    ],
    related: [
      {
        label: 'Keydex vs Gboard',
        href: '/compare/keydex-vs-gboard',
        desc: 'Compare Hinglish defaults, shortcuts, and Translate.',
      },
      {
        label: 'Android Text Expander Keyboard',
        href: '/features/text-expander-android',
        desc: 'Combine clean typing with 1-tap text and number shortcuts.',
      },
    ],
  },
  {
    category: 'guides',
    slug: 'send-photos-pdfs-android-keyboard',
    regionTag: 'Universal',
    badge: 'Guide · Zero-Gallery Workflow',
    cardTitle: 'Send Photos & PDFs From Android Keyboard',
    cardDesc: 'A practical setup guide to dispatching ID scans, visiting cards, menus, and PDF brochures right from your keyboard.',
    title: 'How to Send Photos & PDFs From Android Keyboard',
    metaDescription:
      'Learn how to attach saved photos, ID cards, visiting cards, and PDF documents straight from your Android keyboard into WhatsApp and Telegram with Keydex.',
    h1: 'How to Send Saved Photos & PDFs Directly From Your Android Keyboard',
    answerFirst:
      'To send recurring photos or PDFs without opening your Gallery or File Manager, save them once as media shortcuts inside Keydex Keyboard on Android. Keydex uses the system Photo/Document picker, stores a private local copy, renders Page-1 PDF previews offline, and drops files straight into active chats when you type your trigger keyword.',
    darkImg: '/screenshots/v2/dark/my-photo.webp',
    lightImg: '/screenshots/v2/light/my-photo.webp',
    imageAlt: 'Sending a saved photo directly from Keydex keyboard thumbnail pill without opening Gallery',
    highlights: [
      {
        title: 'Ideal for Menus, Rate Cards & Resumes',
        desc: 'Save multi-page PDFs once—type "MENU" or "RESUME" inside any chat to share immediately.',
      },
      {
        title: 'Persistent Sandbox Storage',
        desc: 'Even if you declutter your Downloads folder later, Keydex keeps its own private sandbox copy ready (and cleans up unreferenced files automatically on delete).',
      },
    ],
    steps: [
      {
        title: 'Open Keydex → Add Shortcut',
        desc: 'Choose Photo or PDF document shortcut and pick the file using Android’s built-in picker.',
      },
      {
        title: 'Assign a short trigger keyword',
        desc: 'Examples: "CARD" for visiting card, "MENU" for restaurant PDF, "DL" for driving licence.',
      },
      {
        title: 'Type the keyword inside WhatsApp or Telegram',
        desc: 'Tap the thumbnail pill (or Page-1 PDF preview card) to dispatch the file directly into the chat.',
      },
    ],
    sections: [
      {
        heading: 'Add Your Top 5 Shortcuts to the Spacebar Quick Wheel',
        body: 'Once saved, pin your most-used photo or PDF shortcuts to the 5-slot Spacebar Quick Wheel. Holding the outer corner of the spacebar for 260ms fans them out under your thumb so you don’t even have to type the keyword.',
      },
    ],
    faqs: [
      {
        question: 'Does Keydex compress my PDF or modify document text?',
        answer:
          'No. Keydex renders Page 1 locally strictly for the preview thumbnail and shares the original PDF file intact via Android FileProvider.',
      },
    ],
    related: [
      {
        label: 'Photo, PDF & Signature Keyboard',
        href: '/features/photo-and-pdf-keyboard',
        desc: 'Explore all rich media capabilities and Draw pad.',
      },
      {
        label: 'Keydex vs Texpand',
        href: '/compare/keydex-vs-texpand',
        desc: 'Why native PDF + signature support beats text-only expanders.',
      },
    ],
  },
  {
    category: 'guides',
    slug: 'split-bills-in-whatsapp-chat',
    regionTag: 'India & Global',
    badge: 'Guide · Group Expenses',
    cardTitle: 'Split Bills Directly in WhatsApp Chat',
    cardDesc: 'Type "split 600 4" or "split 70 x 4" to calculate per-person shares and send clean split slips with exact payment QRs.',
    title: 'How to Split Bills Directly Inside WhatsApp Chat',
    metaDescription:
      'Calculate equal shares and send exact-amount payment requests or dynamic UPI QRs directly inside WhatsApp group chats using Keydex’s offline split tool.',
    h1: 'How to Split Group Bills Inside WhatsApp Without Leaving Chat',
    answerFirst:
      'Inside Keydex Keyboard on Android, typing natural phrases like "split 1200 4", "split 100+50 3", or "split 70 x 4" calculates each person’s exact share right above the keys. Tap the [ SPLIT ] receipt pill to drop a clear breakdown into WhatsApp—plus a dynamic UPI QR chip pre-filled with that exact per-person amount.',
    darkImg: '/screenshots/v2/dark/calculator.webp',
    lightImg: '/screenshots/v2/light/calculator.webp',
    imageAlt: 'Splitting expenses directly inside WhatsApp using Keydex math and billing tools',
    highlights: [
      {
        title: 'Quick Presets for Fast Tables',
        desc: 'Type just "split 1000" to get instant ÷2, ÷3, and ÷4 share options right in the suggestion bar.',
      },
      {
        title: 'Supports Math & Number Words',
        desc: 'Handles phrases like "split 4 into 600", "split 600 by four people", "split 100+50 3", and "split 70 x 4".',
      },
    ],
    steps: [
      {
        title: 'Open your group chat and type the split phrase',
        desc: 'Example: "split 2400 4" for a ₹2,400 dinner split four ways.',
      },
      {
        title: 'Tap the [ SPLIT ] pill to post the summary',
        desc: 'Drops a clean per-person breakdown directly into the message box.',
      },
      {
        title: 'Tap the pinned QR chip (India) or Pay link',
        desc: 'Everyone scans the ₹600 QR with GPay, PhonePe, or Paytm—zero awkward rounding or manual entry.',
      },
    ],
    sections: [
      {
        heading: 'No Extra Split App Required for Quick Outings',
        body: 'You don’t need every friend to install a dedicated expense tracker just to settle lunch, cab fares, or shared groceries. Keydex computes the share inside the chat where the conversation is already happening.',
      },
    ],
    faqs: [
      {
        question: 'Can I use the split engine with currencies other than INR?',
        answer:
          'Yes. It works with all 10 supported currencies (INR, USD, EUR, GBP, CAD, AUD, AED, SGD, JPY, SAR) and pairs with UPI, PayPal, Venmo, Cash App, Revolut, or custom links.',
      },
    ],
    related: [
      {
        label: 'In-Keyboard Calculator & Math',
        href: '/features/in-keyboard-calculator',
        desc: 'Use the 5-row BigDecimal calculator for custom splits.',
      },
      {
        label: 'Send Dynamic UPI QR Codes in WhatsApp',
        href: '/guides/send-upi-qr-code-whatsapp-keyboard',
        desc: 'Set up your UPI ID once for 1-tap collection.',
      },
    ],
  },
];

export const ALL_SEO_PAGES: SeoPageEntry[] = [
  ...FEATURE_PAGES,
  ...USE_CASE_PAGES,
  ...GUIDE_PAGES,
];

export function getSeoPage(category: SeoPageCategory, slug: string): SeoPageEntry | undefined {
  return ALL_SEO_PAGES.find((p) => p.category === category && p.slug === slug);
}
