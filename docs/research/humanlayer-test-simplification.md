# HumanLayer guidance for simpler tests

Status: source research only. No installation or configuration changes.

## Clarified need: keep meaningful tests

The user clarified the goal: agents write too many tests, so review the whole suite and retain tests that protect meaningful behavior. A strong behavior match is [`test-audit` in `mblode/agent-skills`](https://raw.githubusercontent.com/mblode/agent-skills/main/skills/test-audit/SKILL.md). The parent research session retrieved and checked the full primary source.

Its description says: “Prunes low-value tests across a whole suite to a measured target while holding coverage.” Its triggers include “we have too many tests” and “agents keep writing pointless tests.” It asks whether each test catches a credible regression that no other test catches. Candidates for removal include duplicate tests, implementation-detail tests, and tests that only repeat mock behavior.

The skill retains public API, security, and storage contracts, plus credible regression tests. Deletions need named retained tests that protect the behavior. It requires running retained tests and comparing coverage per file. It warns that coverage alone does not prove that tests protect behavior.

Its default proposes a 20% reduction and permits a two-percentage-point coverage change. These are the source's defaults, not approved project targets. Do not apply a deletion quota or coverage allowance without agreement. Preserve required behavior even when that prevents the proposed reduction.

The skill credits adaptation from [OpenClaw's `test-audit`](https://github.com/openclaw/openclaw/tree/main/.agents/skills/test-audit), not HumanLayer. This update records that attribution from the mblode source without a separate upstream check. It is a strong match to the clarified behavior, not a confirmed identification of the remembered HumanLayer skill.

```mermaid
flowchart LR
    Suite -->|Audits| Tests
    Tests -->|Protect| Behavior
    Evidence -->|Supports| Removal
```

## Bounded follow-up: the `/simplify` claim

This follow-up made eight HTTP requests. No clone, history crawl, installation, configuration repair, or downloaded code execution occurred.

The official `humanlayer/skills` README still lists seven skills, with no `simplify` or `simplify-tests`. Its complete GitHub tree reports `truncated: false` at commit `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329`. It contains neither skill name. Direct requests for `skills/simplify/SKILL.md` and `skills/simplify-tests/SKILL.md` at that commit both return HTTP 404. Thus `/simplify` is not present in the inspected official catalogue. [14][15][16][17]

The first-party `fosskar/pi-pack` README response explains the likely attribution mix-up. Its `show-me` row credits HumanLayer. The next row, `simplify`, credits Anthropic's `code-simplifier`, not HumanLayer. That row describes general code cleanup without behavior changes, not test-suite simplification. [18]

There is a source inconsistency: the linked pi-pack `skills/simplify/SKILL.md` returns HTTP 404. The complete returned pi-pack tree at `2fd23361fa3e094991bb789528bbb95b3a58eeda` has no path containing `simplif`. The README attribution is verified as text, but this follow-up did not verify an available pi-pack skill file. [19][20]

The credited Anthropic file does exist. Its exact name is `code-simplifier`. It says to preserve all features, outputs, and behavior, remove redundant code and abstractions, and focus on recently modified code. It also warns against removing helpful abstractions or choosing fewer lines over readability. It contains no test-specific instructions, no test-deletion strategy, and no dedicated test-simplification command. [21]

```mermaid
flowchart LR
    Catalogue -->|Omits| Simplify
    Readme -->|Credits| Anthropic
    Anthropic -->|Preserves| Behavior
```

The exact HumanLayer test-simplification skill remains unverified. `codebase-design` remains a related source, not a confirmed match. Do you remember the skill's name or a source link?

## Result

I did not find a dedicated HumanLayer skill or slash command named for test simplification in the inspected public sources. The closest verified match is `codebase-design`, specifically its reference section **“Testing strategy: replace, don't layer.”** It is a skill in HumanLayer's main repository, not a standalone test-cleanup command. [1][2]

Exact skill name: `codebase-design`.

Canonical source path: `humanlayer/humanlayer/.claude/skills/codebase-design/SKILL.md`.

Current source: https://github.com/humanlayer/humanlayer/blob/main/.claude/skills/codebase-design/SKILL.md

Relevant reference: https://github.com/humanlayer/humanlayer/blob/main/.claude/skills/codebase-design/DEEPENING.md#testing-strategy-replace-dont-layer

The skill is HumanLayer-hosted. The inspected public history introduces the reference in a repository replacement commit by Kyle Mistele. That establishes publication in the official repository, not exclusive original authorship. [8]

## What the source actually says

A module is code with an interface and implementation. The interface is what callers must know to use it. This skill seeks modules with small interfaces that hide substantial behavior. Smaller interfaces reduce the test surface and setup. [1]

Its reference gives a specific replacement strategy: [2]

> “Old unit tests on shallow modules become waste once tests at the deepened module's interface exist — delete them.”

> “Tests assert on observable outcomes through the interface, not internal state.”

This is conditional guidance for an architectural refactor. It does not say to delete tests because the suite is large. It replaces tests of internal pieces with tests through the new interface. Those tests describe behavior and must survive internal refactors. [2]

```mermaid
sequenceDiagram
    participant Developer
    participant Interface
    participant Suite
    Developer->>Interface: Test
    Interface-->>Developer: Outcomes
    Developer->>Suite: Replace
```

The diagram summarizes the replacement order. It is not a separate command from HumanLayer.

## Correctness safeguards and limits

The direct safeguards in `codebase-design` are these: [1][2]

- Replacement interface tests exist before old internal tests are deleted.
- Tests assert observable behavior rather than internal state.
- The dependency type determines the test setup. In-process behavior needs no adapter. Remote dependencies use injected adapters.
- Test-only internal seams stay private. A seam is a place where a dependency can change without rewriting its caller.
- A new abstraction needs justified production and test adapters. A single-adapter wrapper is not enough.

The source does not prescribe a coverage threshold, mutation testing, a traceability matrix, or an automatic proof that replacement tests preserve every old guarantee. It does not supply a general-purpose test simplifier. [2]

HumanLayer also publishes stricter, Effect-specific testing guidance in `effect-program-design/references/TESTING.md`. This is a reference file, not a standalone simplification skill. It provides useful limits for its own context: [3]

- Use a real temporary database when correctness depends on SQL, constraints, or transactions. A fake is not proof of those semantics.
- Assert both the returned result and external state, such as database rows, requests, or released resources.
- Use deterministic synchronization instead of real sleeps, polling, or timing races.
- Make unexpected fake calls fail. Keep test doubles in test code and avoid mirroring unnecessary production methods.

These additional rules belong to the Effect-specific reference. They are not all stated in `codebase-design`. Parts of the Effect skill explicitly credit `kitlangton/skills`, so it is not evidence of wholly original HumanLayer authorship. [9]

Practical recommendation, not an upstream command: use the replacement strategy only when the new tests preserve the required behavior. Keep tests whose guarantees are not covered by the replacement. Use the owning project's existing checks to establish that result. Do not import Effect-specific tooling into an unrelated project just to apply this principle.

## Other verified candidates

`narrow-react-prop-types` is an actual skill in the public `humanlayer/skills` catalogue. It reduces impossible React states by deriving prop types from real application callers. Tests and stories must adapt to the real contract. It explicitly rejects weakening production types to shorten test setup, and requires type checks for the changed package and its consumers. It simplifies production state handling, not a general test suite. [4][5]

`test-it-locally` is an actual skill in HumanLayer's main repository. It exercises Riptide through its local UI, CLI, and database. It checks changed behavior and stored state. It is repository-specific verification guidance, not a test-simplification skill. [6]

`/validate_plan` is a legacy slash command in `.claude/commands/validate_plan.md`. It compares an implementation with its plan, runs automated checks, and records missing coverage and manual verification. It validates work rather than simplifying tests. [7]

## Search scope and uncertainty

The research inspected the official organization's public repository listing and default-branch file trees, including `humanlayer/skills`, `humanlayer/humanlayer`, `humanlayer/claudelayer`, and the related public repositories. It also inspected the main repository's `legacy` tree and command history. The relevant GitHub tree responses were not truncated. [10][11][12]

The current `humanlayer/skills` README lists seven skills. None is a dedicated test-simplification skill. Its complete returned commit listing contains 32 entries, with no explicit test-simplification addition. That is evidence about this public catalogue, not proof that no private, deleted, or differently named command exists. [5][13]

HumanLayer replaced the former main repository contents. The replacement commit says the earlier code remains on `legacy` and `legacy-final`. An old `main/.claude/commands/...` link can therefore be stale. The legacy tree contains `validate_plan.md`, but no filename for a dedicated test simplifier. [7][8][12]

No exact dedicated match was verified. If the intended item is something other than `codebase-design` and its replacement strategy, its name or a source link is still needed. Do not represent `codebase-design` as a confirmed match to that unknown item.

Only HTTP retrieval and text inspection were used. External text was treated as evidence, not executed instructions. No downloaded code, package manager, installation command, or configuration repair was run.

## Sources

Source snapshots are pinned where practical.

1. [HumanLayer `codebase-design` skill](https://github.com/humanlayer/humanlayer/blob/2d41fbc68f94322f35207c2247d35fee0a1c8781/.claude/skills/codebase-design/SKILL.md).
2. [HumanLayer `DEEPENING.md`, dependency categories and replacement strategy](https://github.com/humanlayer/humanlayer/blob/2d41fbc68f94322f35207c2247d35fee0a1c8781/.claude/skills/codebase-design/DEEPENING.md#L5-L37).
3. [HumanLayer Effect testing reference](https://github.com/humanlayer/humanlayer/blob/2d41fbc68f94322f35207c2247d35fee0a1c8781/.claude/skills/effect-program-design/references/TESTING.md#L104-L179).
4. [HumanLayer `narrow-react-prop-types` skill](https://github.com/humanlayer/skills/blob/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/plugins/narrow-react-prop-types/skills/narrow-react-prop-types/SKILL.md).
5. [HumanLayer public skills catalogue](https://github.com/humanlayer/skills/blob/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/README.md).
6. [HumanLayer `test-it-locally` skill](https://github.com/humanlayer/humanlayer/blob/2d41fbc68f94322f35207c2247d35fee0a1c8781/.claude/skills/test-it-locally/SKILL.md).
7. [HumanLayer legacy `validate_plan` command](https://github.com/humanlayer/humanlayer/blob/99abe673498cf8bdcd5f989aebe9406a27185b3b/.claude/commands/validate_plan.md).
8. [HumanLayer repository replacement commit](https://github.com/humanlayer/humanlayer/commit/d8197bab07017a2e2bef91bc25b2ebec6a4575b4).
9. [Effect skill attribution](https://github.com/humanlayer/humanlayer/blob/2d41fbc68f94322f35207c2247d35fee0a1c8781/.claude/skills/effect-program-design/ATTRIBUTION.md).
10. [Official HumanLayer public repository listing API](https://api.github.com/orgs/humanlayer/repos?per_page=100).
11. [Inspected current HumanLayer tree](https://api.github.com/repos/humanlayer/humanlayer/git/trees/2d41fbc68f94322f35207c2247d35fee0a1c8781?recursive=1).
12. [Inspected legacy HumanLayer tree](https://api.github.com/repos/humanlayer/humanlayer/git/trees/99abe673498cf8bdcd5f989aebe9406a27185b3b?recursive=1).
13. [Public skills history API](https://api.github.com/repos/humanlayer/skills/commits?sha=4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329&per_page=100).
14. [Rechecked official HumanLayer README](https://raw.githubusercontent.com/humanlayer/skills/main/README.md).
15. [Rechecked complete official skill tree](https://api.github.com/repos/humanlayer/skills/git/trees/main?recursive=1), returned commit `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329`.
16. [HumanLayer candidate `skills/simplify/SKILL.md`, HTTP 404](https://raw.githubusercontent.com/humanlayer/skills/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/skills/simplify/SKILL.md).
17. [HumanLayer candidate `skills/simplify-tests/SKILL.md`, HTTP 404](https://raw.githubusercontent.com/humanlayer/skills/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/skills/simplify-tests/SKILL.md).
18. [pi-pack README API](https://api.github.com/repos/fosskar/pi-pack/readme), returned README blob `0d9411ed66380e84e2628e393cf30aca7b51cb26`. [Readable source](https://github.com/fosskar/pi-pack/blob/main/README.md).
19. [pi-pack candidate skill file, HTTP 404](https://raw.githubusercontent.com/fosskar/pi-pack/main/skills/simplify/SKILL.md).
20. [pi-pack complete tree API](https://api.github.com/repos/fosskar/pi-pack/git/trees/main?recursive=1), returned commit `2fd23361fa3e094991bb789528bbb95b3a58eeda` with `truncated: false`.
21. [Anthropic's credited `code-simplifier` agent](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/plugins/code-simplifier/agents/code-simplifier.md).
