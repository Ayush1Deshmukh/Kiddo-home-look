import React, { useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BannerHeroBlock } from '../../types';
import { handleAction } from '../../dispatcher/actionDispatcher';
import { useTheme } from '../../context/ThemeContext';

interface Props { data: BannerHeroBlock; }

const BANNER_HEIGHT = 200;

const BannerHero: React.FC<Props> = ({ data }) => {
  const theme = useTheme();

  const onPress = useCallback(() => {
    handleAction(data.action);
  }, [data.action]);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.92}
    >
      <Image
        source={{ uri: data.image_url }}
        style={styles.image}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      >
        <Text style={styles.title} numberOfLines={2}>
          {data.title}
        </Text>
        {data.subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {data.subtitle}
          </Text>
        )}
        {data.cta_label && (
          <View style={[styles.ctaButton, { backgroundColor: theme.primary }]}>
            <Text style={styles.ctaText}>{data.cta_label}</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: BANNER_HEIGHT,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingTop: 60, // Long gradient fade
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: -0.5,
    marginBottom: 6,
    ...Platform.select({
      web: { textShadow: '0px 2px 10px rgba(0,0,0,0.5)' as any },
      default: { textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 }
    })
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 14,
    fontWeight: '500',
  },
  ctaButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    ...Platform.select({
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.3)' as any },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 }
    })
  },
  ctaText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
});

export default React.memo(BannerHero);
