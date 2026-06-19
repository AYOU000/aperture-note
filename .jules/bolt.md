## 2024-06-19 - Inverse naming in checkUserHasProjects
**Learning:** `checkUserHasProjects` in `apps/server/src/services/pythonClient.ts` returns `true` when the user has 0 projects. This logically inverse name is intentional to drive the `skip_similarity` parameter in the `/ai/generate` API, meaning "skip similarity" is true when the user has no projects.
**Action:** Be cautious of similarly named functions in this codebase, and verify the internal logic rather than relying solely on function names when implementing optimizations.
