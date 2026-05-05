# ARCADE-GED — React Native App Spec

## Architecture

This is a React Native mobile app (Android + iOS) for document search and viewing. It is TypeScript codebase (`.tsx`/`.ts`).

- **Package Manager**: NPM
- **TypeScript**: Strict mode enabled
- **Styling**: Tailwind CSS 4 with PostCSS
- **React**: Version 19

### Key Dependencies



### Entry Points

- `index.js` — registers the root component via `AppRegistry`
- `App.tsx` — root component wrapping with providers (Redux, React Native Paper)

### Key Source Directories (`src/`)

- `api/` — Axios-based API clients (`apiClient.ts`, `authApi.ts`)
- `navigation/` — `AppNavigator.tsx` using `createNativeStackNavigator`; routes: `login`, `result`, `displayDoc`, `search`, `viewer`, `DocumentDetails`
- `screens/` — One file per screen, corresponding to navigation routes
- `components/` — Shared UI components
- `store/` — Redux Toolkit store; currently only a `user` slice (`userSlice.ts`)
- `services/` — Business logic/service layer
- `theme/` — Theme exports for React Native Paper (`src/theme/index.ts`)
- `utils/` — Utility helpers
- `swagger/` — OpenAPI definitions

### State Management

Redux Toolkit (`configureStore` + `createSlice`). Store is typed via `RootState` and `AppDispatch` exports from `src/store/index.ts`.

### Theming

Two UI libraries are used together:

- **React Native Paper** (MD3) — primary component library; theme defined in `src/theme/index.ts` (green palette) and a `blueTheme` variant

Both providers wrap the app in `App.tsx`. When adding new components, prefer React Native Paper components.

### Navigation

React Navigation v7 with a native stack. `AppNavigator.tsx` is the single navigator — add new screens there. Bottom tabs (`@react-navigation/bottom-tabs`) is installed but check current usage before adding tab navigators.

### Document Handling

The app is built around document search and viewing. Key libraries: `react-native-pdf`, `@react-native-documents/viewer`, `react-native-fs`, `react-native-blob-util`.

### Networking

Axios via `src/api/apiClient.ts`. Auth handled in `src/api/authApi.ts` with tokens persisted via `@react-native-async-storage/async-storage`.

### Logging

`react-native-logs`.

## Tech Stack

- Bare React Native CLI (no Expo)
- TypeScript
- React Navigation
- Functional components, no unnecessary `useEffect`

## Folder Structure


## Theme

```ts
primary: '#2F7F73'
lightAqua: '#E8F7F4'
background: '#F7F8FA'
textDark: '#333333'
textMuted: '#6F7F7C'
border: '#E0E4E7'
snackbarBg: '#2E2E2E'
warning: '#F7B731'
```

## Screens

### 1. Login

- Centered Logo
- Username input (floating label)
- Password input (floating label) with eye toggle icon
- Teal rounded **Sign In** button → navigates to Search
- DebugSnackbar at bottom

### 2. Search

- Header
- Row: text input (`placeholder: Rechercher...`) + teal square search button (magnifying glass icon)
- Empty white content area
- DebugSnackbar at bottom
- Searching `bateau` transitions to Search Results state (same screen)

### 3. Search Results (state of Search screen)

Shown below search bar after a search:

- Section header: rounded pale aqua pill, checklist icon, label `Search Results`
- Result card (white bg, border):
 

### 4. Detail

- Header
- Large white card (subtle shadow):
  - Rounded aqua title pill: document icon + `Document`
  - Document details
- DebugSnackbar at bottom

---

## Layout Notes

- Target: Android portrait
- Rounded buttons and inputs with light borders
- Generous spacing, respect safe areas
- Status bar: gray
