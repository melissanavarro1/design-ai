# Component documentation template

How every component is documented, in Figma and in code, so humans and agents read the same rules.
Reference implementation: **Button** (Figma "Button documentation" frame `60838:27770`,
`src/components/Button/Button.agents.md`).

## Principle

- **Humans** read the guideline sections (examples, do/don't, anatomy).
- **Agents** read `<Name>.rules.md` (also shown in Figma section **07 Agentic documentation**) and `<Name>.agents.md`.
- Every rule is written **once**, with a stable ID, in `<Name>.rules.md` (the source of truth). Figma section 07
  shows the identical text in its Rules block. Human sections only point to it with an **Agent rule tag**.

## Figma documentation frame

| # | Section | Audience | Rule prefix |
|---|---|---|---|
| — | Overview header | Humans | — |
| 01 | Choose the right interaction / purpose and usage | Humans | `USE` |
| 02 | Emphasis or variant selection | Humans | `EMP` |
| 03 | Properties and sizes (instance configuration) | Humans | `CFG` |
| 04 | Anatomy | Humans | — |
| 05 | Do / don't | Humans (examples are evidence for agents) | `DD` |
| 06 | States and accessibility | Humans | `A11Y` |
| 07 | Agentic documentation | Agents | all rules live here |
| 08 | Code & MCP | Developers and agents | — |

Component-specific prefixes are allowed when a section needs one (e.g. `CNT` for content rules),
listed in section 07.

### Agent rule tag

Local component **"Docs / Agent rule tag"** (on the Buttons page), text property `Rules`.
Place an instance:

- right after the introduction of each section that has rules:
  `AGENT RULES · DD-1 – DD-4 → 07 AGENTIC DOCUMENTATION`
- under each do/don't pair, grouped with it in a "Guidance block" auto-layout frame:
  `AGENT RULE · DD-2 → 07 AGENTIC DOCUMENTATION`

### Section 07 content (Roboto Mono, copy-pasteable markdown)

```
# <Name> — <short description>

## Source and version
Figma file · page node · Code path · Status · Last synced (date)

## Observed configuration (verified in this file)
Component sets, variant properties and values, component properties, default variant, key sizes.

## Rules
(exact copy of <Name>.rules.md)

## Interaction evidence
What the file proves (prototype reactions) and what must be verified in code.

## To validate
Figma ↔ code differences and open questions.

## References
<Name>.agents.md (same rule IDs) · Storybook path · Material reference
```

## Rule writing guide

- One rule = one checkable statement. Prefer numbers and names of props/variants
  ("max 1 `filled` per action group") over advice ("don't overuse filled").
- Add **Fails when** with concrete examples an agent can detect.
- Add **Correct code** when the rule is about usage in a screen.
- Use Figma property names in Figma, React prop names in code (map them in `<Name>.agents.md` §3).

## Code files

`<Name>.rules.md` — the rules, as a markdown list. Format (see `Button.rules.md`):

```
### DD · Do / don't (Figma section 05)

- DD-1 · Rule in one sentence, Figma names first (code: React equivalent).
  - Fail: concrete, detectable examples.
  - Code: `correct usage`
```

`<Name>.agents.md` follows the Button structure:

1. Identity (paths, Figma nodes, rules file)
2. Rules — points to `<Name>.rules.md`
3. Props contract (prop ↔ Figma property, with rule IDs)
4. Composition (good code + anti-patterns tagged with rule IDs)
5. Known Figma ↔ code differences
6. Figma ↔ code workflow (MCP)
7. Agent checklist (by rule ID)

`<Name>.mdx` renders `<Name>.rules.md` and `<Name>.agents.md` in its last section, so Storybook shows the same rules.

## Keeping it in sync

When a rule changes: edit `<Name>.rules.md` first, then replace the Rules block of Figma section 07 with the
file's exact text (via `use_figma`, and read it back to confirm it is identical). Update the Agent rule tags if
the ID range of a section changed. Never edit rule text only in Figma.
