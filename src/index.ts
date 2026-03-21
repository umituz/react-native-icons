// Components
export { Icon, iconRenderer } from "./components";

// Providers
export { LucideIconProvider, ExpoVectorIconProvider } from "./providers";
export type { ExpoVectorIconsConfig } from "./providers";

// Context & Hooks
export {
  IconProvider,
  useIconRegistry,
  useIconProvider,
  useIconProviderType,
} from "./context";
export type { IconProviderProps } from "./context";

export { useIcon } from "./hooks";

// Utilities
export { IconNameNormalizer } from "./utils";

// Config
export { IconRegistry, IconProviderFactory } from "./config";

// Types
export type {
  IconProps,
  IconRendererProps,
  IconProviderType,
  IconProviderConfig,
  IIconProvider,
  IconResolutionResult,
  IconNameFormat,
  LegacyIconMapping,
} from "./types";
