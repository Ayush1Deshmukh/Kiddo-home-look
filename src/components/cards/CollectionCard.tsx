import React, { useCallback } from 'react';
import { View, Text, Image, Pressable, StyleSheet, Platform } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming, Easing } from 'react-native-reanimated';
import { ProductItem } from '../../types';
import { handleAction } from '../../dispatcher/actionDispatcher';
import { useCartStore, selectItemCount } from '../../store/cartStore';
import { useTheme } from '../../context/ThemeContext';

interface Props {
  item: ProductItem;
  width: number | string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const CollectionCard: React.FC<Props> = ({ item, width }) => {
  const theme = useTheme();
  const cartCount = useCartStore(selectItemCount(item.id));
  
  const scale = useSharedValue(1);

  // Reanimated values for the "fly to basket" animation
  const flyX = useSharedValue(0);
  const flyY = useSharedValue(0);
  const flyScale = useSharedValue(0);
  const flyOpacity = useSharedValue(0);

  const onAddToCart = useCallback(() => {
    // Reset flying item position
    flyOpacity.value = 1;
    flyScale.value = 1;
    flyX.value = 0;
    flyY.value = 0;

    // Trigger smooth parabolic flight
    flyX.value = withTiming(250, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    flyY.value = withTiming(-400, { duration: 600, easing: Easing.bezier(0.25, -0.5, 0.25, 1) });
    flyScale.value = withTiming(0.2, { duration: 600 });
    flyOpacity.value = withTiming(0, { duration: 600 });

    handleAction(item.action);
  }, [item.action, flyX, flyY, flyScale, flyOpacity]);

  const onPressIn = useCallback(() => { scale.value = withSpring(0.92); }, [scale]);
  const onPressOut = useCallback(() => { scale.value = withSpring(1); }, [scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const flyStyle = useAnimatedStyle(() => ({
    opacity: flyOpacity.value,
    transform: [
      { translateX: flyX.value },
      { translateY: flyY.value },
      { scale: flyScale.value }
    ]
  }));

  const hasDiscount = item.original_price && item.original_price > item.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - item.price / item.original_price!) * 100)
    : 0;

  return (
    <View style={[styles.card, { width, backgroundColor: theme.card_background ?? '#FFF' }]}>
      
      {/* Flying Ghost Image for Basket Animation */}
      <Animated.Image 
        source={{ uri: item.image_url }} 
        style={[styles.flyingImage, flyStyle]} 
        pointerEvents="none"
      />

      <Image
        source={{ uri: item.image_url }}
        style={styles.image}
        resizeMode="cover"
      />
      
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text_primary ?? '#1A1A1A' }]} numberOfLines={2}>
          {item.name}
        </Text>
        
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: theme.primary }]}>₹{item.price}</Text>
          {hasDiscount && <Text style={styles.originalPrice}>₹{item.original_price}</Text>}
        </View>

        <AnimatedPressable
          onPress={onAddToCart}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          style={[
            styles.addButton, 
            animatedStyle,
            cartCount > 0 
              ? { backgroundColor: theme.primary, borderColor: theme.primary } 
              : { backgroundColor: '#FFF', borderColor: 'rgba(247, 90, 91, 0.3)' } // subtle Kiddo red border
          ]}
        >
          <Text style={[styles.addButtonText, { color: cartCount > 0 ? '#FFF' : theme.primary }]}>
            {cartCount > 0 ? `✓ ${cartCount}` : '+ ADD'}
          </Text>
        </AnimatedPressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 10,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    ...Platform.select({
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.03)' as any },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 }
    })
  },
  flyingImage: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    top: 20,
    left: '25%',
    zIndex: 9999,
  },
  image: { width: '100%', height: 130, borderRadius: 12, marginBottom: 12 },
  info: { flex: 1, justifyContent: 'space-between' },
  name: { fontSize: 13, fontWeight: '600', marginBottom: 6, lineHeight: 18, color: '#333' },
  priceRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  price: { fontSize: 16, fontWeight: '800', color: '#111' },
  originalPrice: { fontSize: 12, color: '#A0A0A0', textDecorationLine: 'line-through' },
  addButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    ...Platform.select({
      web: { transition: 'background-color 0.2s ease' as any }
    })
  },
  addButtonText: { fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
});

export default React.memo(CollectionCard);
