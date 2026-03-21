import type { IconNameFormat } from "../types";

/**
 * Utility class for normalizing icon names between different formats
 * Handles conversions between: PascalCase, kebab-case, camelCase, lowercase
 *
 * Also provides legacy mappings from the current iconConfig.ts
 */
export class IconNameNormalizer {
  /**
   * Legacy icon mappings from current iconConfig.ts
   * These ensure backward compatibility with existing icon names
   */
  private static readonly LEGACY_MAPPINGS: Record<string, string> = {
    // Lowercase to PascalCase
    close: "X",
    "close-outline": "X",
    "eye-outline": "Eye",
    "eye-off-outline": "EyeOff",
    "checkmark-circle-outline": "CheckCircle",
    checkmark: "Check",
    sparkles: "Sparkles",
    zap: "Zap",
    coins: "Coins",
    "message-circle": "MessageCircle",
    "share-2": "Share2",
    shield: "Shield",
    "file-text": "FileText",
    "refresh-ccw": "RotateCcw",
    "refresh-cw": "RefreshCw",
    colorfilter: "SlidersHorizontal",
    palette: "Palette",
    "help-circle": "HelpCircle",
    trophy: "Trophy",
    video: "Video",
    "sunny-outline": "Sun",
    "moon-outline": "Moon",
    "ellipse-outline": "Circle",
    search: "Search",
    "alert-circle": "AlertCircle",
    award: "Award",
    "chevron-forward": "ChevronRight",
    "chevron-down": "ChevronDown",
    "log-out-outline": "LogOut",
    "trash-outline": "Trash",
    heart: "Heart",
    star: "Star",
    user: "User",
    users: "Users",
    flame: "Zap",
    clock: "Clock",
    home: "Home",
    compass: "Compass",
    phone: "Phone",
    sunrise: "Sunrise",
    smile: "Smile",
    hand: "Hand",
    mask: "User",
    "rotate-ccw": "RotateCcw",
    target: "Target",
    "arrow-left-right": "ArrowLeftRight",
    music: "Music",
    layers: "Layers",
    // Kebab to PascalCase (unique entries only)
    "arrow-left": "ArrowLeft",
    "arrow-right": "ArrowRight",
    "chevron-left": "ChevronLeft",
    "chevron-right": "ChevronRight",
    "chevron-up": "ChevronUp",
    "check-circle": "CheckCircle",
    "close-circle": "XCircle",
    "wifi-off": "WifiOff",
    "sliders-horizontal": "SlidersHorizontal",
    "log-out": "LogOut",
    "color-filter": "SlidersHorizontal",
    "checkmark-circle": "CheckCircle",
  };

  /**
   * Convert icon name to target format
   * @param name - Icon name in any format
   * @param targetFormat - Desired output format
   * @returns Normalized icon name
   */
  static normalize(name: string, targetFormat: IconNameFormat): string {
    // First check legacy mappings
    const legacyMapping = this.LEGACY_MAPPINGS[name.toLowerCase()];
    if (legacyMapping) {
      name = legacyMapping;
    }

    // Convert to target format
    switch (targetFormat) {
      case "pascal":
        return this.toPascalCase(name);
      case "kebab":
        return this.toKebabCase(name);
      case "camel":
        return this.toCamelCase(name);
      case "lower":
        return name.toLowerCase();
      default:
        return name;
    }
  }

  /**
   * Get legacy mapping for an icon name
   * @param name - Original icon name
   * @returns Migrated name or null if no mapping exists
   */
  static getLegacyMapping(name: string): string | null {
    return this.LEGACY_MAPPINGS[name.toLowerCase()] || null;
  }

  /**
   * Convert any format to PascalCase
   * @param name - Icon name in any format
   * @returns PascalCase name
   */
  private static toPascalCase(name: string): string {
    // If already PascalCase, return as-is
    if (/^[A-Z][a-zA-Z0-9]*$/.test(name)) {
      return name;
    }

    // Convert from kebab-case or space-separated
    return name
      .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
      .replace(/^[a-z]/, (c) => c.toUpperCase());
  }

  /**
   * Convert any format to kebab-case
   * @param name - Icon name in any format
   * @returns kebab-case name
   */
  private static toKebabCase(name: string): string {
    // If already kebab-case, return as-is
    if (/^[a-z][a-z0-9-]*$/.test(name)) {
      return name;
    }

    // Convert from PascalCase or camelCase
    return name
      .replace(/([A-Z])/g, "-$1")
      .toLowerCase()
      .replace(/^-/, "");
  }

  /**
   * Convert any format to camelCase
   * @param name - Icon name in any format
   * @returns camelCase name
   */
  private static toCamelCase(name: string): string {
    const pascal = this.toPascalCase(name);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  /**
   * Check if two icon names are equivalent (ignoring format differences)
   * @param name1 - First icon name
   * @param name2 - Second icon name
   * @returns true if names are equivalent
   */
  static areEquivalent(name1: string, name2: string): boolean {
    const normalized1 = this.normalize(name1, "pascal").toLowerCase();
    const normalized2 = this.normalize(name2, "pascal").toLowerCase();
    return normalized1 === normalized2;
  }
}
