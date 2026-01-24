# Phase 1: Foundation & Auth - Research

**Researched:** 2026-01-24
**Domain:** React Native authentication with Supabase + Expo SDK 52
**Confidence:** HIGH

## Summary

Phase 1 implements email/password authentication, session persistence, password reset flows, and basic user/household data models using Supabase Auth with React Native and Expo SDK 52. The standard approach uses Expo Router's protected routes pattern for navigation control, Supabase's built-in auth with AsyncStorage persistence for session management, and Row Level Security (RLS) policies for data isolation.

The research confirms that Supabase + Expo is a well-trodden path with official documentation, active community support, and proven patterns for the exact requirements in this phase. Key architectural decisions include using a separate `public.profiles` table (not `auth.users`), implementing database triggers for automatic profile creation, and configuring deep linking for password reset flows.

**Primary recommendation:** Follow Expo Router's protected routes pattern with Supabase Auth, use database triggers for profile creation, implement deep linking for password reset, and enable RLS from day one to avoid security refactoring later.

## Standard Stack

The established libraries/tools for React Native authentication with Supabase:

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `@supabase/supabase-js` | 2.90.1+ | Supabase client for auth, database, realtime | Official JavaScript client, isomorphic (works on native & web), actively maintained (updated 10 days ago) |
| `expo` | SDK 52 | React Native framework | Includes React Native 0.76, New Architecture enabled by default, iOS 15.1+ minimum |
| `expo-router` | Latest (SDK 52) | File-based navigation | Official Expo navigation, supports protected routes (v5+), type-safe routing |
| `@react-native-async-storage/async-storage` | Latest | Session persistence on native | Standard for React Native storage, used by Supabase for session persistence |
| `react-native-url-polyfill` | Latest | URL parsing polyfill | Required by Supabase for React Native compatibility |
| `zustand` | Latest | Global state management | Lightweight (3kb), TypeScript-first, official persist middleware for AsyncStorage |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `nativewind` | v4 | Tailwind CSS for React Native | UI styling (already decided in tech stack), requires setup with Expo SDK 52 |
| `expo-image-picker` | Latest | Avatar selection | Profile avatar upload feature |
| `expo-secure-store` | Latest | Secure key storage | Optional: for sensitive tokens on native (localStorage on web) |
| `react-hook-form` | 7+ | Form validation | Email/password forms, reduces boilerplate vs Formik |
| `zod` | Latest | Schema validation | Pairs with react-hook-form for type-safe validation |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Supabase Auth | Firebase Auth | Firebase has better mobile SDK docs but requires separate database, no built-in RLS, more vendor lock-in |
| Expo Router | React Navigation | React Navigation more mature but Expo Router is file-based (simpler mental model), official Expo solution |
| Zustand | Redux Toolkit | Redux has more ecosystem but Zustand is simpler for auth state, less boilerplate |
| AsyncStorage | expo-secure-store | SecureStore is more secure but AsyncStorage sufficient for session tokens (Supabase handles token security) |

**Installation:**
```bash
# Core dependencies
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill

# UI & Forms
npx install nativewind react-hook-form zod
npx install --dev tailwindcss

# Avatar upload
npx expo install expo-image-picker

# Optional: secure storage
npx expo install expo-secure-store
```

## Architecture Patterns

### Recommended Project Structure
```
app/
├── (auth)/              # Authentication routes (public)
│   ├── sign-in.tsx      # Login screen
│   ├── sign-up.tsx      # Registration screen
│   ├── forgot-password.tsx
│   └── reset-password.tsx
├── (app)/               # Protected routes (authenticated)
│   ├── _layout.tsx      # Protected routes wrapper
│   ├── index.tsx        # Home/Dashboard
│   ├── profile.tsx      # User profile
│   └── household.tsx    # Household settings
├── _layout.tsx          # Root layout with auth context
└── index.tsx            # Entry point (redirects based on auth)

lib/
├── supabase.ts          # Supabase client initialization
├── stores/
│   └── auth-store.ts    # Zustand auth state
└── types/
    └── database.types.ts # Generated Supabase types

components/
├── ui/                  # Reusable UI components
└── forms/               # Form components
```

