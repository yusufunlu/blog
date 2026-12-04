---
title: JHipster — a Spring best-practice project template
date: '2020-08-27'
spoiler: Spring Cloud and microservice project
---

## What is JHipster and why use it
JHipster is actually a simple thing. It's a tool that generates a modern project template using popular Java, frontend, and database technologies.

For example, if you wanted to build a Spring project without JHipster, you could keep your database credentials inside the code, in a `.properties` file, in a `.yml` file, or — more sophisticated — on a separate config server. The most modern and flexible option here is to hold them in Spring Cloud. The benefit: people who see the code never see your dev, test, or production database passwords.

Back to JHipster. The subject is covered on Medium and elsewhere, but the information is inconsistent — one article uses one setup, another uses something else or adds something extra. The reader is left guessing which settings or tools are actually required. What we need is a lean, complete template that fits our goal, so we can focus on business logic in our own code.

That is what JHipster gives you — a "best-practice" scaffold that is neither over- nor underspecified. It does this with a CLI that asks simple questions and offers options.

I won't repeat the install steps from the official docs. I'll just note which option I chose and why:

1. **JHipster Online** — a web UI generates the project and pushes it to GitLab or GitHub. I wouldn't choose this, because UIs like this change frequently. It gives you UI experience, not development experience — and if something breaks you can only do what the UI allows.
2. **The most popular option — npm:** install `generator-jhipster` with npm and run it from the command line. We know npm manages Node.js packages; they end up either in a global `node_modules` folder on the machine or in the project's own `node_modules`.
3. **Yarn to install Node packages** — same as the npm path, but installing with Yarn instead. There are a few differences between Yarn and npm. Installing with npm can grow `node_modules` quite large. I don't know the implementation details of how Yarn improves on this, but Facebook's Yarn team specifically worked on it. One last warning — don't mix npm and Yarn for a single project. If you installed packages with Yarn, don't later run `npm install`; you'll hit compatibility issues.
4. **Docker container** — run a Docker image that contains the JHipster generator, step inside the container, and use the generator from there. This way the project is generated inside a Docker container.
