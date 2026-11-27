# TypeScript Migration

This project now includes TypeScript modules alongside the original JavaScript implementation.

## Structure

- `src/types.ts`: shared data types
- `src/difficulty.ts`: typed difficulty settings
- `src/game-state.ts`: game state helpers
- `src/game-engine.ts`: game engine
- `src/countdown.ts`: countdown controller
- `src/history.ts`: history management
- `src/history-filter.ts`: history filtering
- `src/history-stats.ts`: history statistics
- `src/score-storage.ts`: score persistence
- `src/keyboard.ts`: keyboard controls
- `src/sound.ts`: sound controller
- `src/theme.ts`: theme management
- `src/accessibility.ts`: accessibility helpers
- `src/export.ts`: data export
- `src/dom.ts`: DOM helpers
- `src/errors.ts`: error handling

## Commands

- `npm run typecheck`: checks TypeScript without emitting files
- `npm run build`: compiles TypeScript into `dist/`

## Migration

The TypeScript modules are being introduced progressively. Browser integration is a separate step from compiling the modules.