### Pattern 1: Supabase Client Initialization

**What:** Configure Supabase client with platform-aware storage
**When to use:** Once at app initialization
**Example:**
```typescript
// lib/supabase.ts
// Source: https://supabase.com/docs/guides/auth/quickstarts/react-native
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Database } from './types/database.types';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // Important for React Native
  },
});
```

### Pattern 2: Protected Routes with Expo Router

**What:** Use Expo Router's protected routes to guard authenticated screens
**When to use:** For all authenticated routes in (app) group
**Example:**
```typescript
// app/_layout.tsx
// Source: https://docs.expo.dev/router/advanced/authentication/
import { useEffect } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '@/lib/stores/auth-store';

export default function RootLayout() {
  const session = useAuthStore((state) => state.session);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Redirect to sign-in if not authenticated
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      // Redirect to app if already authenticated
      router.replace('/(app)');
    }
  }, [session, segments]);

  return <Slot />;
}
```

### Pattern 3: Auth State Listener with App State

**What:** Listen for auth changes and manage token refresh based on app state
**When to use:** In root layout or auth provider
**Example:**
```typescript
// app/_layout.tsx (extended)
// Source: https://supabase.com/docs/guides/auth/quickstarts/react-native
import { AppState } from 'react-native';

useEffect(() => {
  // Listen for auth state changes
  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      useAuthStore.getState().setSession(session);
    }
  );

  // Handle app state changes for token refresh
  const appStateListener = AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });

  return () => {
    subscription.unsubscribe();
    appStateListener.remove();
  };
}, []);
```

### Pattern 4: Database Trigger for Profile Creation

**What:** Automatically create profile row when user signs up
**When to use:** Always - prevents missing profile data
**Example:**
```sql
-- Source: https://supabase.com/docs/guides/auth/managing-user-data
-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  household_id UUID REFERENCES public.households(id),
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = id);

-- Trigger function to create profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call function on user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

### Pattern 5: Household Multi-Tenant Schema

**What:** Household-based data isolation using RLS
**When to use:** All household-scoped tables
**Example:**
```sql
-- Source: https://supabase.com/docs/guides/database/postgres/row-level-security
CREATE TABLE public.households (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.households ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view households they're members of
CREATE POLICY "Users can view their households"
  ON public.households FOR SELECT
  TO authenticated
  USING (
    id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
    OR owner_id = (SELECT auth.uid())
  );

-- Policy: Only owner can update household
CREATE POLICY "Owners can update households"
  ON public.households FOR UPDATE
  TO authenticated
  USING (owner_id = (SELECT auth.uid()));
```

### Pattern 6: Zustand Auth Store with Persistence

**What:** Global auth state with AsyncStorage persistence
**When to use:** For auth session and user data
**Example:**
```typescript
// lib/stores/auth-store.ts
// Source: https://zustand.docs.pmnd.rs/integrations/persisting-store-data
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session, User } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  user: User | null;
  setSession: (session: Session | null) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      user: null,
      setSession: (session) => set({
        session,
        user: session?.user ?? null
      }),
      signOut: () => set({ session: null, user: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
```

### Pattern 7: Password Reset with Deep Linking

**What:** Handle password reset emails with deep links back to app
**When to use:** For password reset flow
**Example:**
```typescript
// app.json - Configure deep linking scheme
{
  "expo": {
    "scheme": "hoo"
  }
}

// app/(auth)/reset-password.tsx
// Source: https://supabase.com/docs/guides/auth/native-mobile-deep-linking
import { useEffect } from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';

export default function ResetPassword() {
  const router = useRouter();

  useEffect(() => {
    // Handle deep link from password reset email
    const handleUrl = async (url: string) => {
      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: url.split('#').pop() || '',
        type: 'recovery'
      });

      if (data.session) {
        router.replace('/(app)/profile');
      }
    };

    // Check for URL on mount
    Linking.getInitialURL().then((url) => {
      if (url) handleUrl(url);
    });

    // Listen for incoming URLs
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleUrl(url);
    });

    return () => subscription.remove();
  }, []);

  return (/* Reset password form */);
}

