# 🌱 ShambaKonnect Mobile (React Native / Expo)

A fully native mobile app for Android and iOS built with Expo.

## Tech Stack

- **Expo** (managed workflow — no Xcode/Android Studio needed)
- **React Navigation** — stack + bottom tabs
- **React Native** core components
- **Supabase** for auth, database, real-time
- **AsyncStorage** for persistent sessions on device

## Project Structure

```
src/
├── navigation/
│   └── AppNavigator.js      # Stack + bottom tab navigator
├── screens/
│   ├── SplashScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── FarmerDashboard.js
│   ├── MarketplaceScreen.js
│   ├── CropDetailScreen.js
│   ├── MpesaScreen.js
│   └── OrderScreens.js      # PlaceOrder, Transport, Tracking, Notifications
├── components/
│   └── UI.js                # Button, Input, Card, Badge, Stars, ListItem...
├── lib/
│   └── supabase.js          # Supabase client with AsyncStorage session
├── utils/
│   └── data.js              # Mock data
└── styles/
    └── theme.js             # Colors, Fonts, Radius, Spacing tokens
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment
Create a `.env` file:
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run the app

**On your phone (easiest):**
```bash
npx expo start
```
Then scan the QR code with the **Expo Go** app (download from Play Store / App Store).

**On Android emulator:**
```bash
npm run android
```

**On iOS simulator (Mac only):**
```bash
npm run ios
```

## Screens

| Screen | Description |
|---|---|
| Splash | Auto-navigates to Login |
| Login | Phone + password |
| Register | Role selection + form |
| Farmer Dashboard | Quick actions + stats + bottom tabs |
| Marketplace | Search, filter, crop cards |
| Crop Detail | Full info + order/transport CTAs |
| Place Order | Form + cost breakdown |
| Transport | Driver cards + selection |
| Tracking | Step-by-step delivery progress |
| M-Pesa | 4-step payment flow |
| Notifications | Filterable notification list |

## Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build for Android (APK)
eas build --platform android --profile preview

# Build for iOS
eas build --platform ios
```

## Connect Supabase

Run the schema from `../shambakonnect/src/lib/schema.sql` in your Supabase SQL Editor, then update `.env` with your real keys.
