// @ts-expect-error plain .mjs, the same module scripts/build-web.mjs calls.
import { assembleCombos } from "../scripts/assemble-combos.mjs";

/**
 * Vitest's globalSetup (vitest.config.ts): write build/generated/combos.json, the one-file copy of
 * data/combos/ that web/main.ts imports (#807), before any test file loads the app. Here and not in
 * `pretest`, so a test run by name (`npx vitest run test/<file>`) reads the catalogue as it is on disk
 * too, never a copy left by an earlier run.
 */
export default function setup(): void {
  assembleCombos();
}