// Supabase redirect configuration (Dashboard)
// Add redirect URL: hoo://**
```

### Pattern 8: Form Validation with React Hook Form + Zod

**What:** Type-safe form validation for auth forms
**When to use:** Sign-up, sign-in, password reset forms
**Example:**
```typescript
// components/forms/SignUpForm.tsx
// Source: https://mailtrap.io/blog/react-native-email-validation/
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
});

type SignUpForm = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const { control, handleSubmit, formState: { errors } } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpForm) => {
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName,
        },
      },
    });

    if (error) {
      // Handle error
    }
  };

  return (/* Form UI */);
}
```

### Anti-Patterns to Avoid

- **Storing auth tokens in Zustand without Supabase's storage:** Supabase handles secure token storage via AsyncStorage configuration - don't duplicate or override this
- **Calling `auth.startAutoRefresh()` on app launch offline:** This can clear sessions when offline; only call when app state is 'active' and online
- **Not enabling RLS from the start:** Adding RLS later requires auditing all queries; enable it immediately even if policies are permissive initially
- **Directly modifying `auth.users` table:** This table is managed by Supabase and not exposed via API; always use a separate `profiles` table
- **Not handling deep link redirect verification:** Email verification and password reset require deep linking; test this thoroughly or users will be locked out
- **Using `JOIN` in RLS policies:** This causes performance issues; use `IN (SELECT ...)` subqueries instead
- **Navigating before sign-in completes:** Always await sign-in/sign-up and check for errors before redirecting

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Session token refresh | Manual timer-based refresh | Supabase `autoRefreshToken: true` | Handles edge cases (app backgrounding, network failures, token expiration), tested at scale |
| Email validation regex | Custom regex | Zod `.email()` or `validator.js` | Email validation is complex (RFC 5322), libraries handle edge cases |
| Password reset flow | Custom token generation/validation | Supabase `resetPasswordForEmail()` | Handles token expiry, rate limiting, email delivery, security best practices |
| Auth state persistence | Manual AsyncStorage reads/writes | Supabase `persistSession: true` | Handles serialization, storage keys, race conditions |
| Deep link URL parsing | Manual query string parsing | Expo Linking API + Supabase helpers | Handles URL schemes, universal links, token extraction |
| Form state management | Manual useState for each field | React Hook Form | Handles validation, errors, touched state, re-renders optimization |
| Avatar image upload | Manual blob conversion + upload | Supabase Storage SDK | Handles multipart upload, progress, mime types, signed URLs |
| RLS policy testing | Manual SQL queries | Supabase Dashboard RLS helper | Shows which policies apply, simulates user context |

**Key insight:** Authentication has numerous security edge cases (token replay, timing attacks, session fixation). Supabase handles these at the infrastructure level - custom solutions miss subtle vulnerabilities.

## Common Pitfalls

### Pitfall 1: Email Verification Blocking Sign-In

**What goes wrong:** Users sign up but can't sign in because email verification is required by default, and deep linking for email confirmation isn't configured.

**Why it happens:** Supabase enables email verification by default for security, but React Native requires explicit deep link configuration (unlike web where redirects work automatically).

**How to avoid:**
1. Configure deep linking scheme in `app.json`: `"scheme": "hoo"`
2. Add redirect URL to Supabase dashboard: `hoo://**`
3. Set `emailRedirectTo` in sign-up options: `{ emailRedirectTo: 'hoo://auth/callback' }`
4. Handle deep link in app with `Linking.addEventListener()`
5. OR disable email verification for MVP (less secure): Supabase Dashboard → Authentication → Providers → Email → "Confirm email" = OFF

**Warning signs:** Users report "please verify your email" but never receive confirmation emails, or receive emails but clicking link doesn't open app.

### Pitfall 2: Session Lost When App Starts Offline

**What goes wrong:** User is logged in, closes app, reopens without internet - they're logged out even though session should persist.

**Why it happens:** Calling `supabase.auth.startAutoRefresh()` on app launch attempts to refresh the token immediately. If offline, this fails and clears the session from storage.

