import React, { useCallback, useRef } from 'react';
import { View, Text, Image, Pressable, StyleSheet, Platform } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { ProductItem } from '../../types';
import { handleAction } from '../../dispatcher/actionDispatcher';
import { useCartStore, selectItemCount } from '../../store/cartStore';
import { useTheme } from '../../context/ThemeContext';

interface Props {
  item: ProductItem;
  width: number | string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ProductCard: React.FC<Props> = ({ item, width }) => {
  const theme = useTheme();
  const cartCount = useCartStore(selectItemCount(item.id));
  const triggerFly = useCartStore(state => state.triggerFly);
  const imageRef = useRef<View>(null);
  
  const scale = useSharedValue(1);

  const onAddToCart = useCallback(() => {
    // Measure image globally and trigger root animation
    imageRef.current?.measureInWindow((x, y, w, h) => {
      triggerFly(item.image_url, x, y, w, h);
    });
    handleAction(item.action);
  }, [item.action, item.image_url, triggerFly]);

  const onPressIn = useCallback(() => { scale.value = withSpring(0.92); }, [scale]);
  const onPressOut = useCallback(() => { scale.value = withSpring(1); }, [scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const hasDiscount = item.original_price && item.original_price > item.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - item.price / item.original_price!) * 100)
    : 0;

  return (
    <View style={[styles.card, { width, backgroundColor: theme.card_background ?? '#FFF' }]}>
      {item.badge && (
        <View style={[styles.badge, { backgroundColor: theme.accent ?? theme.primary }]}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      )}

      <View ref={imageRef} collapsable={false}>
        <Image
          source={{ uri: item.image_url }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text_primary ?? '#1A1A1A' }]} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: theme.primary }]}>₹{item.price}</Text>
          {hasDiscount && <Text style={styles.originalPrice}>₹{item.original_price}</Text>}
          {hasDiscount && discountPercent > 0 && (
            <Text style={[styles.discount, { color: theme.accent ?? theme.primary }]}>
              {discountPercent}% OFF
            </Text>
          )}
        </View>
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
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16, // more bubble-like
    padding: 10,
    margin: 6,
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
  badge: {
    position: 'absolute',
    top: -6,
    left: 10,
    zIndex: 2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  image: { width: '100%', height: 160, borderRadius: 12, marginBottom: 12 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', marginBottom: 6, lineHeight: 18, color: '#333' },
  priceRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  price: { fontSize: 17, fontWeight: '800', color: '#111' },
  originalPrice: { fontSize: 12, color: '#A0A0A0', textDecorationLine: 'line-through' },
  discount: { fontSize: 11, fontWeight: '800' },
  addButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 8, 
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { transition: 'background-color 0.2s ease' as any }
    })
  },
  addButtonText: { fontSize: 14, fontWeight: '800', letterSpacing: 0.5 },
});

export default React.memo(ProductCard);
