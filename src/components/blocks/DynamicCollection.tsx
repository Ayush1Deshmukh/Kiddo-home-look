import React, { useCallback, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions, ListRenderItemInfo, Platform } from 'react-native';
import { DynamicCollectionBlock, ProductItem } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import CollectionCard from '../cards/CollectionCard';

interface Props { data: DynamicCollectionBlock; }

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = 140;
const CARD_HEIGHT = 200;
const CARD_SPACING = 10;

const DynamicCollection: React.FC<Props> = ({ data }) => {
  const theme = useTheme();

  // Stable renderItem — useCallback prevents recreation on every parent re-render
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ProductItem>) => (
      <CollectionCard item={item} width={CARD_WIDTH} />
    ),
    []  // no dependencies — CollectionCard gets item via prop, not closure
  );

  // Stable keyExtractor
  const keyExtractor = useCallback(
    (item: ProductItem) => `collection-${data.id}-${item.id}`,
    [data.id]
  );

  // getItemLayout: tells FlatList exact item dimensions WITHOUT measuring
  // This eliminates layout recalculations and dramatically improves scroll performance
  const getItemLayout = useCallback(
    (_: ArrayLike<ProductItem> | null | undefined, index: number) => ({
      length: CARD_WIDTH + CARD_SPACING,
      offset: (CARD_WIDTH + CARD_SPACING) * index,
      index,
    }),
    []
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.themeLabel, { color: theme.text_primary ?? '#2C2C2A' }]}>
          {data.theme_label}
        </Text>
        {data.subtitle && (
          <Text style={[styles.subtitle, { color: theme.text_secondary ?? '#73726C' }]}>
            {data.subtitle}
          </Text>
        )}
      </View>

      {/* Horizontal FlatList — the nested scroll layer */}
      <FlatList
        data={data.items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal={true}              // horizontal scroll direction
        showsHorizontalScrollIndicator={Platform.OS === 'web'}
        contentContainerStyle={styles.listContent}

        // ─── SCROLL CONFLICT PREVENTION ────────────────────────────────────────
        // These three props together solve the nested scroll problem:
        nestedScrollEnabled={true}    // tells React Native this list is inside another scrollable
        directionalLockEnabled={true} // once user starts horizontal scroll, lock to horizontal
                                      // prevents "diagonal drift" that breaks vertical parent scroll

        // ─── PERFORMANCE PROPS ──────────────────────────────────────────────────
        getItemLayout={getItemLayout} // pre-computed layout — eliminates measurement overhead
        initialNumToRender={4}        // render 4 items first, rest are lazy
        maxToRenderPerBatch={4}       // render max 4 items per JS tick
        windowSize={5}                // keep 5 "screens" worth of items in memory
        removeClippedSubviews={true}  // unmount off-screen items from native layer (memory optimization)
        decelerationRate="fast"       // snappy scroll feel like Blinkit/Swiggy carousels

        // ─── PREVENTS MEMORY LEAK ───────────────────────────────────────────────
        // Without this, as user scrolls the parent FlashList, React would keep
        // ALL horizontal items of ALL collections mounted simultaneously.
        // removeClippedSubviews handles the native side; the props above handle JS side.
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  header: { paddingHorizontal: 16, marginBottom: 12 },
  themeLabel: { 
    fontSize: 22, 
    fontFamily: '"Generic G30-FR Bulky", System',
    fontWeight: '900',
    letterSpacing: -0.5
  },
  subtitle: { fontSize: 13, marginTop: 4, fontWeight: '500' },
  listContent: { paddingHorizontal: 16, gap: CARD_SPACING },
});

export default React.memo(DynamicCollection);
