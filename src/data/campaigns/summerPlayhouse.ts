import { CampaignConfig } from '../../types';

export const summerPlayhouseCampaign: CampaignConfig = {
  id: 'SUMMER_PLAYHOUSE',
  label: '🏖️ Summer Playhouse',
  theme: {
    primary: '#0277BD',         // ocean blue
    background: '#E0F7FA',      // cool cyan background
    accent: '#00ACC1',          // teal accent
    text_primary: '#01364A',
    text_secondary: '#0288D1',
    card_background: '#F0FBFF',
  },
  overlay: {
    type: 'FULL_SCREEN_OVERLAY',
    campaign_id: 'SUMMER_PLAYHOUSE',
    animation_url: require('../../../assets/animations/summer_playhouse.json'),
    animation_type: 'lottie',
    // Suggested search: "beach ball" or "water splash" on lottiefiles.com
  },
  extra_sections: [
    {
      type: 'PRODUCT_GRID_2X2',
      id: 'summer-zoo',
      section_title: '🎟️ Petting Zoo Tickets',
      items: [
        { id: 'zoo1', name: 'Weekend Pass (Child)', price: 150, image_url: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400&q=80', action: { type: 'BOOK_EVENT', payload: { event: 'zoo', type: 'child' } } },
        { id: 'zoo2', name: 'Weekend Pass (Adult)', price: 300, image_url: 'https://images.unsplash.com/photo-1534567059665-cb52221b38f3?w=400&q=80', action: { type: 'BOOK_EVENT', payload: { event: 'zoo', type: 'adult' } } },
        { id: 'zoo3', name: 'Pony Ride Add-on', price: 99, image_url: 'https://images.unsplash.com/photo-1595186411931-d85c4dfad74d?w=400&q=80', action: { type: 'BOOK_EVENT', payload: { event: 'pony_ride' } } },
        { id: 'zoo4', name: 'Family Combo', price: 799, original_price: 900, badge: 'SAVE', image_url: 'https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?w=400&q=80', action: { type: 'BOOK_EVENT', payload: { event: 'zoo', type: 'combo' } } }
      ]
    }
  ]
};
