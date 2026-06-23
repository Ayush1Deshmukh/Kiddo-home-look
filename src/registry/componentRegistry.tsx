import React from 'react';
import { AnyBlock, KnownSectionBlock } from '../types';
import BannerHero from '../components/blocks/BannerHero';
import ProductGrid2x2 from '../components/blocks/ProductGrid2x2';
import DynamicCollection from '../components/blocks/DynamicCollection';
import FallbackBlock from '../components/blocks/FallbackBlock';

// The type for any renderer function
type BlockRenderer = (block: KnownSectionBlock) => React.ReactElement | null;

// THE REGISTRY — this is the hash-map
// Key: the "type" string from the server JSON
// Value: a function that renders the correct React component
const COMPONENT_REGISTRY: Record<string, BlockRenderer> = {
  BANNER_HERO: (block) => <BannerHero data={block as any} />,
  PRODUCT_GRID_2X2: (block) => <ProductGrid2x2 data={block as any} />,
  DYNAMIC_COLLECTION: (block) => <DynamicCollection data={block as any} />,
};

/**
 * Registers a new component type at runtime.
 * This is how you extend the system without modifying this file.
 * Example: registerComponent('VIDEO_BANNER', (block) => <VideoBanner data={block} />)
 */
export function registerComponent(type: string, renderer: BlockRenderer): void {
  if (COMPONENT_REGISTRY[type]) {
    if (__DEV__) console.warn(`[ComponentRegistry] Overwriting existing renderer for type: "${type}"`);
  }
  COMPONENT_REGISTRY[type] = renderer;
}

/**
 * THE RESOLVER — called by the FlashList renderItem.
 * Given any block (known or unknown), returns the correct React element.
 * RESILIENCE GUARANTEE: Unknown types NEVER crash the app.
 */
export function resolveComponent(block: AnyBlock): React.ReactElement | null {
  try {
    const renderer = COMPONENT_REGISTRY[block.type];

    if (!renderer) {
      // RESILIENCE: Unknown type — drop silently, preserve surrounding layout
      if (__DEV__) {
        console.warn(
          `[ComponentRegistry] Unknown block type: "${block.type}" with id: "${block.id}". ` +
          `Dropping this block. Register it to render it.`
        );
      }
      return <FallbackBlock />;  // renders null
    }

    return renderer(block as KnownSectionBlock);

  } catch (error) {
    // RESILIENCE: Even if a known component crashes, don't crash the app
    if (__DEV__) console.error(`[ComponentRegistry] Error rendering block "${block.type}":`, error);
    return <FallbackBlock />;
  }
}
