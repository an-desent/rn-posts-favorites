# Posts & Favorites

A small React Native app that lists posts, lets you open a post's details,
mark it as a favorite, and keeps favorited posts pinned to the top of the
list.

## Features

- Paginated posts list (10 at a time) with details and favoriting;
  favorites float to the top, most recently favorited first.
- Post text and images are generated locally, not JSONPlaceholder's own
  lorem ipsum/placeholder data.
- Everything is fetched/generated once and persisted across restarts.

## Tech stack

- React Native 0.87
- TypeScript
- React Navigation 7 (native-stack, Static API)
- Redux Toolkit + redux-persist (AsyncStorage) as the state manager
- `@faker-js/faker` for generated images and text

## Install

```bash
npm install
```

On macOS this also installs the iOS CocoaPods dependencies automatically
(via a `postinstall` script), so no second install step is needed for iOS.

## Run

```bash
npm run ios
```

or

```bash
npm run android
```

## Tests

```bash
npm test
```
