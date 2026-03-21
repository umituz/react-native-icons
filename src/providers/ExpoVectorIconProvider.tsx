import React from "react";
import type { IIconProvider } from "../types";

/**
 * Configuration for Expo Vector Icons provider
 */
export interface ExpoVectorIconsConfig {
  /** Font family to use (e.g., 'MaterialIcons', 'Ionicons', 'FontAwesome') */
  fontFamily?: string;
}

/**
 * Expo Vector Icons Provider
 * Wraps @expo/vector-icons to provide icons
 *
 * Supports multiple font families: MaterialIcons, Ionicons, FontAwesome, etc.
 */
export class ExpoVectorIconProvider implements IIconProvider {
  private readonly fontFamily: string;
  private iconModule: any = null;

  constructor(config: ExpoVectorIconsConfig = {}) {
    this.fontFamily = config.fontFamily || "MaterialIcons";
  }

  /**
   * Get an icon from @expo/vector-icons
   */
  getIcon(name: string, size: number, color: string): React.ReactElement | null {
    try {
      // Lazy load the module
      if (!this.iconModule) {
        this.iconModule = this.loadIconModule();
      }

      if (!this.iconModule) {
        if (__DEV__) {
          console.warn(
            "[ExpoVectorIconProvider] @expo/vector-icons is not installed. Install it to use Expo icons."
          );
        }
        return null;
      }

      const IconComponent = this.iconModule[this.fontFamily];
      if (!IconComponent) {
        if (__DEV__) {
          console.warn(`[ExpoVectorIconProvider] Font family not found: ${this.fontFamily}`);
        }
        return null;
      }

      // Expo vector icons use a different API
      return React.createElement(IconComponent, {
        name,
        size,
        color,
      });
    } catch (error) {
      if (__DEV__) {
        console.warn(`[ExpoVectorIconProvider] Error rendering icon ${name}:`, error);
      }
      return null;
    }
  }

  /**
   * Check if an icon exists
   */
  hasIcon(_name: string): boolean {
    // Expo vector icons don't provide a way to check icon existence
    // We return true and let the rendering fail if the icon doesn't exist
    return true;
  }

  /**
   * Get list of available icons
   * Returns empty array as Expo vector icons don't expose icon lists programmatically
   */
  getAvailableIcons(): string[] {
    // @expo/vector-icons doesn't provide a programmatic way to list icons
    // Users should refer to the Expo documentation for available icons
    return [];
  }

  /**
   * Load @expo/vector-icons module
   * Uses dynamic import to allow optional peer dependency
   */
  private loadIconModule(): any {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      return require("@expo/vector-icons");
    } catch (error) {
      if (__DEV__) {
        console.warn(
          "[ExpoVectorIconProvider] Failed to load @expo/vector-icons module:",
          error
        );
      }
      return null;
    }
  }
}
