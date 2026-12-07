# AGENTS.md: blog (+ AI recruiter chatbot)

Yusuf's personal blog (Gatsby static site on GitHub Pages: https://yusufunlu.github.io/blog) with a floating **AI chatbot** that answers recruiter questions about his background.

Read the hub `../AGENTS.md` for shared rules. The chatbot design is explained in the post `src/pages/AI Chatbot On Static Blog/index.md`.

## Architecture
```
Browser widget (src/components/ChatWidget.js, mounted via wrapRootElement)
   │ POST /chat {question, history}         (no auth, by design)
   ▼
Cloudflare Worker (workers/chat/src/index.js)
   │ x-api-key from Worker secret ANTHROPIC_API_KEY
   ▼
Anthropic API (Claude Haiku)
```
- **Grounding:** `workers/chat/scripts/build-context.js` reads `workers/chat/knowledge.md` plus title/date/spoiler of every English post and generates `workers/chat/src/context.js` (system-prompt context). There is no RAG.
- **Budget guards:** per-IP rate limit (15/min, in-memory), daily per-IP cap and daily site-wide cap (Workers KV `CHAT_COUNTERS`, values in `wrangler.toml`), and the Anthropic prepaid balance as the final ceiling (auto-reload must stay off).

## Layout
- `src/pages/<Post Title>/index.md` (+ optional `index.tr.md` for Turkish): blog posts with frontmatter `title`, `date`, `spoiler`
- `src/components/`: React components (`ChatWidget.js`, `Layout.js`, `Bio.js`, ...)
- `gatsby-browser.js` / `gatsby-ssr.js`: `wrapRootElement` mounts the chat widget so it persists across navigation
- `workers/chat/`: Cloudflare Worker (`wrangler.toml`, `src/index.js`, `src/context.js`, `scripts/build-context.js`, `knowledge.md`)

## Commands
```bash
# First time on a machine (Apple Silicon-safe install):
npm run bootstrap                     # == npm install --ignore-scripts && npm rebuild sharp pngquant-bin
# (mozjpeg's native build is broken on macOS arm64; --ignore-scripts skips it.
#  sharp + pngquant-bin are the imagemin bins Gatsby actually needs, so we
#  rebuild them explicitly. Also requires: brew install jpeg-turbo nasm.)

npm run dev                           # local site at http://localhost:8000
npm run lint && npm run format
npm run build                         # production build
npm run deploy                        # build --prefix-paths + publish to gh-pages  ⚠️ public

# All Gatsby scripts above set NODE_OPTIONS=--openssl-legacy-provider for
# compatibility with Node 17+; it's baked into package.json, not a manual env.

# chatbot
node workers/chat/scripts/build-context.js   # regenerate context after editing knowledge.md or posts
npm run eval                                 # regression harness; needs ANTHROPIC_API_KEY exported
cd workers/chat && npx wrangler deploy       # ⚠️ public — run eval first
```

## Rules
1. **Deploys are public.** `npm run deploy` and `wrangler deploy` need Yusuf's explicit OK.
2. **Never commit secrets:** the Anthropic key lives only as a Worker secret (`wrangler secret put`). `.env.production` holds `GATSBY_CHAT_API_URL` and must stay git-ignored.
3. **Chatbot context must be truthful:** `workers/chat/knowledge.md` and any blog post describe only real experience, and in-progress projects are labeled as in progress. The canonical knowledge base lives in the private `career/knowledge.md`; edits here should be synced back there so career stays source of truth (this repo is public, career is not).
4. After editing posts or `workers/chat/knowledge.md`, regenerate `context.js` (`node workers/chat/scripts/build-context.js`) before deploying the Worker.
5. Keep SSR-safe code in components (no `window` during render; restore browser state in `useEffect`).

## Ideas already noted (from the chatbot post)
Turnstile captcha, streaming responses (SSE + TransformStream), embeddings over full post bodies.

## Definition of done
`npm run build` succeeds, lint passes, the chatbot context is regenerated if content changed, deploy is done only with approval, and the hub `PROJECTS.md` row is updated.
