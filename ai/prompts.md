# Prompts

## Architecture

Design a small non-Expo React Native CLI app that demonstrates one-time API loading,
persisted cache state, deterministic Faker image enrichment, thin screens, and
reviewable AI-only delivery evidence.

## Implementation

Implement the approved BMAD quick-dev spec for a non-Expo React Native CLI posts app.

Key implementation constraints:

- Use TypeScript, React Navigation 7 native stack, Zustand persist, AsyncStorage, Faker, and Jest.
- Keep API, Faker enrichment, sorting, persistence, and tests outside screen components.
- Fetch list data only when list cache is not ready.
- Fetch post details only when details for that id are missing.
- Persist posts, details, favorites, generated image URI values, and list cache status.
- Do not persist runtime loading/error flags.
- Do not add Expo, query libraries, UI kits, DI containers, image downloading, server mutations, refresh, or screenshots.

## Testing

Write focused tests first and verify they fail before production behavior is implemented.

Required behavior:

- Repository enriches list posts with `image32`.
- Repository enriches details with `image300`.
- Store loads posts once.
- Store loads details once per id.
- Store toggles favorite ids without fetching.
- Selector returns favorites first without mutating cached order.

## README

Document install, Android run, test commands, architecture decisions, manual QA,
AI usage evidence, Node 20 requirement, and native scaffold status.
