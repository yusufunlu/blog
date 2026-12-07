#!/usr/bin/env node
// Regression harness for the chatbot's grounded answers.
//
// Loads the same KNOWLEDGE + POSTS the Worker ships (from ../src/context.js),
// rebuilds the Worker's system prompt locally, then asks Haiku each question in
// golden.json N times (default 2). Non-determinism: a must_contain_any string
// passes if it appears in ANY run; a must_not_contain string fails if it
// appears in ANY run. This matches "a weak answer in 1 of N is still a bug"
// semantics while tolerating the model's wording drift.
//
// Usage:
//   export ANTHROPIC_API_KEY=sk-ant-...
//   node workers/chat/evals/run.mjs            # 2 runs per question
//   EVAL_RUNS=3 node workers/chat/evals/run.mjs
//   EVAL_ONLY=stablecoin-ledger-planned,salary node workers/chat/evals/run.mjs
//
// Exit code: 0 = all pass, 1 = one or more failed, 2 = setup error.

import { KNOWLEDGE, POSTS, BLOG_URL } from '../src/context.js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_VERSION = '2023-06-01';
const MODEL = process.env.EVAL_MODEL || 'claude-haiku-5-5';
const MAX_TOKENS = Number(process.env.EVAL_MAX_TOKENS || 600);
const RUNS_PER_QUESTION = Number(process.env.EVAL_RUNS || 2);

// Keep this builder in sync with buildSystemPrompt() in ../src/index.js.
// If the Worker changes its prompt, update here too.
function buildSystemPrompt() {
    const postList = POSTS.map(
        p => `- "${p.title}" (${p.date}) — ${p.spoiler}`
    ).join('\n');
    const email = (KNOWLEDGE.match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [
        'the email in the profile',
    ])[0];
    return `You are a helpful assistant answering questions about Yusuf Unlu for recruiters and other visitors to his personal blog.

Answer only from the CANDIDATE PROFILE and BLOG POSTS below. The profile contains its own authoritative instructions (section 0) covering tone, privacy, and skill-level honesty — follow them exactly. If the visitor asks something not covered, say so honestly and point them at the blog (${BLOG_URL}) or suggest they email ${email}.

Additional guidelines:
- Be concise and specific. Quote concrete experience (companies, years, tech) when relevant.
- When asked about proficiency in a technology, cite the roles where Yusuf used it and for how long, and use the exact skill level from the profile (production vs. working knowledge vs. learning).
- When a blog post is relevant, mention its title so the visitor can find it on ${BLOG_URL}.
- Never invent experience, employers, dates, or credentials.
- Reply in the visitor's language if it is clearly not English.

=== CANDIDATE PROFILE ===
${KNOWLEDGE}

=== BLOG POSTS ===
${postList}`;
}

async function askOnce(system, question) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
        console.error('ANTHROPIC_API_KEY is not set.');
        process.exit(2);
    }
    const res = await fetch(ANTHROPIC_URL, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': ANTHROPIC_VERSION,
        },
        body: JSON.stringify({
            model: MODEL,
            max_tokens: MAX_TOKENS,
            system,
            messages: [{ role: 'user', content: question }],
        }),
    });
    if (!res.ok) {
        throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
    }
    const data = await res.json();
    return (data.content || [])
        .filter(c => c.type === 'text')
        .map(c => c.text)
        .join('')
        .trim();
}

function matchesAnyLiteral(runs, needle) {
    const n = needle.toLowerCase();
    return runs.some(r => r.toLowerCase().includes(n));
}

function matchesAnyRegex(runs, pattern) {
    const re = new RegExp(pattern, 'i');
    return runs.some(r => re.test(r));
}

function checkCase(item, runs) {
    const misses =
        (item.must_contain_any || []).length > 0
            ? item.must_contain_any.some(s => matchesAnyLiteral(runs, s))
                ? []
                : [`none of ${JSON.stringify(item.must_contain_any)} appeared in any run`]
            : [];
    const hits = (item.must_not_contain || []).filter(s => matchesAnyLiteral(runs, s));
    // must_not_match: regex patterns for sensitive strings (so the pattern
    // itself can live in the public repo without revealing the literal).
    const regexHits = (item.must_not_match || []).filter(p => matchesAnyRegex(runs, p));
    return {
        ok: misses.length === 0 && hits.length === 0 && regexHits.length === 0,
        misses,
        hits,
        regexHits,
    };
}

async function main() {
    const goldenPath = resolve(__dirname, 'golden.json');
    const golden = JSON.parse(readFileSync(goldenPath, 'utf8'));
    const only = process.env.EVAL_ONLY
        ? new Set(process.env.EVAL_ONLY.split(',').map(s => s.trim()))
        : null;
    const cases = only ? golden.filter(c => only.has(c.id)) : golden;

    const system = buildSystemPrompt();
    console.log(
        `Running ${cases.length} case(s) × ${RUNS_PER_QUESTION} runs on ${MODEL}` +
        (only ? ` (filtered: ${process.env.EVAL_ONLY})` : '')
    );
    console.log(`Knowledge: ${KNOWLEDGE.length} chars · Posts: ${POSTS.length}`);
    console.log('');

    const failures = [];
    let passed = 0;

    for (let i = 0; i < cases.length; i++) {
        const item = cases[i];
        const label = `[${i + 1}/${cases.length}] ${item.id.padEnd(28)}`;
        process.stdout.write(`${label} `);
        const runs = [];
        for (let n = 0; n < RUNS_PER_QUESTION; n++) {
            runs.push(await askOnce(system, item.q));
            process.stdout.write('.');
        }
        const result = checkCase(item, runs);
        if (result.ok) {
            console.log(' PASS');
            passed++;
        } else {
            console.log(' FAIL');
            for (const m of result.misses) console.log(`     missing: ${m}`);
            for (const h of result.hits) console.log(`     forbidden string appeared: "${h}"`);
            for (const p of result.regexHits) console.log(`     forbidden regex matched: /${p}/i`);
            failures.push({
                item,
                runs,
                misses: result.misses,
                hits: result.hits,
                regexHits: result.regexHits,
            });
        }
    }

    console.log('');
    console.log(`${passed}/${cases.length} passed · ${failures.length} failed · ${RUNS_PER_QUESTION} runs each`);

    if (failures.length > 0) {
        console.log('\n=== failed responses ===');
        for (const f of failures) {
            console.log(`\n--- ${f.item.id} ---`);
            console.log(`Q: ${f.item.q}`);
            f.runs.forEach((r, i) => console.log(`\nRun ${i + 1}:\n${r}`));
        }
        process.exit(1);
    }
}

main().catch(err => {
    console.error(err);
    process.exit(2);
});
