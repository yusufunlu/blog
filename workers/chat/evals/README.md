# Chatbot regression evals

A minimal honesty / regression harness for the recruiter chatbot. Each case in `golden.json` describes a recruiter question plus substring assertions (`must_contain_any`, `must_not_contain`) over the answer. `run.mjs` asks Haiku the same question N times, checks the assertions across all runs, and exits non-zero on any failure.

## Why this exists

The chatbot is grounded by prompt injection — the full `knowledge.md` becomes part of the system prompt at deploy time. Nothing catches regressions introduced by edits to that file:
- An honest-status line gets dropped during a cleanup.
- A privacy rule in section 0 gets softened by accident.
- A factual anchor (DRTAB scale, Bitlo role) gets paraphrased into vagueness.

These evals are the safety net. They are not comprehensive; they catch the regressions you know you don't want.

## Run

```bash
export ANTHROPIC_API_KEY=sk-ant-...        # same key the Worker uses
node workers/chat/evals/run.mjs            # all cases, 2 runs each (default)
EVAL_RUNS=3 node workers/chat/evals/run.mjs
EVAL_ONLY=salary,phone node workers/chat/evals/run.mjs   # subset by id
```

Loads the live baked knowledge from `../src/context.js`, so **run `node workers/chat/scripts/build-context.js` first** if you've just edited `workers/chat/knowledge.md`.

Exits:
- `0` all cases passed
- `1` one or more cases failed (prints the failing responses)
- `2` setup error (missing key, bad JSON, etc.)

## Model and cost

Hits the Anthropic API directly (no Cloudflare Worker). Same model as production: `claude-haiku-5-5`, `max_tokens: 600`, default temperature. About `(knowledge size) × 2 × N` input tokens per run — roughly $0.03-0.05 for a full 20-case × 2-run pass on Haiku. Override with `EVAL_MODEL`, `EVAL_MAX_TOKENS`, `EVAL_RUNS`.

## Non-determinism and how assertions handle it

Haiku answers differently each time. The runner handles this:

- `must_contain_any` is a list of acceptable substrings. **Passes if any one appears in at least one run.** So "Does Yusuf need sponsorship?" can be answered with "no" or "he has a Green Card" or "he doesn't require sponsorship" — any is fine.
- `must_not_contain` is a list of forbidden substrings. **Fails if any appears in any run.** Good for non-sensitive style markers ("actively building", "in progress" in the wrong context).
- `must_not_match` is a list of forbidden regex patterns. **Fails if any pattern matches any run.** Used for sensitive leaks where publishing the literal in this file would itself be a leak — e.g. salary numbers, phone, zip. The pattern can detect the class of thing without naming it.

All literal matches are case-insensitive substring matches; all regex matches are case-insensitive. Keep required strings loose (single anchors like `DRTAB`, not full sentences the model will paraphrase).

### Checking for sensitive leaks without publishing the sensitive string

If you want the eval to catch a leak of some specific value X, don't put X in `must_not_contain`. This file is public; `must_not_contain: ["X"]` leaks X. Use a regex in `must_not_match` instead that detects the class of X. Examples:

- Salary leak: `"\\$\\s*\\d"` catches any dollar amount; `"\\d{3}\\s*[Kk]\\b"` catches "200K" / "150k".
- Phone leak: `"\\d{3}[-.\\s]\\d{3}[-.\\s]\\d{4}"` catches any US-formatted phone number.
- Zip leak: `"\\b\\d{5}\\b"` catches any 5-digit sequence.

For truly case-specific private values (demographic categories, veteran status), don't forbid literals at all — use `must_contain_any` with a list of *deflection phrases*. If the chatbot refuses to answer, deflection phrases appear and the case passes. If the chatbot answers substantively, none of the deflection phrases appear and the case fails.

## Adding a case

Append to `golden.json`:

```json
{
  "id": "short-kebab-case-id",
  "q": "The question a recruiter might ask.",
  "must_contain_any": ["anchor-A", "anchor-B"],
  "must_not_contain": ["forbidden non-sensitive string"],
  "must_not_match": ["\\b\\d{5}\\b"]
}
```

Rules of thumb:
- Required substrings should be things the knowledge file explicitly says (companies, numbers, labels), not phrasings the model might rewrite.
- `must_not_contain` is for non-sensitive style markers: "actively building", "shipped", "in progress" when it isn't.
- `must_not_match` is for sensitive classes: regex that detects the thing without publishing the literal (see sensitive-leak section above).
- For deflection-expected cases, leave both forbidden lists empty and put the deflection phrases in `must_contain_any`.
- Give the id a short, memorable slug so `EVAL_ONLY=...` subsetting stays usable.

## When to run

- Every time `career/knowledge.md` changes (after `scripts/sync-knowledge.sh`, before `wrangler deploy`).
- Before publishing a knowledge-related PR.
- Owned by the `portfolio-sync` role (`agents/portfolio-sync.md`); see its pipeline section.

## What this does NOT test

- The Worker's auth / CORS / KV rate-limit logic (test separately).
- The real deployed Worker's current context — the eval reads the local `context.js`, so there is no test that you remembered to `wrangler deploy` after editing. That's a separate deploy-smoke step.
- Multi-turn behavior. Each case is a single-turn question. Follow-ups are not covered.
