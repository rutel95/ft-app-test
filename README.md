# React Native Posts App

Non-Expo React Native CLI TypeScript implementation of the posts assignment.

## Requirements

- Node 20.19.4+ is required for the installed React Native 0.86 toolchain.
- Java 17+ is required for the Android Gradle build.
- Android Studio / Android SDK for `npm run android`.
- macOS + Xcode + CocoaPods are required for `npm run ios`.
- The native `android/` and `ios/` projects were generated with the React Native CLI under Node 20.19.5.

## Install

```bash
npm install
```

## Run Android

```bash
npm run android
```

Run this from a Node 20.19.4+ shell with an Android emulator or device available.
The Android script creates `android/local.properties` automatically from `ANDROID_HOME` or `ANDROID_SDK_ROOT` when the file is missing.
If no Android device is connected, the script starts the configured emulator automatically. Set `ANDROID_AVD` to override the default emulator name.
Android was verified on `Pixel_3a_API_34_extension_level_7_x86_64`.

## Run iOS

```bash
npm run ios
```

Run this from macOS with Xcode and CocoaPods available. The iOS script runs `pod install` automatically when `ios/Pods` is missing.
iOS is scaffolded but not locally verified in this Linux environment.

## Test

```bash
npm test
npm run typecheck
npm run lint
```

Focused assignment behavior is covered by:

- `src/features/posts/data/postsRepository.test.ts`
- `src/features/posts/state/postsStore.test.ts`
- `src/features/posts/state/postsSelectors.test.ts`

## Architecture Decisions

- Screens are thin and never call API modules or Faker.
- `postsRepository` is the only data-ingestion boundary that enriches posts with Faker image URIs.
- Generated `image32` and `image300` values are stored as post data, so they remain stable after persistence.
- Zustand owns the persisted cache boundary: posts, details, favorites, and list cache status.
- Runtime loading/error state is intentionally not persisted.
- Favorite-first display order is derived in `selectFavoriteFirstPosts()` by copying before sorting.

## Manual QA

1. Fresh run opens `PostsScreen` and fetches `/posts` once.
2. Rows show a 32x32 image, title, body preview, and favorite highlight when applicable.
3. Opening a row fetches `/posts/{id}` once and shows a 300x300 image.
4. Reopening cached details does not refetch.
5. Toggling favorite persists favorite state and does not trigger repository fetches.
6. Restart preserves cached list, details, favorites, generated image URIs, and favorite-first ordering.

## Release Checklist

- `npm test`
- `npm run typecheck`
- `npm run lint`
- `npm run android`
- Optional on macOS: `npm run ios`

## AI Usage

This repository was implemented through an AI-only workflow. Evidence is in `ai/`:

- [ai/prompts.md](ai/prompts.md)
- [ai/rules.md](ai/rules.md)
- [ai/workflow.md](ai/workflow.md)
- [ai/chat-export.md](ai/chat-export.md)
