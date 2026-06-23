import React from 'react';
// This component intentionally renders nothing.
// It is returned for unknown or errored block types.
// It preserves the surrounding FlashList layout perfectly.
const FallbackBlock: React.FC = () => null;
export default React.memo(FallbackBlock);
