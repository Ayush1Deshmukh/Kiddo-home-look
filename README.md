# Kiddo SDUI

Kiddo is a quick-commerce (Q-commerce) mobile application designed for kids and baby essentials. This application serves as a prototype and functional demonstration of a **Server-Driven UI (SDUI)** architecture in React Native.

In an SDUI architecture, the client app does not hardcode layouts or product arrangements. Instead, the backend server responds with a JSON payload that perfectly describes the layout, content, and sequence of components to render on the screen. The React Native app functions strictly as a "dumb rendering engine"—interpreting the server's instructions and seamlessly painting the UI. This enables rapid OTA (Over-The-Air) updates, visual layout adjustments, and dynamic campaign launches without requiring any app store submissions.

## How to Add a New Component Type

The system is highly extensible. To introduce a new UI element:

1. **Update the Typings:** 
   In `src/types/index.ts`, define the new block interface (e.g., `interface VideoBannerBlock`) and add it to the `KnownSectionBlock` union type.
2. **Create the Component:** 
   Build your standard React Native component in `src/components/blocks/` (e.g., `VideoBanner.tsx`). Ensure it expects a `data` prop of your newly defined type and is wrapped with `React.memo`.
3. **Register It:** 
   Open `src/registry/componentRegistry.tsx` and add exactly one line to the `COMPONENT_REGISTRY` mapping:
   `'VIDEO_BANNER': (block) => <VideoBanner data={block as any} />`

## How to Add a New Campaign

Campaigns are dynamic themes that overlay on the UI seamlessly.

1. **Define the Config:**
   Create a new file in `src/data/campaigns/` (e.g., `winterWonderland.ts`). Export an object adhering to the `CampaignConfig` interface, supplying custom theme colors, labels, and the associated overlay animation (like a Lottie JSON URL).
2. **Include in the App:**
   Open `src/data/campaigns/index.ts`, import your new config, and add it to the `ALL_CAMPAIGNS` map. It will now instantly appear in the Dev Campaign Switcher.

## How Cart Isolation Works

Performance is prioritized through isolated re-renders via Zustand:

- **Zustand Selectors:** Individual product cards use precise selectors (`useCartStore(selectItemCount(item.id))`). This hook returns a primitive number (the item count).
- **No Global Subscriptions:** A component is not subscribed to the entire state object. Zustand only triggers a re-render for a `ProductCard` if its specific ID's quantity changes.
- **`React.memo`:** By wrapping components with `React.memo`, they remain protected from arbitrary parent renders, ensuring UI updates are localized and extremely fast.

## Why FlashList over FlatList

The main vertical feed is powered by `@shopify/flash-list` instead of React Native's standard `FlatList`.

- **Recycling Pools:** FlashList recycles view components instead of constantly unmounting/remounting them as they enter and exit the viewport.
- **`getItemType`:** We explicitly use the `getItemType` prop to segment recycling pools by block type. This guarantees that an active `BANNER_HERO` block isn't accidentally recycled into a `DYNAMIC_COLLECTION` block, which would cause severe layout shifts and visual glitches.

## Handling Nested Scroll Conflicts

When placing horizontal scrollables (like `DynamicCollection` carousels) inside a main vertical list (`HomeScreen`), scroll interception can cause a poor experience ("diagonal scrolling").

- **Locking the Scroll:** In the horizontal `FlatList`, we pass `directionalLockEnabled={true}` and `nestedScrollEnabled={true}`. Once a user initiates a horizontal swipe, the OS locks the scroll axis to horizontal, completely isolating it from the parent FlashList's vertical scroll. 

## Non-Blocking Campaign Overlay

The Campaign Overlay leverages Lottie animations positioned absolutely over the UI. 

To ensure users can still shop, scroll, and interact while the confetti or animations run, the wrapper `Animated.View` uses the `pointerEvents="none"` property. This instructs the OS to ignore all touch events on this specific view, letting them successfully fall through to the FlashList beneath.
