export interface FAQItem {
  question: string;
  answer: string;
  highlight?: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'How secure are my saved shortcuts, text, and files?',
    answer:
      'Your text shortcuts and clipboard history are AES-256-GCM encrypted via Android Keystore, and your saved photos, PDFs, and learned words remain inside local app-private sandbox storage. Keydex has zero cloud shortcut sync, zero Accessibility service access, and zero keystroke tracking. Network access is used solely by Google Play Billing and RevenueCat to verify optional Pro purchases.',
    highlight: 'Local-First On-Device Encryption',
  },
  {
    question: 'Do I have to switch back to Gboard or another keyboard for regular typing?',
    answer:
      'No. Keydex is built as your primary daily keyboard with adaptive swipe typing, spacebar cursor trackpad, tactile haptics, and a 9-tab offline emoji picker. Auto-correction defaults to OFF so Hinglish, Romanized languages, and custom shortcuts are never overwritten while suggestions stay tappable.',
    highlight: 'Full-Time Daily Keyboard',
  },
  {
    question: 'Can Keydex really send dynamic UPI QR codes, PayPal links, and PDFs inside WhatsApp?',
    answer:
      'Yes. Type phrases like "bill 1500" or "split 600 4" to generate an itemized receipt plus a live UPI QR code image (India) or payment links for PayPal, Venmo, Cash App, Revolut, and custom URLs across 10 currencies. Saved photos, signatures, and PDFs drop directly into chats in one tap via Android commitContent.',
    highlight: 'UPI QR + Global Payment Rails',
  },
  {
    question: 'Does Keydex work across all apps or only WhatsApp?',
    answer:
      'Everywhere you can type on Android. Whether you reply in WhatsApp, Instagram DMs, Telegram, Gmail, Slack, SMS, or Chrome, Keydex works natively inside the text field without requiring Accessibility permissions.',
    highlight: 'Universal App Compatibility',
  },
  {
    question: 'How does sending documents or photos without opening the gallery work?',
    answer:
      'You pick your important image or PDF once using the zero-permission Android system Photo or Document Picker. Keydex stores a private local copy inside the app sandbox and shows a crisp thumbnail pill whenever you type your keyword, letting you insert it directly into chat in one tap.',
    highlight: 'Zero Gallery Hunting',
  },
  {
    question: 'Which mobile platforms are supported, and is there a free plan?',
    answer:
      'Keydex is live now on Android via Google Play, with an iPhone (iOS) keyboard version in development and available for waitlist signup. The free plan includes full typing, swipe-to-type, clipboard manager, OTP detection, link tracking cleaner, emoji picker, and 2 saved shortcuts; Keydex Pro unlocks unlimited shortcuts, Quick Contacts, Catalog, Billing/QR, Calculator, Quick Wheel, and Draw & Sign.',
    highlight: 'Live on Android · iOS Coming Soon',
  },
];
