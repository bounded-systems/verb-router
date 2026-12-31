import { test } from "bun:test";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { assertSeam, DEFAULT_AMBIENT_RULES } from "@bounded-systems/seam-check";

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The router composes verbspec registries and serves them through verbspec-mcp;
// the generator also writes files. gen.ts takes its inputs from the environment
// of the nix build, so reading the environment is allowed here. Starting a
// process is not.
test("@bounded-systems/verb-router upholds its seam claim", () => {
  assertSeam({
    root: SRC,
    prod: [
      "@bounded-systems/verbspec",
      "@bounded-systems/verbspec-mcp",
      "node:fs/promises",
      "node:path",
    ],
    test: ["@bounded-systems/seam-check"],
    forbidAmbient: DEFAULT_AMBIENT_RULES.filter(([, label]) => label !== "ambient env / auth"),
  });
});
