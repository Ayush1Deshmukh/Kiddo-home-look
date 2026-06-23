import { SDUIPayload } from '../types';

export const mockPayload: SDUIPayload = {
  version: '2.1.0',
  theme: {
    primary: '#FF9933',
    background: '#FFF5E6',
    accent: '#E85D24',
    text_primary: '#2C2C2A',
    text_secondary: '#73726C',
    card_background: '#FFFFFF',
  },
  meta: {
    total_sections: 12,
    generated_at: new Date().toISOString(),
  },
  sections: [
    // 1. Hero banner — first thing user sees
    {
      type: 'BANNER_HERO',
      id: 'banner-diwali-2024',
      image_url: 'https://picsum.photos/seed/diwali/800/300',
      title: '🪔 Diwali Sale is LIVE!',
      subtitle: 'Up to 50% off on all baby essentials',
      cta_label: 'Shop Now',
      action: { type: 'DEEP_LINK', payload: { url: '/sale/diwali' } },
    },

    // 2. Dynamic horizontal collection
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'dc-summer-essentials',
      theme_label: 'Summer Essentials ☀️',
      subtitle: 'Beat the heat with the best picks',
      items: [
        { id: 'p-001', name: 'Baby Sunscreen SPF50', price: 299, original_price: 450, image_url: 'https://picsum.photos/seed/p001/200/200', badge: 'BESTSELLER', action: { type: 'ADD_TO_CART', payload: { id: 'p-001' } } },
        { id: 'p-002', name: 'Inflatable Pool Toy', price: 549, image_url: 'https://picsum.photos/seed/p002/200/200', badge: 'NEW', action: { type: 'ADD_TO_CART', payload: { id: 'p-002' } } },
        { id: 'p-003', name: 'Kids Water Bottle 500ml', price: 199, original_price: 299, image_url: 'https://picsum.photos/seed/p003/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-003' } } },
        { id: 'p-004', name: 'UV Protection Swim Suit', price: 799, image_url: 'https://picsum.photos/seed/p004/200/200', badge: 'HOT', action: { type: 'ADD_TO_CART', payload: { id: 'p-004' } } },
        { id: 'p-005', name: 'Beach Sand Toys Set', price: 349, image_url: 'https://picsum.photos/seed/p005/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-005' } } },
        { id: 'p-006', name: 'Kids Sunglasses UV400', price: 249, original_price: 399, image_url: 'https://picsum.photos/seed/p006/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-006' } } },
      ],
    },

    // 3. Product grid
    {
      type: 'PRODUCT_GRID_2X2',
      id: 'grid-top-picks',
      section_title: '⭐ Top Picks This Week',
      items: [
        { id: 'p-010', name: 'Organic Baby Food 6-Pack', price: 599, original_price: 799, image_url: 'https://picsum.photos/seed/p010/200/200', badge: 'ORGANIC', action: { type: 'ADD_TO_CART', payload: { id: 'p-010' } } },
        { id: 'p-011', name: 'Soft Silicone Teether', price: 149, image_url: 'https://picsum.photos/seed/p011/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-011' } } },
        { id: 'p-012', name: 'Cotton Muslin Swaddle', price: 399, original_price: 599, image_url: 'https://picsum.photos/seed/p012/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-012' } } },
        { id: 'p-013', name: 'Baby Monitor WiFi', price: 2499, image_url: 'https://picsum.photos/seed/p013/200/200', badge: 'PREMIUM', action: { type: 'ADD_TO_CART', payload: { id: 'p-013' } } },
      ] as [any, any, any, any],
    },

    // 4. Second banner
    {
      type: 'BANNER_HERO',
      id: 'banner-snacks',
      image_url: 'https://picsum.photos/seed/snacks/800/250',
      title: 'Healthy Snacks Under ₹99',
      subtitle: 'Doctor-approved, kid-approved',
      cta_label: 'Explore',
      action: { type: 'DEEP_LINK', payload: { url: '/category/snacks' } },
    },

    // 5. Snacks under 99 collection
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'dc-snacks-99',
      theme_label: 'Snacks Under ₹99 🍎',
      items: [
        { id: 'p-020', name: 'Millet Puffs Cheese', price: 89, image_url: 'https://picsum.photos/seed/p020/200/200', badge: '₹89', action: { type: 'ADD_TO_CART', payload: { id: 'p-020' } } },
        { id: 'p-021', name: 'Fruit Crush Pouch', price: 49, image_url: 'https://picsum.photos/seed/p021/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-021' } } },
        { id: 'p-022', name: 'Ragi Cookies Pack', price: 79, original_price: 99, image_url: 'https://picsum.photos/seed/p022/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-022' } } },
        { id: 'p-023', name: 'Mini Rice Cakes', price: 65, image_url: 'https://picsum.photos/seed/p023/200/200', badge: 'NEW', action: { type: 'ADD_TO_CART', payload: { id: 'p-023' } } },
        { id: 'p-024', name: 'Veggie Straws', price: 99, image_url: 'https://picsum.photos/seed/p024/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-024' } } },
      ],
    },

    // 6. Another grid
    {
      type: 'PRODUCT_GRID_2X2',
      id: 'grid-feeding',
      section_title: '🍼 Feeding Essentials',
      items: [
        { id: 'p-030', name: 'Anti-Colic Bottle Set', price: 699, image_url: 'https://picsum.photos/seed/p030/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-030' } } },
        { id: 'p-031', name: 'Silicone Bib with Pocket', price: 249, original_price: 349, image_url: 'https://picsum.photos/seed/p031/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-031' } } },
        { id: 'p-032', name: 'Electric Breast Pump', price: 3499, image_url: 'https://picsum.photos/seed/p032/200/200', badge: 'PREMIUM', action: { type: 'ADD_TO_CART', payload: { id: 'p-032' } } },
        { id: 'p-033', name: 'Baby Food Maker 4-in-1', price: 2199, original_price: 2999, image_url: 'https://picsum.photos/seed/p033/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-033' } } },
      ] as [any, any, any, any],
    },

    // 7. Lunchboxes collection (campaign-adjacent)
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'dc-lunchboxes',
      theme_label: 'Lunchboxes & School Bags 🎒',
      items: [
        { id: 'p-040', name: 'Insulated Steel Lunchbox', price: 449, image_url: 'https://picsum.photos/seed/p040/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-040' } } },
        { id: 'p-041', name: 'Cartoon Print Backpack', price: 799, original_price: 1099, image_url: 'https://picsum.photos/seed/p041/200/200', badge: 'HOT', action: { type: 'ADD_TO_CART', payload: { id: 'p-041' } } },
        { id: 'p-042', name: 'Water-Proof Pencil Case', price: 149, image_url: 'https://picsum.photos/seed/p042/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-042' } } },
        { id: 'p-043', name: '3-Tier Bento Box', price: 299, image_url: 'https://picsum.photos/seed/p043/200/200', badge: 'NEW', action: { type: 'ADD_TO_CART', payload: { id: 'p-043' } } },
      ],
    },

    // 8. Third banner
    {
      type: 'BANNER_HERO',
      id: 'banner-safety',
      image_url: 'https://picsum.photos/seed/safety/800/250',
      title: 'Baby Safety Essentials',
      subtitle: 'Protect what matters most',
      cta_label: 'Browse',
      action: { type: 'DEEP_LINK', payload: { url: '/category/safety' } },
    },

    // 9. Safety products grid
    {
      type: 'PRODUCT_GRID_2X2',
      id: 'grid-safety',
      section_title: '🛡️ Safety First',
      items: [
        { id: 'p-050', name: 'Baby Gate Retractable', price: 1299, image_url: 'https://picsum.photos/seed/p050/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-050' } } },
        { id: 'p-051', name: 'Corner & Edge Guards 12pc', price: 199, image_url: 'https://picsum.photos/seed/p051/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-051' } } },
        { id: 'p-052', name: 'Socket Safety Covers 10pc', price: 99, image_url: 'https://picsum.photos/seed/p052/200/200', badge: '₹99', action: { type: 'ADD_TO_CART', payload: { id: 'p-052' } } },
        { id: 'p-053', name: 'Baby Knee Pad Crawling Set', price: 349, original_price: 499, image_url: 'https://picsum.photos/seed/p053/200/200', action: { type: 'ADD_TO_CART', payload: { id: 'p-053' } } },
      ] as [any, any, any, any],
    },

    // 10. Mystery gift collection
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'dc-mystery',
      theme_label: '🎁 Mystery Gift Picks',
      subtitle: 'Apply mystery coupon to unlock price',
      items: [
        { id: 'p-060', name: 'Surprise Toy Box Age 2+', price: 999, image_url: 'https://picsum.photos/seed/p060/200/200', badge: 'MYSTERY', action: { type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { id: 'p-060', coupon_code: 'MYSTGIFT60' } } },
        { id: 'p-061', name: 'Carnival Activity Kit', price: 1299, image_url: 'https://picsum.photos/seed/p061/200/200', badge: 'MYSTERY', action: { type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { id: 'p-061', coupon_code: 'MYSTGIFT61' } } },
        { id: 'p-062', name: 'Art & Craft Mega Pack', price: 799, original_price: 1199, image_url: 'https://picsum.photos/seed/p062/200/200', action: { type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { id: 'p-062', coupon_code: 'MYSTGIFT62' } } },
        { id: 'p-063', name: 'Musical Instrument Set', price: 1499, image_url: 'https://picsum.photos/seed/p063/200/200', badge: 'MYSTERY', action: { type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { id: 'p-063', coupon_code: 'MYSTGIFT63' } } },
      ],
    },

    // 11. Petting zoo event — Summer Playhouse campaign specific
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'dc-events',
      theme_label: '🦁 Petting Zoo Tickets — Book Now!',
      subtitle: 'Limited slots — this weekend only',
      items: [
        { id: 'e-001', name: 'Delhi Petting Zoo — Sat', price: 399, image_url: 'https://picsum.photos/seed/e001/200/200', badge: 'SAT', action: { type: 'BOOK_EVENT', payload: { id: 'e-001', event: 'Delhi Petting Zoo Saturday' } } },
        { id: 'e-002', name: 'Delhi Petting Zoo — Sun', price: 399, image_url: 'https://picsum.photos/seed/e002/200/200', badge: 'SUN', action: { type: 'BOOK_EVENT', payload: { id: 'e-002', event: 'Delhi Petting Zoo Sunday' } } },
        { id: 'e-003', name: 'Mumbai Aquarium Tour', price: 599, image_url: 'https://picsum.photos/seed/e003/200/200', badge: 'SOLD OUT', action: { type: 'BOOK_EVENT', payload: { id: 'e-003', event: 'Mumbai Aquarium Tour' } } },
      ],
    },

    // 12. DELIBERATELY UNKNOWN TYPE — tests resilience
    // This should silently disappear from the rendered screen.
    // The registry will log a warning in dev mode and return null.
    {
      type: 'NEW_COMPONENT_V2',  // ← NOT in registry
      id: 'unknown-test-block',
      some_field: 'This block type does not exist in the registry yet',
      another_field: 42,
    },
  ],
};
