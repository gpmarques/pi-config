---
name: craft
description: >-
  Cross-domain constraint and craft discipline for non-trivial work across
  systems engineering, algorithms, data analysis, formal verification, writing,
  audio or visual media, and interface design. Use to set per-domain quality
  standards and prohibitive constraints, inspect raw input semantics, pick and
  share tools, minimize error surface with explicit exclusions, prune plans,
  hand off constraints to subagents, and pause at mid-work review gates. Runs
  directly when no other workflow is active, or inside an active workflow's
  plan and review gates without adding duplicate stops. Not for trivial tweaks.
---

# Craft

Deliver high-craft work across any domain by setting prohibitive constraints before execution, inspecting raw inputs, minimizing error surface, and focusing on load-bearing details.

Skip this skill for trivial edits such as typos, renames, or one-line changes. If another active workflow already owns the plan or review gates, apply these steps inside that workflow's plan and review gates instead of creating a second plan or extra stops.

## Workflow

### 1. Define the user need and domains

Start with who the work is for and what they need. Identify every domain the task touches, such as systems engineering, algorithms, data analysis, formal verification, writing, audio or visual media, or interface design.

### 2. Set standards, decisions, and constraints per domain

For each domain, answer three questions:

1. What does good look like for that user need?
2. What decisions must you make so the output is high quality?
3. What constraints will prevent you and any subagents from making bad decisions?

A constraint is a limit or prohibition, never a feature to add.

### 3. Ground constraints in minimalism without loss

Keep the irreducible core and cut the chaff. Provide one clear path rather than duplicate abstractions, redundant flags or configuration knobs, repeated explanations, or unnecessary UI chrome.

### 4. Use the right tool for the job

Pick the right tool for each part of the task: data structure, compiler or solver, system service, statistical test, interface control, or agent skill. Record every choice so you can share it with the user.

### 5. Verify raw input semantics before building

Before building on an API, log stream, dataset, sensor catalog, or benchmark, inspect its contract:

1. What it was designed to record.
2. How its pipeline transforms or filters signals (sampling windows, timeouts, resolution limits, upper limits, or quality flags).
3. Where using it outside its contract will manufacture artifacts or blind spots.

Do not build on a raw source until its semantics support the question you are asking.

### 6. Aim for a minimum error surface

Apply minimum error surface across code, data, prose, and presentation. Write down in your working plan what you will intentionally leave out because it does not serve the user need, instead of exposing every parameter, intermediate metric, inventory count, or workspace detail just because you have it.

Every extra knob, exported field, or repeated number is a surface that can break, go stale, or contradict another section. Include only what is needed and state each load-bearing fact once.

### 7. Prune the plan

Plan what you are going to do, apply your constraints to the plan, and iterate until only the essential work remains.

### 8. Focus on craft and execution finesse

Within those constraints, put effort into load-bearing details rather than extra features:

- **Systems code:** clean failure boundaries and resource cleanup.
- **Proofs and solvers:** tight invariants and edge-case coverage.
- **Experiments and analysis:** calibrated null controls.
- **Prose and audio:** natural cadence.
- **Interfaces:** balanced typography and alignment.

### 9. Share in chat and hand off to subagents

Share four items with the user in chat:

1. The pruned plan.
2. The tool choices.
3. The domain constraints.
4. What was intentionally left out.

Pass all four items, along with the user need, to every subagent you delegate to.

### 10. Pause at mid-work review gates

Pause at mid-work review gates to make sure that:

1. The direction still serves the user need.
2. The output meets the standard for each domain.
3. You and any subagents are sticking to the constraints you set.
