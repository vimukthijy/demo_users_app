# React Native Users Directory

A practical React Native + TypeScript reference project that demonstrates common mobile-development interview tasks: fetching data from an API, displaying it with `FlatList`, searching, handling loading and error states, and navigating to a details screen.

The project uses the public [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API, so no API key or backend setup is required.

> **Purpose:** This is a learning and interview-preparation project. Use it as a reference, but practise implementing the features yourself rather than relying on copying the code during an interview.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [How the application works](#how-the-application-works)
- [Important implementation concepts](#important-implementation-concepts)
- [Interview walkthrough](#interview-walkthrough)
- [Common interview follow-ups](#common-interview-follow-ups)
- [Troubleshooting](#troubleshooting)
- [Possible improvements](#possible-improvements)
- [Useful documentation](#useful-documentation)

---

## Features

- Fetches users from a REST API.
- Displays users in a performant `FlatList`.
- Searches users by name, username, or email.
- Shows loading, error, and empty-result states.
- Supports retrying a failed API request.
- Cancels an in-flight request when the screen is unmounted or the effect is restarted.
- Navigates from the users list to a user details screen.
- Passes the selected user through typed React Navigation route parameters.
- Uses reusable `SearchBar` and `UserItem` components.
- Uses TypeScript interfaces for API data and navigation parameters.

## Tech stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application framework |
| TypeScript | Static typing for components, API data, and navigation |
| React Hooks | Component state and side effects |
| Fetch API | HTTP requests |
| React Navigation | Stack-based screen navigation |
| React Native `FlatList` | Efficient list rendering |
| JSONPlaceholder | Public sample REST API |

## Project structure

```text
src/
├── components/
│   ├── SearchBar.tsx
│   └── UserItem.tsx
│
├── navigation/
│   ├── AppNavigator.tsx
│   └── types.ts
│
├── screens/
│   ├── UsersScreen.tsx
│   └── UserDetailsScreen.tsx
│
├── services/
│   └── userService.ts
│
└── types/
    └── user.ts

App.tsx
```

### Responsibilities by folder

- **`components/`** – Reusable UI components that receive data and callbacks through props.
- **`navigation/`** – Stack navigator configuration and strongly typed route parameters.
- **`screens/`** – Screen-level UI, state, and user interactions.
- **`services/`** – API communication, kept separate from presentation components.
- **`types/`** – Shared TypeScript interfaces and types.
- **`App.tsx`** – Application entry point and root navigation container.

---

## Getting started

### Prerequisites

Make sure your development environment has:

- Node.js and npm (or Yarn).
- React Native CLI environment configured for your platform.
- Android Studio and an Android emulator/device, or Xcode and an iOS simulator/device for macOS.
- CocoaPods for iOS native dependencies.

For environment setup, follow the official [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment).

### 1. Clone the repository

```bash
git clone https://github.com/<your-github-username>/<your-repository-name>.git
cd <your-repository-name>
```

Replace the placeholders with your actual GitHub username and repository name.

### 2. Install JavaScript dependencies

```bash
npm install
```

### 3. Install React Navigation dependencies

If they are not already listed in your `package.json`, install:

```bash
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context
```

Use versions compatible with your React Native version. Follow the official React Navigation installation instructions if additional platform-specific setup is required.

### 4. Install iOS pods (macOS only)

```bash
cd ios
pod install
cd ..
```

### 5. Start Metro

In one terminal:

```bash
npm start
```

Or:

```bash
npx react-native start
```

### 6. Run the application

In another terminal, run one of the following:

**Android**

```bash
npm run android
```

Or:

```bash
npx react-native run-android
```

**iOS**

```bash
npm run ios
```

Or:

```bash
npx react-native run-ios
```

The exact npm scripts depend on the scripts configured in your project's `package.json`.

---

## How the application works

### 1. API request

The API service calls:

```text
GET https://jsonplaceholder.typicode.com/users
```

The service function is asynchronous and returns a promise containing an array of users:

```ts
getUsers(signal?: AbortSignal): Promise<User[]>
```

It checks `response.ok` because `fetch()` does not automatically reject for HTTP error responses such as `404` or `500`. It then parses the response body using `response.json()`.

### 2. Screen state and lifecycle

`UsersScreen` uses React state to manage:

- `users` – the fetched user records.
- `loading` – whether the initial request or retry is in progress.
- `error` – an error message when the request fails.
- `search` – the current search input.
- `retry` – a value changed to trigger another request.

A `useEffect` starts the request when the screen mounts. It creates an `AbortController` and passes its signal to the service. The effect cleanup calls `controller.abort()` so an unfinished request can be cancelled when the effect is cleaned up.

### 3. Search

The screen filters the locally fetched users by name, username, and email. `useMemo` recalculates the filtered array when `users` or `search` changes.

This is client-side filtering: it does not send a new API request for each search term.

### 4. List rendering

`FlatList` renders the filtered data. The `keyExtractor` uses each user's stable ID:

```tsx
keyExtractor={item => item.id.toString()}
```

A stable key helps React identify list items when data changes. Avoid using array indexes as keys when list items can be inserted, removed, or reordered.

### 5. Navigation to details

When a user taps a `UserItem`, the screen navigates to `UserDetails` and passes the selected user:

```tsx
navigation.navigate('UserDetails', { user });
```

The details screen reads it from:

```tsx
const { user } = route.params;
```

The route parameter types are declared in `src/navigation/types.ts`, so TypeScript can check the route name and parameters.

### Application flow

```text
App.tsx
  └── NavigationContainer
      └── AppNavigator
          ├── UsersScreen
          │   ├── getUsers() → userService.ts → API
          │   ├── SearchBar
          │   └── FlatList
          │       └── UserItem
          │           └── onPress(user)
          │               └── navigate('UserDetails', { user })
          └── UserDetailsScreen
              └── route.params.user
```

---

## Important implementation concepts

### Async/await and Promise

An `async` function always returns a Promise. In this project, `getUsers()` resolves to `User[]` when the request succeeds. `await` pauses execution inside that async function until the awaited Promise settles; it does not block the entire JavaScript runtime.

### Fetch error handling

There are two important error cases:

1. **Network/request failure:** `fetch()` rejects, for example when the device has no network connection.
2. **HTTP error response:** `fetch()` resolves with a `Response`, but `response.ok` is `false` for statuses outside the successful range. The service checks this and throws an error.

### AbortController

`AbortController` allows a request to be cancelled by passing `controller.signal` to `fetch()`. An aborted fetch rejects, commonly with an error named `AbortError`. The screen ignores that expected cancellation rather than showing it as a user-facing API failure.

### Optional and nullable TypeScript properties

- `property?: string` means the property may be absent (`undefined`).
- `property: string | null` means the property is expected but can contain `null`.
- `property?: string | null` allows either case.

Model API fields according to the actual API contract. Do not mark every field optional just in case. TypeScript interfaces describe expected data at compile time; they do not validate unknown JSON at runtime.

### `useMemo`, `useCallback`, and `React.memo`

- `useMemo` caches a calculated value, used here for the filtered user array.
- `useCallback` caches a function reference, used here for the selection handler and list renderer.
- `React.memo` can skip rendering a component when its props have not changed.

These are optimization tools, not requirements for every component. They are most useful when they avoid measurable or meaningful work. A memoized child can still re-render if it receives a new object or callback reference.

### FlatList vs ScrollView

- `ScrollView` generally renders all its children at once.
- `FlatList` virtualizes long lists and renders items as needed, making it a better choice for larger or dynamically sized datasets.

Use `ScrollView` for short, bounded content; use `FlatList` for data-driven lists.

---

## Interview walkthrough

When asked to build a similar task, use this sequence.

### Step 1: Clarify requirements

Confirm:

- Which endpoint and HTTP method should be used?
- Is the response shape provided?
- Is the task JavaScript or TypeScript?
- Are search, pagination, refresh, and navigation required?
- Is there an existing project structure or should you create one?

### Step 2: Define the data type

Create a TypeScript interface that reflects the API response. Check which properties are required, optional, or nullable.

### Step 3: Implement the service

Keep API communication outside the screen component. Handle non-success HTTP status codes and return typed data.

### Step 4: Build the screen states

Implement the main states before polishing the UI:

1. Loading.
2. Success with data.
3. Error with retry.
4. Empty results.

### Step 5: Render the list

Use `FlatList`, a stable `keyExtractor`, and a reusable item component.

### Step 6: Add interactions

Implement search and item selection. Add navigation only after the list is working.

### Step 7: Test and explain

Test successful loading, failed requests, empty search results, tapping a user, and returning from the details screen. Explain your decisions while you work.

**Practical time-management tip:** Get the essential flow working first. Prioritize API integration, list rendering, and the required interactions before spending time on styling or optional optimizations.

---

## Common interview follow-ups

### Why use `FlatList` instead of `ScrollView`?

`FlatList` virtualizes list content and renders items as needed. This is more suitable for long or dynamic datasets, while `ScrollView` renders all its children at once.

### Why use `keyExtractor`?

It gives each list item a stable key so React can track items correctly when the data changes. A unique ID from the API is usually a good choice.

### Why check `response.ok`?

Fetch does not reject just because the server returned an HTTP error status. Checking `response.ok` lets the service handle unsuccessful HTTP responses explicitly.

### Why use an effect cleanup function?

It allows subscriptions, listeners, timers, and supported requests to be cleaned up. Here, it aborts an unfinished fetch request when the effect is cleaned up.

### Why separate the API service from the screen?

It separates network concerns from presentation and makes the API logic easier to reuse, maintain, and test.

### Why pass the full user object to the details screen?

The list response already contains the fields displayed by this simple details screen, so passing the object avoids an additional request. In a real application, passing only the ID and fetching fresh or more complete details may be preferable, especially when the object is large or the details endpoint contains additional data.

### What is Metro?

Metro is the JavaScript bundler used by React Native. During development it serves the JavaScript bundle and supports Fast Refresh. For release builds, it creates the JavaScript bundle included with the application.

---

## Troubleshooting

### Metro cache problems

Stop the Metro server and restart it with a reset cache:

```bash
npx react-native start --reset-cache
```

### Android build problems

Try a clean Android build if appropriate for your project:

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### iOS dependency problems

From the project root:

```bash
cd ios
pod install
cd ..
```

If a problem persists, check the error output and confirm your React Native, Node.js, native toolchain, and dependency versions are compatible. Avoid deleting lockfiles as a first troubleshooting step.

---

## Possible improvements

These are **not included in the basic implementation** and can be added as further practice:

- Pull-to-refresh using `RefreshControl` or FlatList's `refreshing` and `onRefresh` props.
- Server-side pagination using page/limit parameters and `onEndReached`.
- Debounced server-side search.
- Sorting and filtering controls.
- A dedicated reusable loading component and error component.
- Unit tests for the service and components using Jest and React Native Testing Library.
- Runtime API response validation using a schema library such as Zod.
- A shared API client with common headers, authentication, and error handling.
- Redux Toolkit or another state-management solution if state needs to be shared across multiple screens.
- Offline caching if the product requires previously fetched users to remain available without connectivity.

For pagination, remember to guard against duplicate requests, track the current page, append new results rather than replacing existing results, and handle the end-of-list state.

---

## Useful documentation

- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [React Native FlatList](https://reactnative.dev/docs/flatlist)
- [React Hooks](https://react.dev/reference/react)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

---

## License

Choose a license before publishing this repository publicly. If you want others to reuse, modify, and distribute the code, consider adding an appropriate open-source license file, such as the MIT License. Do not add a license unless you are comfortable with its terms.
