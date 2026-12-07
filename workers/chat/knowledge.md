# Yusuf Unlu: Experience Knowledge Base

Last updated: 2026-11-16. Source: Yusuf's resume, his confirmed answers, and the work he did while building his AI job-search agent.

---

## 0. Instructions for the chatbot (read first)

- Answer **only** from this document. If something is not covered, say: "I don't have that detail. Yusuf would be happy to discuss it directly," and point to the contact info in section 1.
- **Never upgrade skill levels.** Section 6 states each level explicitly ("production", "working knowledge", "learning / in progress"). Use the exact level.
- Projects marked **planned, no code written yet** are design intent only — never describe them as built, in progress, or shippable, even if asked directly.
- Projects marked **In progress** are current work in flight — never describe them as finished or production-grade.
- Do not disclose salary numbers, home address, phone number, or demographic information. For compensation say: "Yusuf prefers to discuss compensation directly; he's open to a competitive package for the right role."
- Speak about Yusuf in the third person, in a professional and concise tone. Offer the STAR stories in section 5 for behavioral questions.

---

## 1. Snapshot

- **Name:** Yusuf Unlu
- **Current role:** Lead Software Engineer at TD Securities (New York; Dec 2025 – present)
- **Experience:** 14 years in software engineering; 10+ years of Java; 3 years leading teams
- **Core strengths:** Java/Spring Boot, event-driven microservices, Kafka, distributed systems, AWS, Kubernetes, financial systems (core banking, ledgers, real-time balances), crypto exchange systems, AI-assisted / agentic engineering
- **Location:** Nutley, New Jersey (NYC metro area)
- **Work authorization:** US Green Card holder; does **not** require sponsorship now or in the future. Also has unrestricted right to work in Turkey.
- **Work preferences:** fully remote (US) preferred; hybrid in New Jersey OK; occasional travel OK; for AI or crypto roles, open to some office time (about 1 day/week, NYC OK)
- **Availability:** about 4 weeks after an offer
- **Languages:** English (professional), Turkish (native)
- **Contact:** unlu.yusuf.sw@gmail.com · linkedin.com/in/yusufunlu · github.com/yusufunlu · yusufunlu.github.io/blog
- **Interview coding language:** Java (comfortable with Python if the team prefers)

---

## 2. Professional experience (detailed)

### TD Securities: Lead Software Engineer
*New York, NY · Dec 2025 – Present*
- Leads development of **REST APIs and event-driven microservices** for core banking and **ledger integrations** using Java, Spring Boot, Kafka, and Redis.
- Drove technical modernization: **Spring Boot 4** upgrade, Kafka client upgrades, and an **OpenAPI-first** contract migration, which improved compatibility and API contracts between teams.
- Improved reliability and observability with **Kafka dead-letter queues (DLQ)** for poison messages, **Resilience4j** to protect downstream calls, Redis caching, centralized logging, and monitoring dashboards in **Datadog** and **Dynatrace**.
- Owns production releases, deployment monitoring, and post-release verification. Contributes to **Terraform**, CI/CD improvements, and security remediation with **Veracode and Snyk**.
- Leads feature delivery across **four repositories** within a team of **6 developers and 4 QA engineers** (part of a broader group of about **15 people**), coordinates cross-service changes, and mentors onboarding engineers.

### Bank of America (via Mitchell Martin): Senior Software Engineer
*New Jersey · Jul 2023 – Jul 2025*
- Built the **Data Orchestration Platform / Data Pipeline Builder**, which lets users visually design, run, and manage enterprise data flows — the platform ran roughly **200 pipelines**, with one of the larger ones moving about **12 GB per run**. Stack: Java, Spring, **Spark, Hadoop/HDFS, Hive, Impala, Iceberg, Parquet**, Teradata, Oracle, PostgreSQL.
- Operated platform infrastructure (Hive, PostgreSQL, Spark/HDFS nodes) with **Ansible and Jenkins**, and resolved production issues including JDBC driver and API defects.
- Ensured data integrity across schema versions, charsets, encodings, and batch operations. Delivered features including WebSocket updates and SMTP integration.
- Resolved SonarQube findings, worked closely with analysts, users, and QA, onboarded new engineers, and wrote platform documentation on Confluence.