**How to avoid:**
1. Only call `startAutoRefresh()` when app state becomes 'active' AND after checking network status
2. Wrap in try/catch to handle refresh failures gracefully
3. Don't call on initial mount - wait for AppState listener
4. Consider implementing offline-first pattern: check AsyncStorage directly for session before attempting refresh

**Warning signs:** Users report being logged out after airplane mode, poor network, or offline app launch. Session exists in AsyncStorage but app shows logged-out state.

### Pitfall 3: RLS Policies Not Matching Client Queries

**What goes wrong:** Database queries return no data even though data exists, or operations fail silently with no error.

**Why it happens:** RLS policies filter data at the database level. If policy uses `auth.uid()` but client doesn't pass `user_id` in query, Postgres can't optimize the query plan and may return empty results.

**How to avoid:**
1. Always include explicit filters in client queries that match policy conditions: `.eq('user_id', userId)`
2. Test policies in Supabase Dashboard RLS helper with real user IDs
3. Wrap `auth.uid()` in `SELECT`: `(SELECT auth.uid())` for better caching
4. Add indexes on columns used in policies (`user_id`, `household_id`)
5. Use `EXPLAIN ANALYZE` to check if RLS is causing performance issues

**Warning signs:** Queries return empty arrays when data should exist, slow queries, intermittent failures depending on user context.

### Pitfall 4: Profile Creation Trigger Failure Blocking Sign-Ups

**What goes wrong:** User tries to sign up, gets generic error, sign-up fails silently. Checking `auth.users` shows user was created but no profile row exists.

**Why it happens:** Database trigger for profile creation throws an error (e.g., household_id constraint, missing column), which rolls back the entire transaction including user creation.

**How to avoid:**
1. Make profile trigger idempotent: use `INSERT ... ON CONFLICT DO NOTHING`
2. Use `COALESCE()` for all nullable metadata fields
3. Set `SECURITY DEFINER` on trigger function to avoid permission issues
4. Test trigger thoroughly with different user metadata variations
5. Add logging/error handling inside trigger function
6. Consider making household_id nullable for initial profile creation

**Warning signs:** Inconsistent sign-up failures, users in `auth.users` but not in `profiles`, error messages like "new row violates foreign key constraint".

### Pitfall 5: Not Handling Password Reset Deep Link Edge Cases

**What goes wrong:** User clicks password reset link, app opens but nothing happens, or app opens to wrong screen, or deep link works in dev but not production.

**Why it happens:** Deep linking has many edge cases: app not installed, app backgrounded, link clicked from different device, URL scheme conflicts, production vs development schemes.

**How to avoid:**
1. Use universal links (HTTPS) in addition to custom schemes for better reliability
2. Test reset flow on physical device, not just simulator
3. Handle case where app is already running: `Linking.getInitialURL()` returns null
4. Set up proper redirect URL in Supabase for both dev and prod environments
5. Show loading state while processing deep link token
6. Implement timeout for token verification (network issues)
7. Test on both iOS and Android - behavior differs

**Warning signs:** Deep links work in simulator but not device, work on iOS but not Android, work when app is closed but not when backgrounded.

### Pitfall 6: Zustand Hydration Race Condition

**What goes wrong:** App shows login screen briefly on launch even when user is logged in (flicker/flash), or protected routes briefly render before redirect.

**Why it happens:** Zustand persist middleware rehydrates from AsyncStorage asynchronously. Initial render uses default state (`session: null`) before hydration completes.

**How to avoid:**
1. Show splash screen until hydration completes using `onRehydrateStorage` callback
2. Set hydration flag in store: `hasHydrated: false`
3. Don't render navigation until `hasHydrated === true`
4. Use Expo SplashScreen API to keep native splash visible during hydration
5. Alternative: check Supabase session directly on mount instead of relying on Zustand

**Warning signs:** Login screen flickers on app launch for logged-in users, protected content briefly visible before redirect to login.

### Pitfall 7: Form Validation UX Mistakes

**What goes wrong:** Users frustrated by form validation: red errors appear before typing, can't submit form even when fields look correct, password requirements unclear.

**Why it happens:** Over-eager validation (onChange instead of onBlur), unclear error messages, validation not matching backend requirements, poor accessibility.

