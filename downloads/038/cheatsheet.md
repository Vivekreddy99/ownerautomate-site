# dsh-superagent cheat sheet (Repo to Reality ep 038)

Repo: https://github.com/deepseek-ai/dsh-superagent-prototype
Facts from the README and GitHub repo data, pulled 2 November 2026. Not installed or run on camera.

## What it is
- A proactive coding agent for **one GitHub repository**, packaged as a bundle for DeepSeek Harness (https://www.deepseek.com/en/harness/).
- It listens to GitHub and, optionally, Feishu chat.
- The README calls it a **research prototype for reference only, not an official DeepSeek product**.

## How it works (per the README)
1. It listens to the repo (and optionally Feishu).
2. Someone allowed asks it for work. It acts only when asked, or when a rule the team wrote allows it.
3. It opens a work item and does the job in its own agent session and its own directory.
4. It answers in the original conversation, for example with a pull request.
5. A web panel shows what needs a person.

## The rule behind it
"Take as little human attention as possible, and give as much value as possible." It speaks only when someone must act or can use a result. Full reasoning: docs/000-philosophy.md.

## Setup
- Not a 5-minute install. The README says setup has many steps, so a coding agent does it with you.
- Prompt to give your coding agent:
  `Read SETUP.md in this repository and set up dsh-superagent with me.`
- It asks one short question at a time, shows the full plan once, then installs and configures.
- Manual route: docs/006-deployment.md (setup, configuration, upgrades, troubleshooting).
- Developers: `pnpm check` runs the typecheck, tests and build.

## Cost
- Code: free, MIT license.
- DeepSeek Harness and model usage: price not listed in the README. Check DeepSeek's Harness page before planning on it.

## Limits and risks (from the README)
- Research code, not production-ready. May contain bugs; coding style may be inconsistent.
- Much of the engineering was done by coding agents. Review and adapt before using it.
- Not identical to DeepSeek's internal version; some designs in their article are not implemented.
- Repo on 2 Nov 2026: created 31 Oct, 11,802 stars, 1,223 forks, no releases, Issues turned off.

## Versus a session coding agent (Claude Code, Codex)
- Session agent: you open a session, prompt it, and the answer comes back in your window.
- dsh-superagent: an allowed person asks on GitHub or chat; the answer lands in that thread, e.g. a pull request; a panel tracks what needs a person.
- No benchmarks were published in the README.

## Verdict for a small business owner
- Software product with developers on GitHub: read it, test it on a throwaway repo.
- One freelancer maintaining your website: not yet.
- Everyone else: steal the idea (an agent that waits to be asked and only speaks when you must act), not the code.

One line: a free blueprint for teams with developers, not a tool for owners this month.

Not sponsored. No affiliate links. Not affiliated with DeepSeek.
