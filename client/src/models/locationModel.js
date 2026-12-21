/**
 * Store metadata and scrollytelling hero callout stages.
 * Consumed by HomeHeroSection, StoreLocationSection, and Footer.
 */
export const locationData = {
  brandName: 'Four Laban',
  tagline: 'Layered Egyptian Milk Desserts',
  landmark: 'Opp. Mandi Manzil',
  town: 'Karunagappally',
  fullAddress: 'Opp. Mandi Manzil, NH 66, Karunagappally, Kollam, Kerala 690518',
  hours: 'Daily · 12:00 PM – 12:00 AM',
  hoursNote: 'Walk-in & takeaway available late into the evening',
  phoneDisplay: '+91 98470 00000',
  phoneHref: 'tel:+919847000000',
  instagramHandle: '@fourlaban.karunagappally',
  instagramUrl: 'https://instagram.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Opp+Mandi+Manzil+Karunagappally+Kerala',
  embedUrl:
    'https://maps.google.com/maps?q=Mandi%20Manzil%20Karunagappally%20Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

/**
 * Scroll-synced callout badges overlaid on the pinned hero video.
 * Ranges represent normalized scroll progress (0.0 -> 1.0).
 */
export const heroStages = [
  {
    id: 'tri-flavor-topping',
    step: '01',
    percentLabel: '0%–25%',
    title: 'Tri-Flavor Topping',
    detail: 'Pistachio, White Chocolate & Hazelnut Milk Chocolate',
    range: [0.0, 0.25],
    position: 'top-left',
  },
  {
    id: 'golden-toasted-kunafa',
    step: '02',
    percentLabel: '25%–50%',
    title: 'Golden Toasted Kunafa',
    detail: 'Crisp Kataifi Layer',
    range: [0.25, 0.5],
    position: 'top-right',
  },
  {
    id: 'fresh-ashta-cream',
    step: '03',
    percentLabel: '50%–75%',
    title: 'Fresh Ashta Cream',
    detail: 'Silky Clotted Cream',
    range: [0.5, 0.75],
    position: 'bottom-left',
  },
  {
    id: 'milk-soaked-qashtouta',
    step: '04',
    percentLabel: '75%–100%',
    title: 'Milk-Soaked Qashtouta',
    detail: 'Signature Sponge Base',
    range: [0.75, 1.0],
    position: 'bottom-right',
  },
];
