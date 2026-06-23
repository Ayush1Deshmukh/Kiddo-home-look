import React, { useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Image } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming, withRepeat, withSequence } from 'react-native-reanimated';
import { useCartStore, selectTotalCount } from '../../store/cartStore';
import { useTheme } from '../../context/ThemeContext';
import { router } from 'expo-router';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const FloatingCartButton: React.FC = () => {
  const theme = useTheme();
  const totalCount = useCartStore(selectTotalCount);

  // Entrance spring
  const translateY = useSharedValue(100);
  const scale = useSharedValue(1);
  
  // Continuous breathing for the glass bubble
  const breathe = useSharedValue(1);

  useEffect(() => {
    if (totalCount > 0) {
      // Spring up when cart has items
      translateY.value = withSpring(0, { damping: 14, stiffness: 120 });
      
      // Mac-like subtle continuous breathing animation
      breathe.value = withRepeat(
        withSequence(
          withTiming(1.02, { duration: 2000 }),
          withTiming(1, { duration: 2000 })
        ),
        -1,
        true
      );
    } else {
      translateY.value = withTiming(100, { duration: 300 });
      breathe.value = 1;
    }
  }, [totalCount, translateY, breathe]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
      { scale: breathe.value } // Add breathing effect
    ]
  }));

  const onPressIn = () => { scale.value = withSpring(0.92); };
  const onPressOut = () => { scale.value = withSpring(1); };

  if (totalCount === 0) return null;

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <AnimatedPressable
        onPress={() => router.push('/cart')}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[styles.container, animatedStyle]}
      >
        <View style={styles.iconContainer}>
          <Image 
            source={{ uri: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shopping%20bags/3D/shopping_bags_3d.png' }} 
            style={styles.bagIcon} 
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>View cart</Text>
          <Text style={styles.subtitle}>{totalCount} {totalCount === 1 ? 'item' : 'items'}</Text>
        </View>
        <Text style={styles.arrowIcon}>›</Text>
      </AnimatedPressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 30, // Perfect pill bubble
    width: 200, // Reduced from 65% for a smaller, tighter bubble
    backgroundColor: 'rgba(247, 90, 91, 0.75)', // Mac-like translucent kiddo red
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', // Frosted rim highlight
    ...Platform.select({
      web: { 
        backdropFilter: 'blur(16px)', 
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 10px 25px rgba(247, 90, 91, 0.4)' as any 
      },
      default: { shadowColor: '#F75A5B', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 12, elevation: 10 }
    })
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.25)', // Stronger contrast inside the bubble
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  bagIcon: { width: 22, height: 22 },
  textContainer: { flex: 1 },
  title: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 11,
    fontWeight: '600',
  },
  arrowIcon: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '300',
    opacity: 0.8,
    paddingRight: 4,
    paddingBottom: 2,
  },
});

export default React.memo(FloatingCartButton);
