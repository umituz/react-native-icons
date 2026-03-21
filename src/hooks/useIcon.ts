import { useMemo } from "react";
import type { IconProps } from "../types";
import { useIconRegistry } from "../context";

/**
 * Hook to render an icon
 * Handles name normalization, caching, and fallbacks
 *
 * @param props - Icon props
 * @returns Icon resolution result
 *
 * @example
 * ```tsx
 * const { icon, resolvedName, isFallback } = useIcon({
 *   name: 'arrow-left',
 *   size: 24,
 *   color: '#000'
 * });
 * ```
 */
export function useIcon(props: IconProps) {
  const { name, size = 24, color = "#000" } = props;
  const registry = useIconRegistry();

  const result = useMemo(() => {
    return registry.getIcon(name, size, color);
  }, [registry, name, size, color]);

  return result;
}
