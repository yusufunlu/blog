#!/usr/bin/env node
/*
 * Pre-commit guard: blog/workers/chat/knowledge.md is a copy of
 * career/knowledge.md (hub-sibling repo). If the two drift, the chatbot
 * silently serves whatever the blog side has, and career stops being
 * source of truth.
 *
 * This hook fails the commit if:
 *   - the staged diff touches workers/chat/knowledge.md, AND
 *   - a sibling career/knowledge.md exists, AND
 *   - the two files differ.
 *
 * It is a no-op when the staged diff does not touch that file, so normal
 * commits are fast. It also softly passes (with a warning) when there is
 * no sibling career/ — the blog repo can be cloned standalone.
 *
 * Bypass with `KNOWLEDGE_SYNC_ALLOW_DRIFT=1 git commit ...` only when you
 * intend to hand-edit the blog copy and will later reconcile upstream.
 */

const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const BLOG_PATH = 'workers/chat/knowledge.md';
const BLOG_ROOT = path.resolve(__dirname, '..');
const BLOG_FILE = path.join(BLOG_ROOT, BLOG_PATH);
const CAREER_FILE = path.resolve(BLOG_ROOT, '..', 'career', 'knowledge.md');

if (process.env.KNOWLEDGE_SYNC_ALLOW_DRIFT === '1') {
    console.log('[check-knowledge-sync] KNOWLEDGE_SYNC_ALLOW_DRIFT=1, skipping.');
    process.exit(0);
}

let staged;
try {
    staged = execSync('git diff --cached --name-only', {
        cwd: BLOG_ROOT,
        encoding: 'utf8',
    });
} catch (err) {
    console.error('[check-knowledge-sync] failed to read staged files:', err.message);
    process.exit(1);
}

if (!staged.split('\n').includes(BLOG_PATH)) {
    process.exit(0);
}

if (!fs.existsSync(CAREER_FILE)) {
    console.warn(
        `[check-knowledge-sync] sibling career/knowledge.md not found at ${CAREER_FILE}; ` +
        'cannot verify sync. If you cloned the blog standalone, this is fine. ' +
        'Otherwise run scripts/sync-knowledge.sh at the hub root.'
    );
    process.exit(0);
}

const blog = fs.readFileSync(BLOG_FILE);
const career = fs.readFileSync(CAREER_FILE);

if (blog.equals(career)) {
    process.exit(0);
}

console.error(
    '\n[check-knowledge-sync] FAIL: workers/chat/knowledge.md differs from career/knowledge.md.\n\n' +
    '  blog:   ' + BLOG_FILE + '\n' +
    '  career: ' + CAREER_FILE + '\n\n' +
    'career/knowledge.md is the source of truth; the blog copy must match.\n\n' +
    'Fix:\n' +
    '  1. If your edit belongs in career: move it to career/knowledge.md and run the hub script:\n' +
    '       /Users/yu/my-agent-hub/scripts/sync-knowledge.sh\n' +
    '     then commit again.\n' +
    '  2. To bypass intentionally (you will reconcile later): KNOWLEDGE_SYNC_ALLOW_DRIFT=1 git commit ...\n'
);
process.exit(1);
