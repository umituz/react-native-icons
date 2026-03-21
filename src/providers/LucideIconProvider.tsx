import React from "react";
import type { IIconProvider } from "../types";

/**
 * Lucide Icon Provider
 * Wraps lucide-react-native to provide icons
 *
 * All icons are dynamically imported to avoid forcing the dependency
 * on consumer apps (Metro resolver pattern)
 */
export class LucideIconProvider implements IIconProvider {
  private iconCache: Map<string, React.ComponentType<{ size?: number; color?: string }>> = new Map();

  /**
   * Get an icon from lucide-react-native
   * Icons are loaded dynamically to allow optional peer dependency
   */
  getIcon(name: string, size: number, color: string): React.ReactElement | null {
    try {
      // Try to get the icon component
      const IconComponent = this.getIconComponent(name);

      if (!IconComponent) {
        if (__DEV__) {
          console.warn(`[LucideIconProvider] Icon not found: ${name}`);
        }
        return null;
      }

      return React.createElement(IconComponent, { size, color });
    } catch (error) {
      if (__DEV__) {
        console.warn(`[LucideIconProvider] Error rendering icon ${name}:`, error);
      }
      return null;
    }
  }

  /**
   * Check if an icon exists in lucide-react-native
   */
  hasIcon(name: string): boolean {
    try {
      return this.getIconComponent(name) !== undefined;
    } catch {
      return false;
    }
  }

  /**
   * Get list of available lucide icons
   * Returns a subset of commonly used icons
   */
  getAvailableIcons(): string[] {
    return [
      // Common icons
      "Activity",
      "AlertCircle",
      "ArrowLeft",
      "ArrowRight",
      "Award",
      "Calendar",
      "Check",
      "CheckCircle",
      "ChevronDown",
      "ChevronLeft",
      "ChevronRight",
      "ChevronUp",
      "Circle",
      "Clock",
      "Coins",
      "Compass",
      "Eye",
      "EyeOff",
      "FileText",
      "Hand",
      "Heart",
      "HelpCircle",
      "Home",
      "Info",
      "Layers",
      "LogOut",
      "MessageCircle",
      "Moon",
      "Music",
      "Palette",
      "Phone",
      "RefreshCw",
      "RotateCcw",
      "Search",
      "Settings",
      "Share2",
      "Shield",
      "Smile",
      "Sparkles",
      "Star",
      "Sunrise",
      "Sun",
      "Target",
      "Trash",
      "Trophy",
      "User",
      "Users",
      "Video",
      "WifiOff",
      "Wifi",
      "X",
      "XCircle",
      "ArrowLeftRight",
      "SlidersHorizontal",
      "Diamond",
      "Zap",
    ];
  }

  /**
   * Get icon component from lucide-react-native
   * Uses dynamic import to allow optional peer dependency
   */
  private getIconComponent(
    name: string
  ): React.ComponentType<{ size?: number; color?: string }> | undefined {
    // Check cache first
    if (this.iconCache.has(name)) {
      return this.iconCache.get(name);
    }

    try {
      // Dynamic import to allow Metro resolver to work
      // This requires lucide-react-native to be installed in consumer app
      const lucideModule = require("lucide-react-native");

      if (!lucideModule) {
        if (__DEV__) {
          console.warn(
            "[LucideIconProvider] lucide-react-native is not installed. Install it to use Lucide icons."
          );
        }
        return undefined;
      }

      // Get the icon component
      const IconComponent = lucideModule[name];

      if (IconComponent) {
        // Cache for performance
        this.iconCache.set(name, IconComponent);
        return IconComponent;
      }

      return undefined;
    } catch (error) {
      if (__DEV__) {
        console.warn(`[LucideIconProvider] Failed to load icon "${name}":`, error);
      }
      return undefined;
    }
  }
}
