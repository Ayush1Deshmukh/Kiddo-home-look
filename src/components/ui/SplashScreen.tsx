import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming, withDelay, runOnJS } from 'react-native-reanimated';

interface Props {
  onFinish: () => void;
}

const { width } = Dimensions.get('window');

const SplashScreen: React.FC<Props> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  
  // Animations
  const logoScale = useSharedValue(0);
  const rainbowTranslateY = useSharedValue(200);
  const opacity = useSharedValue(1);

  useEffect(() => {
    // 1. Pop logo in
    logoScale.value = withSpring(1, { damping: 10, stiffness: 100 });
    // 2. Slide rainbow up
    rainbowTranslateY.value = withDelay(300, withSpring(0, { damping: 14, stiffness: 90 }));
    // 3. Fade out entire screen after 2.5 seconds
    opacity.value = withDelay(
      2200, 
      withTiming(0, { duration: 600 }, (finished) => {
        if (finished) {
          runOnJS(setIsVisible)(false);
          runOnJS(onFinish)();
        }
      })
    );
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    display: isVisible ? 'flex' : 'none',
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }]
  }));

  const rainbowStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: rainbowTranslateY.value }]
  }));

  if (!isVisible) return null;

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Centered Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', paddingBottom: 20 }}>
          <Text style={styles.brandText}>K</Text>
          <View>
            <Text style={[styles.heart, { position: 'absolute', top: -14, left: 1, transform: [{ rotate: '20deg' }] }]}>❤</Text>
            <Text style={styles.brandText}>ı</Text>
          </View>
          <Text style={styles.brandText}>ddo</Text>
        </View>
      </Animated.View>

      {/* Bottom Rainbow Arcs */}
      <Animated.View style={[styles.rainbowContainer, rainbowStyle]}>
        {/* Top Arc (Light Blue) */}
        <View style={[styles.arc, { borderColor: '#2D9EEF', width: width * 1.5, height: width * 1.5, borderRadius: width * 0.75, top: 40 }]} />
        {/* Middle Arc (Yellow) */}
        <View style={[styles.arc, { borderColor: '#FAD046', width: width * 1.3, height: width * 1.3, borderRadius: width * 0.65, top: 70 }]} />
        {/* Bottom Arc (Coral Red) */}
        <View style={[styles.arc, { borderColor: '#F75A5B', width: width * 1.1, height: width * 1.1, borderRadius: width * 0.55, top: 100 }]} />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F6F1E7',
    zIndex: 999, // Sit above absolutely everything
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    paddingBottom: 80, // Visual balance
  },
  brandText: {
    fontSize: 82,
    fontFamily: '"Generic G30-FR Bulky", System',
    fontWeight: '900',
    color: '#F75A5B',
    letterSpacing: -2,
  },
  heart: {
    fontSize: 42,
    color: '#F75A5B',
  },
  rainbowContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 150,
    alignItems: 'center',
    overflow: 'hidden',
  },
  arc: {
    position: 'absolute',
    borderWidth: 24,
    backgroundColor: 'transparent',
  }
});

export default React.memo(SplashScreen);
