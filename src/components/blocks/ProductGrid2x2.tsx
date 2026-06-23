import React, { useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ProductGrid2x2Block, ProductItem } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import ProductCard from '../cards/ProductCard';

interface Props { data: ProductGrid2x2Block; }

const ProductGrid2x2: React.FC<Props> = ({ data }) => {
  const theme = useTheme();

  const renderItem = useCallback(({ item }: { item: ProductItem }) => (
    <View style={styles.cardContainer}>
      <ProductCard item={item} width="100%" />
    </View>
  ), []);

  const keyExtractor = useCallback((item: ProductItem) => `grid-${item.id}`, []);

  return (
    <View style={styles.container}>
      {data.section_title && (
        <Text style={[styles.sectionTitle, { color: theme.text_primary ?? '#2C2C2A' }]}>
          {data.section_title}
        </Text>
      )}
      <FlatList
        data={data.items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        columnWrapperStyle={styles.row}
        // IMPORTANT: disable scrolling — this FlatList is INSIDE a FlashList
        // The FlashList handles all vertical scrolling
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 12, marginBottom: 16 },
  sectionTitle: { 
    fontSize: 22, 
    fontFamily: '"Generic G30-FR Bulky", System',
    fontWeight: '900',
    letterSpacing: -0.5,
    marginBottom: 16 
  },
  row: { justifyContent: 'space-between' },
  cardContainer: {
    flex: 1,
    maxWidth: '48%', // Allow 2 items to sit nicely with space between
  }
});

export default React.memo(ProductGrid2x2);
