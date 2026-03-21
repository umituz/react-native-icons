import React from "react";
import { View } from "react-native";
import type { IIconProvider, IconResolutionResult } from "../types";
import { IconNameNormalizer } from "../utils/iconNameNormalizer";

/**
 * IconRegistry handles icon resolution, caching, and fallbacks
 *
 * Features:
 * - Icon name normalization (kebab ↔ PascalCase)
 * - Legacy icon mapping support
 * - Caching for performance
 * - Graceful fallbacks for missing icons
 */
export class IconRegistry {
  private readonly provider: IIconProvider;
  private readonly resolutionCache: Map<string, IconResolutionResult> = new Map();
  private readonly enableCache: boolean;

  constructor(provider: IIconProvider, options: { enableCache?: boolean } = {}) {
    this.provider = provider;
    this.enableCache = options.enableCache ?? true;
  }

  /**
   * Get an icon with automatic fallback and name normalization
   * @param name - Icon name (any format)
   * @param size - Icon size in pixels
   * @param color - Icon color
   * @returns Icon resolution result
   */
  getIcon(name: string, size: number, color: string): IconResolutionResult {
    const cacheKey = `${name}:${size}:${color}`;

    // Check cache first
    if (this.enableCache && this.resolutionCache.has(cacheKey)) {
      return this.resolutionCache.get(cacheKey)!;
    }

    let result: IconResolutionResult;

    // Try direct lookup
    let icon = this.provider.getIcon(name, size, color);
    if (icon) {
      result = { icon, resolvedName: name, isFallback: false };
      this.cacheResult(cacheKey, result);
      return result;
    }

    // Try PascalCase normalization
    const pascalName = IconNameNormalizer.normalize(name, "pascal");
    if (pascalName !== name) {
      icon = this.provider.getIcon(pascalName, size, color);
      if (icon) {
        result = { icon, resolvedName: pascalName, isFallback: false };
        this.cacheResult(cacheKey, result);
        return result;
      }
    }

    // Try legacy mappings
    const legacyName = IconNameNormalizer.getLegacyMapping(name);
    if (legacyName && legacyName !== name && legacyName !== pascalName) {
      icon = this.provider.getIcon(legacyName, size, color);
      if (icon) {
        result = { icon, resolvedName: legacyName, isFallback: false };
        this.cacheResult(cacheKey, result);
        return result;
      }
    }

    // Try kebab-case normalization
    const kebabName = IconNameNormalizer.normalize(name, "kebab");
    if (kebabName !== name && kebabName !== pascalName) {
      icon = this.provider.getIcon(kebabName, size, color);
      if (icon) {
        result = { icon, resolvedName: kebabName, isFallback: false };
        this.cacheResult(cacheKey, result);
        return result;
      }
    }

    // All lookups failed - return fallback icon
    if (__DEV__) {
      console.warn(
        `[IconRegistry] Icon not found: "${name}" (tried: ${name}, ${pascalName}, ${legacyName}, ${kebabName}). Using fallback.`
      );
    }

    result = {
      icon: this.createFallbackIcon(size, color),
      resolvedName: name,
      isFallback: true,
    };
    this.cacheResult(cacheKey, result);
    return result;
  }

  /**
   * Check if an icon exists (without fallback)
   * @param name - Icon name
   * @returns true if icon exists
   */
  hasIcon(name: string): boolean {
    return this.provider.hasIcon(name);
  }

  /**
   * Get list of available icons
   * @returns Array of icon names
   */
  getAvailableIcons(): string[] {
    return this.provider.getAvailableIcons();
  }

  /**
   * Clear the resolution cache
   */
  clearCache(): void {
    this.resolutionCache.clear();
  }

  /**
   * Create a fallback icon for missing icons
   * @param size - Icon size
   * @param color - Icon color
   * @returns Fallback icon element
   */
  private createFallbackIcon(size: number, color: string): React.ReactElement {
    return React.createElement(
      View,
      {
        style: {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color + "40", // Add transparency
        },
      },
      null
    );
  }

  /**
   * Cache a resolution result
   */
  private cacheResult(key: string, result: IconResolutionResult): void {
    if (this.enableCache) {
      this.resolutionCache.set(key, result);
    }
  }

  /**
   * Get cache statistics (useful for debugging)
   */
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.resolutionCache.size,
      keys: Array.from(this.resolutionCache.keys()),
    };
  }
}
