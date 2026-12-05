---
title: How I run four projects with Claude Code — a hub, four repos, three agents
date: '2026-12-04'
spoiler: Agent-agnostic AGENTS.md, a coordinator that doesn't know details, and the rule that stops LLMs from lying about progress
---

I have four side projects running in parallel, all meant to build evidence of senior backend work in Go, crypto, and LLM/agent systems. The frustration that drove this post is a small one. Every time I opened Claude Code in a different folder, the session had forgotten what the *other* projects were doing. The chatbot session knew the blog; the blog session knew nothing about the crypto exchange. I didn't want a project-level memory file in each repo saying "there are three siblings." I wanted a coordinator that knew the whole picture and delegated down.

The setup I landed on is a hub repo that holds nothing except coordination, and four sibling repos it clones next to itself. One shared instruction file governs every project. Three neutral roles get called as subagents when they're useful. This post is how it fits together and why the small decisions matter.

## The layout

```
my-agent-hub/
  AGENTS.md         <- source of truth (any tool reads this)
  CLAUDE.md         <- one line: @AGENTS.md
  PROJECTS.md       <- status board
  projects.json     <- list of repos to clone
  scripts/
    sync-projects.sh
  agents/           <- neutral role definitions
    reviewer.md
    project-dev.md
    portfolio-sync.md
  .claude/agents/   <- thin Claude Code wrappers that point back to agents/
  crypto-exchange/  <- its own git repo (gitignored by the hub)
  blog/             <- its own git repo
  go-tinyclient/    <- its own git repo
  career/           <- its own git repo (private, local-only)
```

The hub repo tracks only its own files. Every sibling is its own git repository, cloned into a sub-folder, and the hub's `.gitignore` is one line, `/*/`, with narrow exceptions so the hub never accidentally tracks sibling contents.

The four projects:

- **crypto-exchange** — a two-service mini exchange that matches orders off-chain (Java 21, Spring Boot 3.5, Kafka) and settles ERC-20 transfers on Ethereum Sepolia (Web3j, Postgres). Status: working. Next step is Testcontainers tests and Flyway migrations.
- **blog** — this site. Gatsby on GitHub Pages, plus a Cloudflare Worker running an AI recruiter chatbot on Claude Haiku. (The chatbot was the subject of the previous post.)
- **go-tinyclient** — a small HTTP client library in Go from 2021. Done, older code. It sits in the roster because it's real evidence of pre-ChatGPT Go.
- **career** — a private, local-only workspace where an agent reads job boards, decides fit against my criteria, fills applications, and tracks outcomes. Not public and never will be.

Two more projects are planned but not built: a Go stablecoin ledger and an LLM gateway. They appear on the status board as *planned*, not *done*. The honest-status rule is worth its own section below.

## Agent-agnostic by default

The core rule: nothing important lives in any one tool's memory. Claude Code has an auto-memory system that writes files under `~/.claude/projects/<slug>/memory/`. Cursor and Codex have their own. These files are invisible to every other tool. If I ever switch tools, or run two tools in parallel, the "knowledge" evaporates.

So the convention is: every durable fact — roles, rules, status, strategy — goes into `AGENTS.md` or a sibling file in the repo. `CLAUDE.md` is a one-line wrapper:

```
@AGENTS.md
```

That line tells Claude Code to load `AGENTS.md` as its project instructions. The next tool I try will get its own wrapper (`.codex/`, `.cursor/`, whatever is idiomatic) pointing back to the same file. The project's instructions are tool-neutral.

Inside the career project I added an explicit section stating that no tool's auto-memory should be used — durable knowledge goes in specific repo files, mapped to what kind of knowledge each one holds. A rule, not a wish.

## The coordinator doesn't know details

When a Claude Code session starts at the hub, `AGENTS.md` tells it: you are the coordinator. You know what projects exist, their stage, and how they relate. You do not hold their details. Each project has its own `AGENTS.md`.

So the hub session's job is to answer questions like "which project is blocked on what", "is the knowledge base in sync with reality", "where does this new piece of information belong", and to **delegate** down. When it's time to touch code inside a project, the right move is a separate session started in that project's folder — or a subagent assigned to a specific role.

## Three roles

The `agents/` folder has three neutral role definitions:

- **reviewer** — read-only diff/feature review for correctness, security, clarity, test coverage.
- **project-dev** — implements features inside one specific project.
- **portfolio-sync** — propagates project milestones to the README, resume notes, and the chatbot's knowledge base.

Each role is a plain Markdown file with a one-paragraph purpose and a checklist. A Claude Code session discovers them because a matching wrapper at `.claude/agents/<name>.md` carries YAML frontmatter and one line of body: "follow the role definition in `agents/<name>.md`". If I ever try a tool that discovers subagents differently, I write the same wrapper in that tool's format. The role itself doesn't change.

A typical coordinator interaction looks like: I type `@reviewer please check the last commit in crypto-exchange`. The coordinator invokes the subagent, which reads its role file plus the hub rules, runs its checks, and returns a ranked list of findings. The coordinator doesn't do the review itself — that would pollute its context with code it doesn't need to remember.

## The sync script

The hub's `projects.json` lists each sibling repo:

```json
{
  "projects": [
    {
      "name": "crypto-exchange",
      "folder": "crypto-exchange",
      "repo": "https://github.com/yusufunlu/crypto-exchange.git",
      "branch": "main"
    }
  ]
}
```

`scripts/sync-projects.sh` is the first thing any agent runs at session start. It clones missing repos, fast-forwards clean ones, and — critically — never touches a repo with uncommitted changes or unpushed commits. It only reports those as `DIRTY`, `AHEAD`, or `DIVERGED`. If a sibling has in-progress work, the coordinator sees it and tells me instead of helpfully overwriting anything.

## Honest status, enforced in the rules

LLMs are good at describing things. They are also good at describing *unbuilt things* as if they exist. Left unchecked, I'd end up with a README that claims a feature is live, a resume bullet that overstates a project, or a chatbot that confidently answers "yes, that's done" about something that is three-quarters planning.

Rule 7 in the hub `AGENTS.md`:

> Be honest about status: never describe in-progress work as finished in READMEs, resumes, or chatbot context.

This flows everywhere. The status board uses `Working`, `Live`, `Done`, `Active`, `Planned`. The chatbot's knowledge base has a section-0 instruction telling the model not to upgrade skill levels or describe planned work as done. The `portfolio-sync` role is literally about propagating real changes, not aspirational ones, to the public surfaces.

## What's coming next

The career project is where this gets interesting. A planned **`career`** subagent will own the full loop end to end: searching LinkedIn and a curated list of boards (ATS public APIs for Greenhouse, Ashby, Lever; a few crypto-specific sites that need a logged-in browser), scoring each listing against my criteria, opening the apply link in Chrome, filling the form from the profile, reading email verification codes from Gmail when needed, and either submitting or filing the blocker in a "not-completed" folder with a reason.

The scaffolding is files, not shared memory — a queue of Markdown entries with YAML headers (salary, tech, apply link, resume variant), a submitted folder, a not-completed folder, an excluded list. The agent can be interrupted and resumed, every decision is auditable, and the human stays in the loop only where it matters: CAPTCHAs, new accounts, approvals. That's the pattern I want to prove out, because it's also what a lot of production LLM systems look like under the hood — small, well-scoped agents passing structured artifacts around, with a human in the loop only at the edges.

The hub pattern isn't ambitious on its own. It's a few files and a sync script. What it buys is the ability to run several projects in parallel without any of them drifting out of sync — and the discipline to keep the LLM honest about what's real.
