import { CampaignConfig } from '../../types';

export const mysteryCarnivalCampaign: CampaignConfig = {
  id: 'MYSTERY_GIFT_CARNIVAL',
  label: '🎪 Mystery Carnival',
  theme: {
    primary: '#B71C1C',         // carnival red
    background: '#FFF8E1',      // warm cream
    accent: '#F9A825',          // gold accent
    text_primary: '#3E0000',
    text_secondary: '#C62828',
    card_background: '#FFFFFF',
  },
  overlay: {
    type: 'FULL_SCREEN_OVERLAY',
    campaign_id: 'MYSTERY_GIFT_CARNIVAL',
    animation_url: require('../../../assets/animations/mystery_carnival.json'),
    animation_type: 'lottie',
    // Suggested search: "confetti burst" or "carnival confetti" on lottiefiles.com
  },
  extra_sections: [
    {
      type: 'BANNER_HERO',
      id: 'mystery-coupon-banner',
      title: 'Pop the Balloon!',
      subtitle: 'Click to apply your mystery gift coupon instantly',
      cta_label: 'Apply Coupon',
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
      action: { type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { code: 'MYSTERY25' } }
    }
  ]
};
