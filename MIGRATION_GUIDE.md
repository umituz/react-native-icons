# Migration Guide: Integrating @umituz/react-native-icons

This guide shows how to migrate from the current `iconConfig` system to the new package-agnostic icon system.

## Package Architecture Summary

### What We Built

✅ **Package-agnostic icon system** that works with any icon library
✅ **Provider pattern** with pluggable icon providers (Lucide, Expo, custom)
✅ **Automatic name normalization** (kebab-case ↔ PascalCase ↔ camelCase)
✅ **Legacy icon mappings** for backward compatibility
✅ **Icon registry** with caching and graceful fallbacks
✅ **Type-safe** with full TypeScript support
✅ **Zero breaking changes** - includes backward-compatible `iconRenderer` API

### Package Structure

```
@umituz/react-native-icons/
├── src/
│   ├── providers/          # Icon provider implementations
│   │   ├── LucideIconProvider.tsx
│   │   └── ExpoVectorIconProvider.tsx
│   ├── components/         # Icon atom component
│   │   └── Icon.tsx
│   ├── context/           # IconProvider context
│   │   └── IconProviderContext.tsx
│   ├── config/            # IconRegistry (cache + fallback)
│   │   └── IconRegistry.ts
│   ├── hooks/             # useIcon hook
│   ├── types/             # TypeScript types
│   └── utils/             # IconNameNormalizer
├── build/                 # Compiled output
├── package.json
├── tsconfig.json
└── README.md
```

## Integration Steps

### Step 1: Install the Package

```bash
cd /Users/umituz/Desktop/github/umituz/apps/mobile/_realised/dareo

# Install the icon package
npm install ../npm-packages/react-native-icons

# Or from the workspace (if using yarn/pnpm workspaces)
npm install @umituz/react-native-icons
```

### Step 2: Add IconProvider to App Root

**File: `client/App.tsx` or root layout file**

```tsx
import { IconProvider } from '@umituz/react-native-icons';
import { DesignSystemProvider } from '@umituz/react-native-design-system';

function App() {
  return (
    <DesignSystemProvider {...designSystemConfig}>
      <IconProvider config={{ type: 'lucide' }}>
        {/* Your existing app */}
      </IconProvider>
    </DesignSystemProvider>
  );
}
```

### Step 3: Replace iconConfig Imports

**Before (Current Way):**

```tsx
import { iconConfig } from '@/core/config/icons/iconConfig';

iconConfig.iconRenderer({
  name: 'ArrowLeft',
  size: 24,
  color: Colors.dark.text
});
```

**After (New Way - Option 1: Backward Compatible):**

```tsx
import { iconRenderer } from '@umituz/react-native-icons';

iconRenderer({
  name: 'ArrowLeft',
  size: 24,
  color: Colors.dark.text
});
```

**After (New Way - Option 2: Clean API):**

```tsx
import { Icon } from '@umituz/react-native-icons';

<Icon name="ArrowLeft" size={24} color={Colors.dark.text} />
```

### Step 4: Update Files Using Icons

Files to update:
- `client/screens/onboarding/OnboardingScreen.tsx`
- `client/components/onboarding/ChatOptionButton.tsx`
- Any other files using `iconConfig.iconRenderer`

**Example: OnboardingScreen.tsx**

```tsx
// Before
import { iconConfig } from "@/core/config/icons/iconConfig";

{iconConfig.iconRenderer({
  name: "ArrowLeft",
  size: 24,
  color: Colors.dark.text,
})}

// After
import { Icon } from '@umituz/react-native-icons';

<Icon name="ArrowLeft" size={24} color={Colors.dark.text} />
```

### Step 5: Delete Old Icon Files

```bash
# After confirming everything works
rm client/core/config/icons/iconConfig.ts
rm client/utils/icons.ts
```

## Key Features

### 1. Name Normalization

All these work and render the same icon:

```tsx
<Icon name="ArrowLeft" />
<Icon name="arrow-left" />
<Icon name="arrowLeft" />
```

### 2. Legacy Icon Support

Existing icon names from `iconConfig.ts` continue to work:

```tsx
<Icon name="close" />         // Maps to X
<Icon name="heart" />         // Maps to Heart
<Icon name="message-circle" /> // Maps to MessageCircle
```

### 3. Multiple Providers

Switch between icon providers without changing component code:

```tsx
// Use Lucide icons
<IconProvider config={{ type: 'lucide' }}>

// OR use Expo Vector Icons
<IconProvider
  config={{
    type: 'expo',
    expoVectorIcons: { fontFamily: 'MaterialIcons' }
  }}>

// OR use custom provider
<IconProvider
  config={{
    type: 'custom',
    customProvider: new MyCustomProvider()
  }}>
```

### 4. Graceful Fallbacks

Missing icons automatically get fallback placeholders:

```tsx
<Icon name="NonExistentIcon" size={24} color="#000" />
// Renders a circular fallback icon
// DEV mode logs: [Icon] Using fallback for missing icon: "NonExistentIcon"
```

## Migration Benefits

✅ **Reduces Complexity**: Removes 500+ lines of icon mapping code from main app
✅ **Package-Agnostic**: Switch icon libraries without code changes
✅ **Type-Safe**: Full TypeScript autocomplete and error checking
✅ **Better Performance**: Icon caching and lazy loading
✅ **Maintainable**: Icon logic isolated in separate package
✅ **Testable**: Icon system can be tested in isolation
✅ **Extensible**: Easy to add new icon providers

## Testing

After migration, test these scenarios:

1. ✅ Basic icon rendering
2. ✅ Different icon name formats (kebab, PascalCase, camelCase)
3. ✅ Legacy icon names
4. ✅ Missing icons (should show fallback)
5. ✅ Icon provider switching
6. ✅ Type checking and autocomplete

## Rollback Plan

If issues occur, you can rollback by:

1. Reverting icon imports to `iconConfig`
2. Removing `IconProvider` from App.tsx
3. Keeping the package installed (it doesn't interfere)

## Support

For issues or questions:
- Check the README.md in the package
- Review the type definitions in `src/types/`
- Enable DEV mode to see detailed warnings

## Next Steps

After successful migration:

1. Consider creating a custom icon provider for app-specific icons
2. Add icon animations if needed
3. Implement icon lazy loading for performance
4. Create icon documentation for your design system

---

**Created:** 2026-03-21
**Package Version:** 1.0.0
**Architecture:** Package-agnostic + Provider Pattern + Registry Pattern
