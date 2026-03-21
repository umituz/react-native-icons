import React, { createContext, useContext, ReactNode, useMemo } from "react";
import type { IIconProvider, IconProviderConfig } from "../types";
import { IconRegistry } from "../config";
import { IconProviderFactory } from "../config/IconProviderFactory";

/**
 * Icon Provider Context
 * Holds the active icon registry and provider configuration
 */
interface IconContextValue {
  registry: IconRegistry;
  provider: IIconProvider;
  providerType: string;
}

const IconContext = createContext<IconContextValue | null>(null);

/**
 * IconProvider props
 */
export interface IconProviderProps {
  children: ReactNode;
  /** Provider configuration */
  config?: IconProviderConfig;
  /** Direct provider instance (overrides config) */
  provider?: IIconProvider;
}

/**
 * Icon Provider Component
 * Wraps the app and provides icon configuration
 * Uses lazy loading - only loads the configured provider
 *
 * @example
 * ```tsx
 * <IconProvider config={{ type: 'lucide' }}>
 *   <App />
 * </IconProvider>
 * ```
 */
export function IconProvider({ children, config, provider }: IconProviderProps) {
  // Use factory to create provider on-demand with lazy loading
  const iconProvider = useMemo(() => {
    if (provider) {
      // Direct provider instance
      return provider;
    }

    if (config) {
      // Factory creates provider with lazy loading
      return IconProviderFactory.createProvider(config);
    }

    // Default to Lucide with lazy loading
    return IconProviderFactory.createProvider({ type: "lucide" });
  }, [config, provider]);

  // Create registry with memoization
  const registry = useMemo(() => {
    return new IconRegistry(iconProvider);
  }, [iconProvider]);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      registry,
      provider: iconProvider,
      providerType: config?.type || provider ? "custom" : "lucide",
    }),
    [registry, iconProvider, config?.type, provider]
  );

  return <IconContext.Provider value={contextValue}>{children}</IconContext.Provider>;
}

/**
 * Hook to access the icon registry
 * @returns IconRegistry instance
 * @throws Error if used outside IconProvider
 */
export function useIconRegistry(): IconRegistry {
  const context = useContext(IconContext);

  if (!context) {
    throw new Error("[useIconRegistry] Must be used within an IconProvider");
  }

  return context.registry;
}

/**
 * Hook to access the icon provider
 * @returns IIconProvider instance
 * @throws Error if used outside IconProvider
 */
export function useIconProvider(): IIconProvider {
  const context = useContext(IconContext);

  if (!context) {
    throw new Error("[useIconProvider] Must be used within an IconProvider");
  }

  return context.provider;
}

/**
 * Hook to get the current provider type
 * @returns Provider type string
 * @throws Error if used outside IconProvider
 */
export function useIconProviderType(): string {
  const context = useContext(IconContext);

  if (!context) {
    throw new Error("[useIconProviderType] Must be used within an IconProvider");
  }

  return context.providerType;
}
