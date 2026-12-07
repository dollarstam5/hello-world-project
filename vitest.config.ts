// Bare `vitest run` must resolve to the project's official configuration.
// Without this file Vitest falls back to vite.config.ts, which carries no test
// environment, no package aliases and no setup file, so a mis-invoked command
// reports failures that the official run (`bun run test:run`) does not have.
// The official options stay owned by tests/vitest.config.ts.
import config from "./tests/vitest.config";

export default config;
