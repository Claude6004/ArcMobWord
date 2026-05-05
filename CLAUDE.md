We're building the app described in @SPEC.MD. Read that file for general architectural tasks or to double-check the exact database structure, tech stack or application architecture.

Review existing dependancies when managing requests.

When installing new packages make sure the version is valid with the existing installation as less used packages can cause dependancy errors

Keep your replies extremely concise and focus on conveying the key information. No unnecessary fluff, no long code snippets.

Whenever working with any third-party library or something similar, you MUST look up the official documentation to ensure that you're working with up-to-date information.
Use the DocsExplorer subagent for efficient documentation lookup.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Lint
npm run lint

# Run tests
npm test

# Run a single test file
npx jest __tests__/App.test.tsx
```

## Architecture

**ArcMob** is a React Native cross-platform mobile app (iOS + Android) using TypeScript.

### Stack
- **Navigation:** React Navigation with bottom-tabs and native-stack
- **State:** Redux Toolkit + react-redux
- **UI:** react-native-paper (Material Design) with a futuristic cyan/blue theme (`#00f2fe`, `#4facfe`)
- **HTTP:** axios
- **Storage:** AsyncStorage
- **Files/PDFs:** react-native-fs, react-native-blob-util, react-native-pdf
- **Animations:** react-native-reanimated

### Structure
- `index.js` — app entry point, registers `App` via `AppRegistry`
- `App.tsx` — root component; wraps the app in `SafeAreaProvider` and `PaperProvider`
- `src/assets/` — images and static assets
- `__tests__/` — Jest tests (co-located with root, use `@react-native/jest-preset`)
- `android/` / `ios/` — native platform code

### Key conventions
- TypeScript throughout; config extends `@react-native/typescript-config`
- Prettier: single quotes, trailing commas, avoid arrow parens
- ESLint extends `@react-native`

# Preferred workflows

Always use the "arcade-api" skill when asked to create a function access an api.