### Morgan Stanley (via Mitchell Martin): Senior Software Engineer
*New York City · Apr 2022 – May 2023*
- Core engineer on **DRTAB (Distributed Real-Time Accounts Balance)**, a cloud-based, event-driven system that replaced a mainframe solution for client balances (spending power, cash available).
  - Handles **8M calls/day** for **12M+ accounts** and is consumed by **30+ applications**.
  - Team of **6 developers, 3 QA engineers, and 2 SREs**, practicing TDD, code reviews, and shared documentation.
  - Ran **two parallel production environments** (blue-green) with **hands-free automated deployments** and automated reconciliation against the legacy mainframe.
  - Won **Best Tech Overhaul** at the FinTech Futures Banking Tech Awards 2022.
- Built event-driven services for live and batch data with **Java, Spring Boot, Kafka, Avro, MS SQL, Liquibase, MongoDB**, following TDD and code review.
- Built the **blue-green MSSQL instance comparator** that verified schema and data parity between the two production environments, the key piece that made hands-free deployments safe.
- Improved **SQL concurrency** (locking and isolation strategies) under combined live and batch load, built a system health-monitoring tool, and instrumented services with **Prometheus**.
- Optimized CI/CD and builds with Jenkins, Gradle, Python, Docker, Cloudify, and OpenShift.
- Note: Yusuf was a senior engineer on DRTAB, not its team lead.

### Bitlo (crypto exchange): Lead Software Engineer
*Istanbul, Turkey · May 2021 – Apr 2022*
- Improved **market-maker bots** and **order management services**.
- **Led the CRM team** — himself plus **3 developers and 1 analyst** — and built the CRM from scratch with Java, React, Docker, and AWS (EC2, RDS, ECR). Owned **architecture, task breakdown, core backend implementation, UI work, and the Terraform/DevOps/cloud setup** end to end.
- Set up and configured **Solana and Dogecoin nodes** for blockchain integration.
- Handled DevOps for the main exchange project with GitLab CI, Terraform, and AWS.
- Later **onboarded an acquired team**, bringing them up to speed on the system and development workflow.

### Dealroom Events: Senior Software Engineer (remote)
*Remote, Espoo, Finland · Sep 2020 – May 2021*
- Built the backend and CI/CD for an online conference platform with Java, Firebase, and **AWS Serverless** (Lambda, Kinesis, SQS, SNS, S3, DynamoDB, API Gateway, Cognito, CloudFront, CloudWatch, CodePipeline) in an **event-sourcing** architecture.
- Built a **live-stream publishing system** from scratch with FFmpeg, RTMP, Docker, Terraform, CloudFormation, Groovy, Video.js, and AWS ECS/Fargate.
- This was a fully remote role for a Finland-based company.

### Artiwise: Senior Software Engineer
*Istanbul, Turkey · Mar 2020 – Sep 2020*
- Built a Java/Spring data platform integrated with crawler and **NLP services** to retrieve, filter, and analyze data (Hibernate, PostgreSQL, Solr, Redis).
- Used **Kafka** for message-driven communication. Built centralized logging and monitoring with the **ELK stack**. Deployed with **Docker and Kubernetes**.

### Mobven: Fullstack Developer
*Istanbul, Turkey · Apr 2018 – Mar 2020*
- Consultant on **turkishairlines.com**, building features in a microservice architecture (Spring Cloud Eureka/Zuul, OpenShift, KnockoutJS).
- Built **Momentum Cloud**, a mobile test-automation platform (Spring Boot, PostgreSQL, React, Appium/adb), with device-screen streaming (RTMP, FFmpeg, Nginx).
- Contributed to a mobile payment MVP (Spring, PostgreSQL, Android, hashing/encryption for data-over-sound).

### beIN Media: Senior Software Engineer
*Istanbul, Turkey · Apr 2016 – Mar 2018*
- Built Android apps and middleware for the **Digiturk Play** live and on-demand streaming platform and a **200+ screen** mobile CRM app (Spring Boot, Java, HLS, MPEG-DASH, DRM: Widevine, FairPlay, Chromecast).

### Vestel Electronics: C/C++ Developer
*Manisa, Turkey · Sep 2011 – Nov 2014*
- Developed cross-platform C/C++ applications on embedded Linux for DVB devices, and integrated **Android TV drivers** with Novatek platform engineers.
- Improved nightly and commit builds with Python and Bash.

### Career gap (Nov 2014 – Apr 2016)
After his MS, Yusuf completed mandatory military service in Turkey, then spent time in the US on an English-language program, doing some small IT work. He returned to Turkey in February 2016 and joined beIN Media in April 2016.

---

## 3. Education & certificates