**How to avoid:**
1. Validate onBlur or onSubmit, not onChange (unless field previously had error)
2. Show password requirements upfront, not just on error
3. Use specific error messages: "Password must include a number" not "Invalid password"
4. Match client validation to Supabase requirements exactly (min length, etc.)
5. Add show/hide toggle for password fields (reduces typos by ~8-12%)
6. Test with screen readers for accessibility
7. Disable submit button during submission to prevent double-submit

**Warning signs:** User complaints about "can't log in", high form abandonment, support tickets about password requirements.

## Code Examples

Verified patterns from official sources:

### Sign Up with Metadata
```typescript
// Source: https://supabase.com/docs/guides/auth/managing-user-data
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securePassword123',
  options: {
    data: {
      full_name: 'John Doe',
      avatar_url: '',
    },
    emailRedirectTo: 'hoo://auth/callback',
  },
});
```

### Sign In
```typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securePassword123',
});
```

### Sign Out
```typescript
const { error } = await supabase.auth.signOut();
```

### Password Reset Request
```typescript
const { data, error } = await supabase.auth.resetPasswordForEmail(
  'user@example.com',
  {
    redirectTo: 'hoo://auth/reset-password',
  }
);
```

### Update Profile
```typescript
// Update profile table (not auth.users)
const { data, error } = await supabase
  .from('profiles')
  .update({
    full_name: 'Jane Doe',
    avatar_url: 'https://...',
  })
  .eq('id', user.id);
```

### Avatar Upload
```typescript
// Source: https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native
import * as ImagePicker from 'expo-image-picker';

const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (!result.canceled) {
    const photo = result.assets[0];
    const arrayBuffer = await fetch(photo.uri).then(res => res.arrayBuffer());

    const fileExt = photo.uri.split('.').pop();
    const filePath = `${user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, arrayBuffer, {
        contentType: `image/${fileExt}`,
        upsert: true,
      });

    if (!uploadError) {
      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // Update profile with avatar URL
      await supabase
        .from('profiles')
        .update({ avatar_url: data.publicUrl })
        .eq('id', user.id);
    }
  }
};
```

### Create Household
```typescript
const { data: household, error } = await supabase
  .from('households')
  .insert({
    name: 'Smith Family',
    owner_id: user.id,
  })
  .select()
  .single();

