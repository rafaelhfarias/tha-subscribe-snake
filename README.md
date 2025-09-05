## Snake Game (Subscribe Assessment)

Simple Snake game built with React 19, TypeScript, Vite 7 and Tailwind CSS 4.

### Features
- **Core gameplay**: snake movement, food, growth, self-collision and walls.
- **UI**: score/progress bar, game over screen, victory detection.
- **Controls**: keyboard arrows; on-screen buttons for pause/resume and restart.
- **Performance**: hooks and memoization to reduce re-renders.

### Requirements
- Node.js 18+ (recommended 20+)
- Yarn 1.x (recommended) or npm/pnpm
- Modern browser (latest Chrome/Firefox/Safari/Edge)

### Getting Started
1) Install dependencies
```
yarn
# or
npm install
# or
pnpm install
```

2) Start the dev server
```
yarn dev
# or
npm run dev
# or
pnpm dev
```
Open `http://localhost:5173`.

### Build and Preview
- Build production assets:
```
yarn build
# or: npm run build / pnpm build
```

- Preview the production build locally:
```
yarn preview
# or: npm run preview / pnpm preview
```

### Lint
```
yarn lint
# or: npm run lint / pnpm lint
```

### Project Structure (high-level)
- `src/components`: UI components (Board, Snake, Food, ProgressBar, GameOverScreen, etc.)
- `src/hooks`: game loop, keyboard, and core game logic hooks
- `src/constants`: game constants and config
- `src/utils`: small utilities for game logic
- `src/types`: TypeScript types for the game

### Controls
- Arrow keys: move the snake
- On-screen controls: pause/resume, restart

### Assumptions
- The game is a client-side SPA; no server is required.
- Default dev port is `5173`; if busy, Vite will prompt to use another.
- Tailwind CSS is configured via the Vite plugin; no separate PostCSS setup is needed.
- Tested on modern browsers; older browsers may not be fully supported.
- If two direction-change inputs occur within the same update tick, the engine applies the last direction received during that tick (direction buffer resolves to the most recent input per tick).


