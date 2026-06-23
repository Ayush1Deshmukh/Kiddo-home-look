import { router } from 'expo-router';
import { Action, ActionType } from '../types';
import { useCartStore } from '../store/cartStore';
import { Alert } from 'react-native';

// This function is called by EVERY interactive component in the app.
// It is the single point of truth for all user actions.
export function handleAction(action: Action): void {
  // Type-guard: if action is undefined/null, bail out gracefully
  if (!action?.type) {
    if (__DEV__) console.warn('[ActionDispatcher] Received action with no type');
    return;
  }

  switch (action.type as ActionType) {

    case 'ADD_TO_CART': {
      const productId = action.payload['id'] as string;
      if (!productId) {
        if (__DEV__) console.warn('[ActionDispatcher] ADD_TO_CART missing product id');
        return;
      }
      // Directly call Zustand store without going through React hook
      useCartStore.getState().addItem(productId);
      break;
    }

    case 'DEEP_LINK': {
      const url = action.payload['url'] as string;
      if (!url) return;
      // expo-router handles all navigation
      router.push(url as any);
      break;
    }

    case 'APPLY_MYSTERY_GIFT_COUPON': {
      const couponCode = action.payload['coupon_code'] as string;
      const productId = action.payload['id'] as string;
      // In production: call API. In this demo: show confirmation.
      Alert.alert(
        '🎁 Mystery Gift!',
        `Coupon "${couponCode}" applied! Your mystery discount has been unlocked.`,
        [{ text: 'Woohoo! 🎉', onPress: () => useCartStore.getState().addItem(productId) }]
      );
      break;
    }

    case 'BOOK_EVENT': {
      const eventName = action.payload['event'] as string;
      const eventId = action.payload['id'] as string;
      Alert.alert(
        '🦁 Book Event',
        `Booking "${eventName}"... Redirecting to payment.`,
        [{ text: 'Continue', onPress: () => router.push(`/events/${eventId}` as any) }]
      );
      break;
    }

    case 'OPEN_MODAL': {
      const modalId = action.payload['modal_id'] as string;
      router.push(`/modal/${modalId}` as any);
      break;
    }

    default: {
      // Unknown action type — log in dev, ignore in production
      if (__DEV__) {
        console.warn(`[ActionDispatcher] Unknown action type: "${action.type}"`, action.payload);
      }
    }
  }
}