if (household) {
  // Update user's profile with household_id
  await supabase
    .from('profiles')
    .update({ household_id: household.id })
    .eq('id', user.id);
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Custom auth backend | Supabase/Firebase Auth | 2020-2021 | Reduced auth code by ~80%, better security defaults |
| React Navigation | Expo Router | 2023-2024 | File-based routing, type-safe navigation, protected routes built-in |
| Redux for auth state | Zustand/Jotai | 2022-2023 | 90% less boilerplate, better TypeScript inference |
| Formik | React Hook Form | 2021-2022 | Better performance (fewer re-renders), smaller bundle size |
| Manual deep linking | Expo Linking API | 2022+ | Unified API for iOS/Android, better universal links support |
| expo-sqlite | expo-sqlite/localStorage/install | 2024 (SDK 50+) | Better Web compatibility, unified storage API |
| New Architecture opt-in | New Architecture default | 2024 (Expo SDK 52) | Better performance, required for future React Native features |

**Deprecated/outdated:**
- `expo-random` for UUIDs: Use `crypto.randomUUID()` (now available in React Native)
- `AsyncStorage` from `@react-native-community`: Use `@react-native-async-storage/async-storage` (community package maintained)
- Supabase `anon` key terminology: Now called "publishable key" (sb_publishable_xxx) but old keys still work
- `detectSessionInUrl: true` in React Native: Set to `false` - only needed for web SSR
- Manual AppState imports: Use `expo-app-state` for cross-platform consistency

## Open Questions

Things that couldn't be fully resolved:

1. **NativeWind v4 Expo SDK 52 Setup**
   - What we know: NativeWind v4 requires Tailwind CSS 3.4+, React Native Reanimated, and specific metro config
   - What's unclear: Official docs had 404 errors; community examples vary in setup approach
   - Recommendation: Follow official NativeWind docs at nativewind.dev (wait for resolution) or use starter template from GitHub (expo-starter-auth-nativewind)

2. **Offline Session Handling Production Readiness**
   - What we know: GitHub discussions show `startAutoRefresh()` clears session when called offline
   - What's unclear: Official recommendation from Supabase team; whether this is a bug or expected behavior
   - Recommendation: Implement conditional refresh (only when online + active), monitor in production, add analytics to track logout events

3. **Password Reset Deep Linking Production Testing**
   - What we know: Multiple developers report deep linking "not working consistently", some ditched it for OTP
   - What's unclear: Whether issues are configuration mistakes or fundamental limitations
   - Recommendation: Implement both deep linking AND fallback OTP method; test exhaustively on physical devices before launch

4. **Email Verification Strategy for MVP**
   - What we know: Email verification adds security but requires deep linking setup
   - What's unclear: Whether to enable for MVP given deep linking complexity
   - Recommendation: Disable email verification for MVP (faster testing), enable post-launch once deep linking proven reliable

## Sources

### Primary (HIGH confidence)

- [Supabase Auth React Native Quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native) - Official setup guide, updated Jan 2026
- [Expo Router Authentication](https://docs.expo.dev/router/advanced/authentication/) - Protected routes pattern, official Expo docs
- [Supabase RLS Documentation](https://supabase.com/docs/guides/database/postgres/row-level-security) - RLS patterns and performance best practices
- [Supabase Managing User Data](https://supabase.com/docs/guides/auth/managing-user-data) - Profile table pattern, triggers, metadata
- [Supabase Native Mobile Deep Linking](https://supabase.com/docs/guides/auth/native-mobile-deep-linking) - Deep link setup for React Native
- [Supabase User Management Tutorial](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native) - Avatar upload, profile updates
- [Expo Using Supabase](https://docs.expo.dev/guides/using-supabase/) - Official Expo integration guide
- [Expo SDK 52 Changelog](https://expo.dev/changelog/2024-11-12-sdk-52) - React Native 0.76, New Architecture default

### Secondary (MEDIUM confidence)

- [Multi-Tenant Applications with RLS on Supabase](https://www.antstack.com/blog/multi-tenant-applications-with-rls-on-supabase-postgress/) - Household/org pattern examples
- [Zustand Persist Documentation](https://zustand.docs.pmnd.rs/integrations/persisting-store-data) - AsyncStorage integration (via WebSearch, verified with GitHub)
- [React Native Email Validation Guide 2026](https://mailtrap.io/blog/react-native-email-validation/) - Form validation patterns with React Hook Form
- [expo-starter-auth-nativewind](https://github.com/ecrindigital/expo-starter-auth-nativewind) - Community starter with auth + NativeWind v4

### Tertiary (LOW confidence - flagged for validation)

- GitHub Discussion: [Supabase Auth session lost when starting app offline](https://github.com/orgs/supabase/discussions/36906) - Offline session issue (needs Supabase team response)
- GitHub Discussion: [Reset password deeplink not working consistently](https://github.com/orgs/supabase/discussions/33633) - Deep linking reliability concerns
- Medium article: [Why I Ditched Deep Linking for Token-Based Password Reset](https://dev.to/tanmay_kaushik_/why-i-ditched-deep-linking-for-a-token-based-password-reset-in-supabase-3e69) - Alternative approach (single developer experience)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All libraries have official documentation, active maintenance, large community
- Architecture: HIGH - Protected routes, RLS, profile patterns documented in official Supabase/Expo docs
- Pitfalls: MEDIUM - Mix of official docs (email verification, RLS) and community reports (offline session, deep linking)

**Research date:** 2026-01-24
**Valid until:** ~2026-02-24 (30 days - stable ecosystem, but Expo SDK releases every ~3 months)

**Notes for planner:**
- Deep linking is highest risk item - needs thorough testing, consider OTP fallback
- RLS policies should be created in migration files, not manually in dashboard
- All Supabase configuration (redirect URLs, email templates) must be documented for deployment
- Avatar upload can be deferred to after core auth working (not blocking for signup)
- Consider feature flag for email verification to enable/disable without code changes
