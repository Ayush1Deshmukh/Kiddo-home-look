import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import { CampaignOverlayConfig } from '../../types';

interface Props {
  config: CampaignOverlayConfig;
  visible: boolean;
}

const CampaignOverlay: React.FC<Props> = ({ config, visible }) => {
  // Fade in/out animation for smooth campaign transitions
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 600,
      useNativeDriver: true,  // run animation on native thread for 60fps
    }).start();
  }, [visible, opacity]);

  if (!visible) return null;

  return (
    // pointerEvents="none" is THE critical prop here.
    // Without it, the overlay would intercept ALL touch events,
    // making the app completely non-interactive.
    // With it, the overlay is purely visual — all touches pass through to the content below.
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.overlayContainer, { opacity }]}
      pointerEvents="none"
    >
      {config.animation_type === 'lottie' && (
        <LottieView
          source={typeof config.animation_url === 'string' ? { uri: config.animation_url } : config.animation_url}
          autoPlay={true}
          loop={true}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          // Cache the downloaded Lottie JSON — prevents re-downloading on campaign switch
          cacheComposition={true}
          // Render on hardware — uses GPU instead of CPU for animation
          hardwareAccelerationAndroid={true}
          renderMode="HARDWARE"
        />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    zIndex: 999,
    elevation: 999,
    // The overlay covers the full screen including status bar area
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default React.memo(CampaignOverlay);
