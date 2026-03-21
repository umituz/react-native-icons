import type { IconProviderConfig, IIconProvider } from "../types";

/**
 * IconProviderFactory - Lazy loads icon providers
 *
 * Only loads the provider that's configured, ensuring unused providers
 * are never included in the bundle. Uses dynamic require() for code splitting.
 *
 * Example:
 * - If config.type === 'lucide', only LucideIconProvider is loaded
 * - If config.type === 'expo', only ExpoVectorIconProvider is loaded
 * - Unused providers are tree-shaken by Metro bundler
 */
export class IconProviderFactory {
  private static cache: Map<string, IIconProvider> = new Map();

  /**
   * Create an icon provider based on configuration
   * Uses lazy loading to only load the necessary provider
   *
   * @param config - Provider configuration
   * @returns Icon provider instance
   */
  static createProvider(config: IconProviderConfig): IIconProvider {
    const cacheKey = `${config.type}:${JSON.stringify(config)}`;

    // Return cached provider if available
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    let provider: IIconProvider;

    switch (config.type) {
      case "lucide":
        // Lazy load Lucide provider - only loaded when using lucide
        provider = this.createLucideProvider();
        break;

      case "expo":
        // Lazy load Expo provider - only loaded when using expo
        provider = this.createExpoProvider(config.expoVectorIcons);
        break;

      case "custom":
        if (!config.customProvider) {
          throw new Error(
            "[IconProviderFactory] customProvider must be provided when type is 'custom'"
          );
        }
        provider = config.customProvider;
        break;

      default:
        throw new Error(
          `[IconProviderFactory] Unknown provider type: ${(config as any).type}`
        );
    }

    // Cache for reuse
    this.cache.set(cacheKey, provider);

    if (typeof __DEV__ !== "undefined" && __DEV__) {
      console.log(`[IconProviderFactory] Created provider: ${config.type}`);
    }

    return provider;
  }

  /**
   * Create Lucide icon provider
   * Lazy loaded - only loads when this method is called
   */
  private static createLucideProvider(): IIconProvider {
    try {
      // Dynamic require - only loads Lucide provider code
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { LucideIconProvider } = require("../providers/LucideIconProvider");
      return new LucideIconProvider();
    } catch (error) {
      throw new Error(
        "[IconProviderFactory] Failed to load LucideIconProvider. " +
          "Ensure the package is built correctly."
      );
    }
  }

  /**
   * Create Expo Vector Icons provider
   * Lazy loaded - only loads when this method is called
   */
  private static createExpoProvider(
    config?: { fontFamily?: string }
  ): IIconProvider {
    try {
      // Dynamic require - only loads Expo provider code
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { ExpoVectorIconProvider } = require("../providers/ExpoVectorIconProvider");
      return new ExpoVectorIconProvider(config);
    } catch (error) {
      throw new Error(
        "[IconProviderFactory] Failed to load ExpoVectorIconProvider. " +
          "Ensure the package is built correctly."
      );
    }
  }

  /**
   * Clear provider cache
   * Useful for testing or memory management
   */
  static clearCache(): void {
    this.cache.clear();
    if (typeof __DEV__ !== "undefined" && __DEV__) {
      console.log("[IconProviderFactory] Cache cleared");
    }
  }

  /**
   * Get cache statistics
   */
  static getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }
}
