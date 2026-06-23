import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
import { useCartStore, selectTotalCount } from '../../store/cartStore';
import { useTheme } from '../../context/ThemeContext';
import { router } from 'expo-router';

const CartBadge: React.FC = () => {
  const theme = useTheme();
  const totalCount = useCartStore(selectTotalCount);

  const scale = useSharedValue(1);

  useEffect(() => {
    if (totalCount > 0) {
      scale.value = withSequence(
        withSpring(1.5, { damping: 10, stiffness: 300 }),
        withSpring(1, { damping: 12 })
      );
    }
  }, [totalCount, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <TouchableOpacity onPress={() => router.push('/cart')} style={styles.container}>
      <Image 
        source={{ uri: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shopping%20cart/3D/shopping_cart_3d.png' }} 
        style={styles.icon} 
      />
      {totalCount > 0 && (
        <Animated.View style={[styles.badge, animatedStyle, { backgroundColor: theme.primary }]}>
          <Text style={styles.badgeText}>{totalCount > 99 ? '99+' : totalCount}</Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { padding: 8, position: 'relative' },
  icon: { width: 32, height: 32 },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '800' },
});

export default React.memo(CartBadge);
