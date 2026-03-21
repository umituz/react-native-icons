import React, { memo } from "react";
import type { IconProps } from "../types";
import { useIcon } from "../hooks";

/**
 * Icon Component - The main icon atom
 *
 * Renders an icon using the configured provider with automatic fallbacks
 * and name normalization.
 *
 * @example
 * ```tsx
 * <Icon name="ArrowLeft" size={24} color="#000" />
 * <Icon name="arrow-left" size={24} color="#000" /> // Also works (kebab-case)
 * <Icon name="heart" size={24} color="red" /> // Legacy names work too
 * ```
 */
export const Icon = memo<IconProps>(({ name, size = 24, color = "#000", style, testID }) => {
  const { icon: resolvedIcon, resolvedName, isFallback } = useIcon({ name, size, color });

  // Log fallback usage in DEV mode
  if (typeof __DEV__ !== "undefined" && __DEV__ && isFallback) {
    console.warn(
      `[Icon] Using fallback for missing icon: "${name}" (resolved as "${resolvedName}")`
    );
  }

  // If no icon found (even fallback), render null
  if (!resolvedIcon) {
    if (typeof __DEV__ !== "undefined" && __DEV__) {
      console.warn(`[Icon] No icon found for: "${name}"`);
    }
    return null;
  }

  // Clone the icon element and add testID and style if provided
  const iconProps: any = {};
  if (testID) iconProps.testID = testID;
  if (style) iconProps.style = style;

  const iconWithProps = Object.keys(iconProps).length > 0
    ? React.cloneElement(resolvedIcon, iconProps)
    : resolvedIcon;

  return <>{iconWithProps}</>;
});

Icon.displayName = "Icon";

/**
 * Backward-compatible icon renderer function
 * Matches the existing iconConfig.iconRenderer API
 *
 * @example
 * ```tsx
 * import { iconRenderer } from '@umituz/react-native-icons';
 *
 * iconRenderer({ name: 'ArrowLeft', size: 24, color: '#000' });
 * ```
 */
export function iconRenderer({
  name,
  size = 24,
  color = "#000",
}: {
  name: string;
  size?: number;
  color?: string;
}): React.ReactElement | null {
  return <Icon name={name} size={size} color={color} />;
}
