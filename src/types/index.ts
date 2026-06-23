// ─── ACTION TYPES ───────────────────────────────────────────────────────────
// These are every possible action the server can tell the client to perform
// when a user taps something. The client's actionDispatcher handles all of them.

export type ActionType =
  | 'ADD_TO_CART'
  | 'DEEP_LINK'
  | 'APPLY_MYSTERY_GIFT_COUPON'
  | 'BOOK_EVENT'
  | 'OPEN_MODAL';

export interface Action {
  type: ActionType;
  payload: Record<string, unknown>; // flexible — server can send anything
}

// ─── PRODUCT (used inside grid + collection) ─────────────────────────────────

export interface ProductItem {
  id: string;
  name: string;
  price: number;           // in rupees
  original_price?: number; // for strikethrough discount
  image_url: string;
  badge?: string;          // e.g. "NEW", "HOT", "₹99"
  action: Action;          // what happens when user taps this product
}

// ─── SECTION BLOCK TYPES ─────────────────────────────────────────────────────
// Each block has a "type" string that the registry uses to find the right component.
// The "id" field is mandatory — used as the FlashList key.

export interface BannerHeroBlock {
  type: 'BANNER_HERO';
  id: string;
  image_url: string;
  title: string;
  subtitle?: string;
  cta_label?: string;      // call-to-action button text e.g. "Shop Now"
  action: Action;
}

export interface ProductGrid2x2Block {
  type: 'PRODUCT_GRID_2X2';
  id: string;
  section_title?: string;
  items: [ProductItem, ProductItem, ProductItem, ProductItem]; // EXACTLY 4, TypeScript enforced
}

export interface DynamicCollectionBlock {
  type: 'DYNAMIC_COLLECTION';
  id: string;
  theme_label: string;     // e.g. "Summer Essentials", "Snacks under ₹99"
  subtitle?: string;
  items: ProductItem[];    // variable length, renders as horizontal scroll
}

// ─── UNION TYPE — the registry works from this ───────────────────────────────
export type KnownSectionBlock =
  | BannerHeroBlock
  | ProductGrid2x2Block
  | DynamicCollectionBlock;

// For blocks the server sends that the client doesn't recognize yet
export interface UnknownBlock {
  type: string;  // could be anything
  id: string;
  [key: string]: unknown;
}

// The master union — what the FlashList actually receives
export type AnyBlock = KnownSectionBlock | UnknownBlock;

// ─── THEME ───────────────────────────────────────────────────────────────────
export interface ThemeConfig {
  primary: string;         // main brand color — buttons, highlights
  background: string;      // screen background color
  accent?: string;         // secondary color for badges, tags
  text_primary?: string;   // main text color
  text_secondary?: string; // subtitle, caption color
  card_background?: string;// product card background
}

// ─── CAMPAIGN OVERLAY ────────────────────────────────────────────────────────
export type CampaignId =
  | 'BACK_TO_SCHOOL'
  | 'SUMMER_PLAYHOUSE'
  | 'MYSTERY_GIFT_CARNIVAL'
  | null;

export interface CampaignOverlayConfig {
  type: 'FULL_SCREEN_OVERLAY';
  campaign_id: CampaignId;
  animation_url: any;   // URL to Lottie JSON or WebP, or require() object
  animation_type: 'lottie' | 'webp'; // tells overlay which renderer to use
}

// ─── ROOT PAYLOAD ─────────────────────────────────────────────────────────────
// This is the entire server response. The app ingests this one object.
export interface SDUIPayload {
  version: string;         // e.g. "1.0.3" — for debugging which payload is active
  theme: ThemeConfig;
  sections: AnyBlock[];
  campaign?: CampaignOverlayConfig;
  meta?: {
    total_sections: number;
    generated_at: string;  // ISO timestamp
  };
}

// ─── CAMPAIGN CONFIG (for the campaign switcher) ──────────────────────────────
export interface CampaignConfig {
  id: CampaignId;
  label: string;           // display name for switcher UI
  theme: ThemeConfig;
  overlay: CampaignOverlayConfig;
  extra_sections?: AnyBlock[]; // campaign-specific blocks injected into feed
}
