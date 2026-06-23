import { CampaignConfig } from '../../types';

export const backToSchoolCampaign: CampaignConfig = {
  id: 'BACK_TO_SCHOOL',
  label: '✏️ Back to School',
  theme: {
    primary: '#1565C0',         // intense blue
    background: '#FFFDE7',      // bright yellow-cream
    accent: '#F9A825',          // yellow accent
    text_primary: '#0D1B4B',
    text_secondary: '#1976D2',
    card_background: '#FFFFFF',
  },
  overlay: {
    type: 'FULL_SCREEN_OVERLAY',
    campaign_id: 'BACK_TO_SCHOOL',
    animation_url: require('../../../assets/animations/back_to_school.json'),
    animation_type: 'lottie',
    // Use any free Lottie with paper planes / pencils from lottiefiles.com
    // Suggested search: "pencil flying" or "school doodle" on lottiefiles.com
  },
  extra_sections: [
    {
      type: 'DYNAMIC_COLLECTION',
      id: 'bts-lunchboxes',
      theme_label: '🎒 Lunchboxes & Bags',
      subtitle: 'Back to school essentials',
      items: [
        { id: 'bts1', name: 'Superhero Lunchbox', price: 299, image_url: 'https://images.unsplash.com/photo-1601000676451-b0db3dc02b80?w=400&q=80', action: { type: 'ADD_TO_CART', payload: { id: 'bts1' } } },
        { id: 'bts2', name: 'Yellow Backpack', price: 999, original_price: 1299, badge: 'HOT', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80', action: { type: 'ADD_TO_CART', payload: { id: 'bts2' } } },
        { id: 'bts3', name: 'Water Bottle', price: 499, image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80', action: { type: 'ADD_TO_CART', payload: { id: 'bts3' } } },
        { id: 'bts4', name: 'Pencil Box', price: 150, image_url: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80', action: { type: 'ADD_TO_CART', payload: { id: 'bts4' } } }
      ]
    }
  ]
};