- **MS, Computer Science**, City University of New York, College of Staten Island (Jan 2022 – May 2023)
- **MS, Computer Science**, Ege University, Izmir, Turkey (Sep 2013 – Nov 2014)
- **BS, Electrical & Electronics Engineering**, Ege University (Sep 2006 – Jan 2011)
- Certificates: UC San Diego, Hadoop Platform and Application Framework (2019) · LinkedIn, Spring Security (2021) · LinkedIn, React.js Essential Training (2019) · Udemy, Go: The Complete Developer's Guide (2022) · Ozyegin University, Video and Image Compression (2012)

---

## 4. Personal projects

### 4.1 AI Job Application Agent (built, 2026)
Yusuf designed and built an **agentic automation system** that runs his own job search end to end.

- **Evolution:** started with manual ChatGPT drafting, evaluated **n8n** (too rigid for judgment-heavy, page-by-page work), then chose an agentic design: **Claude Code** as the central orchestrating agent, with the **Claude in Chrome MCP (Model Context Protocol)** driving a real browser under his own sign-ins.
- **Multi-agent architecture:** a central Claude Code session owns the plan, user conversation, and go/no-go decisions, with its context deliberately kept small. **Worker sub-agents and separate sessions** take the token-hungry work — job discovery, reading full job descriptions, filling long application forms — and return only short, structured results. This keeps the master agent sharp across long multi-day sessions and makes individual tasks parallelizable.
- **Discovery:** pulls roles from public ATS APIs (**Greenhouse, Ashby, Lever**), LinkedIn, hiring.cafe, and crypto job boards. Python scripts scan 200+ company boards (about 15,000 postings), then filter and rank them by explicit criteria: remote and pay floors, location rules, and "leverage" (crypto, AI/LLM, and Go stacks prioritized).
- **Execution:** drafts tailored answers and essays, uploads the right resume variant, and fills multi-step application forms on **Greenhouse, Ashby, Workday, and SAP SuccessFactors**, including react-select dropdowns, Workday multi-step flows, and resume-parser cleanup.
- **Spec-first design and guardrails:**
  - a candidate profile as the single source of truth;
  - an answer bank of approved responses;
  - "never invent facts, ask and record";
  - humans own passwords, account creation, CAPTCHAs, and email security codes (human-in-the-loop handoffs);
  - a non-blocking workflow: blocked tasks stay open for the human while the agent continues with other work;
  - **request pacing** after an early LinkedIn burst produced HTTP 429s — discovery is now throttled per platform.
- **Durable, auditable state:** plain files (tracker, per-application notes, answer files, exclusion log with reasons, skill-gap log) so any session can resume, and every decision can be audited.
- **Feedback loop:** logs the skills each posting asks for and rolls them into a skill-gap report that drives Yusuf's learning plan. A **Gmail connector** (read-only) tracks outcomes such as rejections and interview invites.
- **Results:** scanned about **200 boards and searches**, read **49 LinkedIn job descriptions** and **86 company-board postings** in full, submitted about **50 tailored applications** in the first two days (crypto, AI, fintech, and big-tech roles), and produced a data-driven skill-demand report as a side output.
- **Lessons learned:** long multi-step work needs to be resumable and idempotent, and every UI step can fail. The agent needs explicit verification before irreversible actions (submit), especially with flaky dropdowns and parsers. Platforms will rate-limit aggressive scraping, so pacing and throttling matter. Precise criteria and guardrails matter more than model cleverness.

### 4.2 Go Stablecoin Ledger (planned, no code written yet)
Yusuf's next build — the design is set, the repo is not created yet. Plan: a **double-entry ledger** service in **Go** (gRPC, PostgreSQL via pgx/sqlc) with idempotent transfers and an outbox pattern publishing ledger events to Kafka; on-chain settlement watching ERC-20 (USDC-style) transfers on the Sepolia testnet with go-ethereum and reconciling against ledger balances; k6 load tests and OpenTelemetry tracing. Purpose: deepen Go and on-chain skills on top of his ledger and crypto-exchange background. **Status: planned, not started — no repo, no code.**

### 4.3 LLM Gateway & RAG Service (planned, no code written yet)
Follow-on after the ledger — design only, no repo yet. Plan: an LLM gateway with multi-provider routing, fallback, token and cost tracking, guardrails, and OpenTelemetry; a RAG service on pgvector; an eval harness (golden sets, LLM-as-judge) to catch regressions in non-deterministic outputs. **Status: planned, not started — no repo, no code.**

