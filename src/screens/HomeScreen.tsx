import React, { useCallback, useState, useMemo, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Text, RefreshControl, Platform, Dimensions } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence, Easing, runOnJS } from 'react-native-reanimated';
import { AnyBlock, SDUIPayload, CampaignId, ThemeConfig } from '../types';
import { mockPayload } from '../data/mockPayload';
import { ALL_CAMPAIGNS } from '../data/campaigns';
import { resolveComponent } from '../registry/componentRegistry';
import { ThemeProvider } from '../context/ThemeContext';
import CartBadge from '../components/ui/CartBadge';
import CampaignOverlay from '../components/campaign/CampaignOverlay';
import CampaignSwitcher from '../components/campaign/CampaignSwitcher';
import FloatingCartButton from '../components/ui/FloatingCartButton';
import BottomNav from '../components/ui/BottomNav';
import SplashScreen from '../components/ui/SplashScreen';
import { useCartStore, FlyingItem } from '../store/cartStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const FlyingGhost: React.FC<{ item: FlyingItem; onComplete: (id: string) => void }> = ({ item, onComplete }) => {
  const flyX = useSharedValue(item.startX);
  const flyY = useSharedValue(item.startY);
  const flyScale = useSharedValue(1);
  const flyOpacity = useSharedValue(1);

  useEffect(() => {
    // Target basket coordinates: top right corner (approx X: SCREEN_WIDTH - 50, Y: 60)
    const targetX = SCREEN_WIDTH - 60;
    const targetY = 60;

    flyX.value = withTiming(targetX, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    flyY.value = withTiming(targetY, { duration: 600, easing: Easing.bezier(0.25, -0.5, 0.25, 1) });
    flyScale.value = withTiming(0.1, { duration: 600 });
    flyOpacity.value = withTiming(0, { duration: 600 }, (finished) => {
      if (finished) runOnJS(onComplete)(item.id);
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: flyOpacity.value,
    transform: [
      { translateX: flyX.value },
      { translateY: flyY.value },
      { scale: flyScale.value }
    ]
  }));

  return (
    <Animated.Image 
      source={{ uri: item.uri }} 
      style={[
        { 
          position: 'absolute', 
          width: item.width, 
          height: item.height, 
          borderRadius: item.width / 2, 
          zIndex: 99999,
          left: 0,
          top: 0
        },
        animatedStyle
      ]} 
      pointerEvents="none"
    />
  );
};

const HomeScreen: React.FC = () => {
  const [payload] = useState<SDUIPayload>(mockPayload);
  const [activeCampaignId, setActiveCampaignId] = useState<CampaignId>(
    payload.campaign?.campaign_id ?? null
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [splashFinished, setSplashFinished] = useState(false);

  const flyingItems = useCartStore(state => state.flyingItems);
  const removeFlyItem = useCartStore(state => state.removeFlyItem);

  // Transition overlay animation
  const themeFade = useSharedValue(0);
  
  // Heartbeat animation for the logo
  const heartScale = useSharedValue(1);

  useEffect(() => {
    // Whenever campaign changes, flash a white overlay that fades out to create a smooth transition
    themeFade.value = 1;
    themeFade.value = withTiming(0, { duration: 600 });
  }, [activeCampaignId, themeFade]);

  useEffect(() => {
    // Continuous heartbeat double-pulse every second
    heartScale.value = withRepeat(
      withSequence(
        withTiming(1.25, { duration: 150 }),
        withTiming(1, { duration: 150 }),
        withTiming(1.25, { duration: 150 }),
        withTiming(1, { duration: 1000 }) // Long pause before next heartbeat
      ),
      -1, // Infinite
      false
    );
  }, [heartScale]);

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: themeFade.value,
  }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: '20deg' },
      { scale: heartScale.value }
    ]
  }));

  const activeTheme: ThemeConfig = useMemo(() => {
    if (activeCampaignId && ALL_CAMPAIGNS[activeCampaignId]) {
      return ALL_CAMPAIGNS[activeCampaignId].theme;
    }
    return payload.theme;
  }, [activeCampaignId, payload.theme]);

  const activeSections: AnyBlock[] = useMemo(() => {
    if (activeCampaignId && ALL_CAMPAIGNS[activeCampaignId]?.extra_sections) {
      return [
        ...payload.sections,
        ...(ALL_CAMPAIGNS[activeCampaignId].extra_sections ?? []),
      ];
    }
    return payload.sections;
  }, [activeCampaignId, payload.sections]);

  const activeOverlay = useMemo(() => {
    if (activeCampaignId && ALL_CAMPAIGNS[activeCampaignId]) {
      return ALL_CAMPAIGNS[activeCampaignId].overlay;
    }
    return null;
  }, [activeCampaignId]);

  const renderItem = useCallback(({ item }: { item: AnyBlock }) => {
    return resolveComponent(item) ?? <View />;
  }, []);

  const keyExtractor = useCallback((item: AnyBlock) => item.id, []);
  const getItemType = useCallback((item: AnyBlock) => item.type, []);

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  }, []);

  return (
    <ThemeProvider theme={activeTheme}>
      <SafeAreaView style={[styles.safe, { backgroundColor: activeTheme.background }]}>
        
        <FlashList
          data={activeSections}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemType={getItemType}
          // @ts-ignore
          estimatedItemSize={280}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={activeTheme.primary}
              progressViewOffset={80} // Offset for translucent header
            />
          }
          contentContainerStyle={styles.listContent}
          overrideItemLayout={(layout, item) => {
            // @ts-ignore
            if (item.type === 'BANNER_HERO') layout.size = 200;
            // @ts-ignore
            if (item.type === 'PRODUCT_GRID_2X2') layout.size = 480;
            // @ts-ignore
            if (item.type === 'DYNAMIC_COLLECTION') layout.size = 290;
          }}
        />

        {/* THEME-SYNCED GLASS BUBBLE NAVBAR */}
        <View style={[styles.headerBubble, { backgroundColor: activeTheme.background + 'E6' }]}>
          <View style={styles.headerLeft}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', paddingBottom: 2, marginRight: 4 }}>
              <Text style={styles.brandText}>K</Text>
              <View>
                <Animated.Text style={[styles.heart, { position: 'absolute', top: -5, left: 1 }, heartStyle]}>❤</Animated.Text>
                <Text style={styles.brandText}>ı</Text>
              </View>
              <Text style={styles.brandText}>ddo</Text>
            </View>
            <View style={styles.taglineBox}>
              <Text style={[styles.deliveryTime, { color: activeTheme.text_primary ?? '#222' }]}>in 24 mins</Text>
              <Text style={[styles.tagline, { color: activeTheme.text_secondary ?? '#777' }]}>📍 Sector 82, Noida...</Text>
            </View>
          </View>
          <CartBadge />
        </View>

        {activeOverlay && (
          <CampaignOverlay
            config={activeOverlay}
            visible={activeCampaignId !== null}
          />
        )}

        {/* Global theme transition fade overlay */}
        <Animated.View pointerEvents="none" style={[styles.transitionOverlay, fadeStyle]} />

        <CampaignSwitcher
          activeCampaignId={activeCampaignId}
          onSelectCampaign={setActiveCampaignId}
        />
        
        <FloatingCartButton />
        <BottomNav />

        {/* Global Flying Cart Animations Overlay */}
        {flyingItems.map(item => (
          <FlyingGhost key={item.id} item={item} onComplete={removeFlyItem} />
        ))}

        {/* Cool Starting Page (Splash Screen) */}
        {!splashFinished && <SplashScreen onFinish={() => setSplashFinished(true)} />}

      </SafeAreaView>
    </ThemeProvider>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  headerBubble: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 10 : 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30, // Floating bubble effect
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)', // Frosted rim
    zIndex: 50,
    ...Platform.select({
      web: { 
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.06)' as any 
      },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 6 }
    })
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandText: {
    fontSize: 28,
    fontFamily: '"Generic G30-FR Bulky", System',
    fontWeight: '900',
    color: '#F75A5B',
    letterSpacing: -0.5,
  },
  heart: {
    fontSize: 14,
    color: '#F75A5B',
  },
  taglineBox: {
    justifyContent: 'center',
    marginLeft: 12, 
  },
  deliveryTime: { fontSize: 13, fontWeight: '800' },
  tagline: { fontSize: 11, marginTop: 2, fontWeight: '500' },
  listContent: { 
    paddingTop: 100, // Padding for floating absolute header
    paddingBottom: 160 
  },
  transitionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    zIndex: 90, // Below CampaignSwitcher but above everything else
  },
});

export default HomeScreen;
