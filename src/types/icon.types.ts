import type { StyleProp, ViewStyle } from "react-native";

/**
 * Core icon component props
 */
export interface IconProps {
  /** Name of the icon to render */
  name: string;
  /** Size of the icon in pixels */
  size?: number;
  /** Color of the icon (any valid color string) */
  color?: string;
  /** Optional style for the icon container */
  style?: StyleProp<ViewStyle>;
  /** Test ID for testing */
  testID?: string;
}

/**
 * Icon renderer props (backward compatibility with existing iconConfig)
 */
export interface IconRendererProps {
  name: string;
  size?: number;
  color?: string;
}

/**
 * Icon provider type enumeration
 */
export type IconProviderType = "lucide" | "expo" | "ionicons" | "custom";

/**
 * Configuration for icon providers
 */
export interface IconProviderConfig {
  /** Type of icon provider to use */
  type: IconProviderType;
  /** Custom provider instance (required when type is 'custom') */
  customProvider?: IIconProvider;
  /** Expo Vector Icons specific configuration */
  expoVectorIcons?: {
    /** Font family to use (e.g., 'MaterialIcons', 'Ionicons') */
    fontFamily?: string;
  };
}

/**
 * Icon provider interface - all icon providers must implement this
 */
export interface IIconProvider {
  /**
   * Get an icon React element by name
   * @param name - Icon name
   * @param size - Icon size in pixels
   * @param color - Icon color
   * @returns React element or null if icon not found
   */
  getIcon(name: string, size: number, color: string): React.ReactElement | null;

  /**
   * Check if an icon exists in this provider
   * @param name - Icon name
   * @returns true if icon exists
   */
  hasIcon(name: string): boolean;

  /**
   * Get list of all available icon names
   * @returns Array of icon names
   */
  getAvailableIcons(): string[];
}

/**
 * Icon resolution result
 */
export interface IconResolutionResult {
  /** The resolved icon element */
  icon: React.ReactElement | null;
  /** The name that was actually used (after normalization) */
  resolvedName: string;
  /** Whether a fallback icon was used */
  isFallback: boolean;
}

/**
 * Icon name format types
 */
export type IconNameFormat = "pascal" | "kebab" | "camel" | "lower";

/**
 * Legacy icon mapping from current iconConfig
 */
export interface LegacyIconMapping {
  /** Original name in iconConfig */
  original: string;
  /** Migrated name (typically PascalCase) */
  migrated: string;
}