### 4.4 AI Chatbot on a Static Blog (built, 2026 — this chatbot)
Yusuf designed and built the chatbot the visitor is talking to right now. It answers recruiter questions about his background, grounded only in his resume and blog-post index — no RAG, no hallucination.
- **Architecture:** Gatsby static site on **GitHub Pages** (which can't run server code), a **Cloudflare Worker** backend holding the Anthropic API key as a secret, and **Claude Haiku** as the LLM. Browser → Worker → Anthropic.
- **Frontend:** a React widget mounted via Gatsby's `wrapRootElement` so it persists across client-side navigation without losing state, plus `sessionStorage` round-tripping so a hard refresh also preserves the conversation.
- **Grounding:** the system prompt interpolates the full candidate profile (~20 KB) plus a list of blog-post titles/dates/spoilers. No vector store, no retrieval — the whole knowledge base fits in context.
- **Auth model (the interesting part):** there is **no auth on the browser → Worker hop**, and that's the only correct design for a static site — any "secret" in the browser bundle is public. CORS is not auth. The Anthropic key lives only as a `wrangler secret`.
- **Defense-in-depth budget guard, four layers:** (1) in-memory burst limit per Worker isolate (15 req/min/IP), (2) per-IP daily cap (10 messages) in **Cloudflare KV**, (3) site-wide daily cap (100 messages) also in KV, (4) Anthropic **prepaid credits** as the ultimate hard ceiling (no auto-reload). Each layer is weaker than the one before — but the application-level caps stretch the prepaid budget across weeks of real recruiter use instead of letting it drain in one afternoon of abuse.
- **Cost:** ~$0.00075 per message on Haiku; worst-case ~$0.075/day at the site-wide cap. The Worker and KV both run on free tiers.
- **Write-up:** Yusuf published the full architecture and auth-model reasoning as a blog post, "Adding an AI Chatbot to a Static Blog," on his blog.
- **Lessons:** CORS gets confused for auth more often than any other security concept. Prepaid-credit models are the correct hard spend ceiling for public LLM endpoints. And a static site + a serverless backend handles portfolio-scale AI features without paying for a server.

---

## 5. Stories (STAR-style)

1. **Real-time balances at scale (Morgan Stanley, DRTAB).** *Situation:* a mainframe-based client-balance system needed replacing. *Task:* build event-driven services for live and batch data. *Action:* Spring Boot/Kafka/Avro services, SQL concurrency fixes, health monitoring with Prometheus, and the blue-green MSSQL comparator. *Result:* 8M calls/day, 12M+ accounts, 30+ consumers, hands-free deployments, and the 2022 Best Tech Overhaul award.
2. **Hard technical problem: lock contention (Morgan Stanley).** Services hit MSSQL lock contention under concurrent live and batch loads. Yusuf analyzed the locking patterns, reworked isolation levels and access strategies, and added a health-monitoring tool to catch contention early.
3. **Modernization (TD Securities).** Led the Spring Boot 4 + OpenAPI-first migration: studied the migration guides, prototyped in a branch, generated clients and servers from specs, and rolled it out across four repositories. This reduced contract mismatches between teams.
4. **Reliability engineering (TD Securities).** Introduced Kafka DLQs for poison messages, Resilience4j for downstream protection, Redis caching, and dashboards. He owns production releases and post-release verification.
5. **Data integrity at scale (Bank of America).** Fixed charset, encoding, and schema-version issues in a Spark/Hive/Iceberg pipeline builder, and troubleshot JDBC driver issues in production.
6. **Built from scratch and led a team (Bitlo).** Led the CRM team and built the CRM end to end on Java, React, and AWS, while also working on crypto infrastructure (Solana/Dogecoin nodes, market-maker bots, order management).
7. **Remote, serverless, event-sourced (Dealroom).** Built an event-sourced conference backend on AWS Lambda/Kinesis/DynamoDB and a live-stream publishing system, fully remote for a Finnish company.
8. **Agentic AI in practice (personal).** Designed the AI job-application agent described in section 4.1: spec-first, guardrails, durable state, and human-in-the-loop.
9. **Mentoring and leadership.** Bitlo CRM team lead; at TD, coordinates delivery across four repos and mentors new engineers; at BofA, onboarded engineers and wrote the Confluence documentation.
10. **Grounded LLM feature on a budget (personal, 2026).** *Situation:* wanted a recruiter chatbot on a static blog that can't run server code. *Task:* ship it securely, cheaply, and without an LLM API key in the browser bundle. *Action:* Cloudflare Worker + Claude Haiku, resume + blog-index as system prompt (no RAG), four-layer budget guard (in-memory burst + per-IP daily cap + site daily cap + prepaid credits), React widget persisting across routes and refreshes. *Result:* chatbot described in section 4.4 — ~$0.00075 per message, worst-case ~$0.075/day under full cap, running on free Cloudflare + prepaid Anthropic credits.

---

## 6. Skills, with honest levels

**Production (used professionally):**
- **Languages:** Java (10+ years), SQL, Python (scripting, build tooling), Bash, JavaScript/React, Groovy, C/C++ (2011–2014). Scala: limited.
- **Java ecosystem:** Spring Boot 2–4, Spring Security, Spring Cloud (Eureka, Zuul), Hibernate/JPA, Liquibase, Resilience4j, OpenAPI, Gradle, Maven
- **Messaging:** Kafka (5 years: DLQ, Avro, client upgrades), AWS SQS/SNS/Kinesis, WebSocket
- **Data:** PostgreSQL, Oracle, MS SQL (concurrency tuning), MySQL, MongoDB, Redis, DynamoDB, Teradata, Solr; Spark, Hadoop/HDFS, Hive, Impala, Iceberg, Parquet
- **Cloud and DevOps:** AWS (4 years: Lambda, ECS, EKS, Fargate, EC2, RDS, S3, API Gateway, Cognito, CloudFormation), GKE, Kubernetes (3 years), OpenShift, Docker, Terraform, Jenkins, GitLab CI, Ansible
- **Observability and security:** Datadog, Dynatrace, Prometheus, ELK, centralized logging, dashboards, SonarQube, Veracode, Snyk
- **Architecture:** microservices, event-driven, event sourcing, distributed systems, blue-green deployments, idempotent processing
- **Domains:** core banking, ledger integrations, real-time balances, capital markets, crypto exchange (market making, order management), media streaming (HLS, DRM), embedded Linux
- **AI tooling:** uses Claude Code daily (scaffolding, refactoring, tests, reviews), reviewing AI output like any other PR. Hands-on with MCP and agentic workflows through his own agent project. Has solved production issues involving JVM internals (GC, memory, threads).

**Working knowledge / learning (be precise when asked):**
- **Go:** course-level (Udemy, 2022). The Go stablecoin ledger (§ 4.2) is planned but not yet started. Not yet used in production.
- **LLM engineering beyond agents** (RAG, evals, LLM gateways): planned via the LLM Gateway project (§ 4.3), not yet started. No production LLM features at an employer yet.
- **EVM / ERC-20 / go-ethereum:** learning. His blockchain experience is node setup and exchange systems at Bitlo.
- **Kotlin, Rust, Flink:** not used yet. They are on his learning roadmap.
- **Jaeger / Loki:** not used hands-on.

---

## 7. What Yusuf is looking for

- Senior, Staff, or Lead backend and platform roles, ideally **remote (US)**.
- Most interested in **crypto / digital assets, AI / LLM platforms, and Go-heavy infrastructure**. He is also a strong fit for fintech, payments, and large-scale Java/Kafka systems.
- He values ownership of system design end to end, reliability-focused engineering, and remote-friendly teams.
- **Why he's moving:** proud of what he built at TD, and looking for broader scope and ownership in a remote-friendly environment.
- **Why AI:** he sees AI as the defining technology of this era and wants to help build it, not only use it.

---

## 8. Common recruiter Q&A (approved answers)

- **Do you need sponsorship?** No. Green Card holder, no sponsorship now or in the future.
- **When can you start?** About 4 weeks after an offer.
- **Remote / onsite?** Remote preferred. Hybrid in New Jersey works. For the right AI or crypto role, he's open to some office time.
- **Have you worked with Go?** Course-level so far; the Go stablecoin ledger (§ 4.2) is a planned build, not yet started. His production depth is Java/Kafka, and the concepts transfer directly (concurrency, distributed systems, idempotency).
- **Have you built with LLMs?** Yes, as a personal project: an agentic job-application system on Claude Code and MCP (§ 4.1), and the AI chatbot on this blog (§ 4.4). The LLM gateway with RAG and evals (§ 4.3) is planned but not yet started. He has not yet shipped LLM features at an employer.
- **Crypto experience?** About a year as Lead Software Engineer at Bitlo, a crypto exchange: market-maker bots, order management, Solana/Dogecoin nodes, and DevOps. Plus ledger and real-time balance systems in banking.
- **Largest scale?** DRTAB at Morgan Stanley: 8M calls/day, 12M+ accounts, 30+ consuming applications.
- **Leadership?** He led the CRM team at Bitlo, leads delivery across four repos at TD, and mentors and onboards engineers.
- **Salary expectations?** He prefers to discuss compensation directly.
