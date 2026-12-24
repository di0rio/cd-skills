# cd-skills

How I work with AI coding agents: the skills and tools I use every day, the ones I reach for now and then, and the ones I wrote.

See it at [cd-skills.di0rio.dev](https://cd-skills.di0rio.dev).

## Every day

| Tool | What it does |
| --- | --- |
| [grill me](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) | Interviews me about the plan until no decision is left open. |
| [using-superpowers](https://github.com/obra/superpowers) | Makes the agent look for the right skill before it answers anything. |
| [dox](https://github.com/agent0ai/dox) | A tree of `AGENTS.md` files. The agent reads a folder's rules before touching it and updates them after. |
| [graphify](https://github.com/Graphify-Labs/graphify) | Turns the project into a graph the agent queries to find how the parts connect. |
| [caveman](https://github.com/JuliusBrussee/caveman) | The agent answers short, with no filler. Code and error messages stay exact. |
| [rtk](https://github.com/rtk-ai/rtk) | A command-line proxy that trims command output before it reaches the agent. |
| [ponytail-review](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-review) | Reviews a change like whoever gets paged when it breaks. Correct and safe come first, lean comes last. |
| implementar (private) | Takes a change from request to delivery, with a review and an end-to-end test. |
| revisar-e-testar (private) | Calls ponytail-review and tests every round with the app running. |
| gravar-video (private) | Records product demos at 60 fps, with zoom, cursor and captions. |

## Now and then

| Tool | What it's for |
| --- | --- |
| [impeccable](https://github.com/pbakaus/impeccable) | Design, critique and polish an interface. |
| [emil-design-eng](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | Component polish and animation decisions. |
| [apple-design](https://github.com/emilkowalski/skills/tree/main/skills/apple-design) | Gestures, springs and motion the Apple way. |
| [animate](https://github.com/emilkowalski/skills/tree/main/skills/animate) | Build an animation from scratch. |
| [mobbin](https://docs.mobbin.com/mcp/introduction) | Find screen references from real apps. |
| [coss](https://coss.com/ui) | Use coss ui components the right way. |
| [better-writing](https://github.com/jakubkrehel/skills/tree/main/skills/better-writing) | Review button, error and empty state copy. |
| [deslop](https://github.com/cursor/plugins/tree/main/cursor-team-kit/skills/deslop) | Clean AI slop out of the code. |
| [systematic-debugging](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) | Find the cause of a bug before fixing it. |
| [context7](https://github.com/upstash/context7) | Read a library's current docs. |

## The ones I wrote

They work with Claude Code, Codex, Cursor and others. Each one is a single `SKILL.md`, with a Portuguese version next to it (`SKILL.pt.md`).

| Skill | What it does |
| --- | --- |
| [clean-code-ai](skills/clean-code-ai/) | Asks for the smallest correct, safe and readable change that fits the project, with security, correctness and contracts above "do less". Tested on a small blind benchmark ([`bench/clean-code-ai/`](bench/clean-code-ai/)). |
| [portfolio-demo](skills/portfolio-demo/) | Turns "record a demo of this project" into a short product video: the agent picks one flow, rehearses it, writes the shot list, captures it by script (or hands it to you to record in Recordly) and reviews the export frame by frame. |
| [humanizar](skills/humanizar/) | Keeps text in the voice of whoever signs it: rewrites text that reads like AI, writes new text in your voice, and takes inspiration from someone else's text without copying it. Catches the tics that survive a first revision. English and Portuguese. |

## Install the ones I wrote

With the [skills CLI](https://skills.sh), pick one or more skills from the list:

```bash
npx skills add di0rio/cd-skills
```

Or a single skill by name:

```bash
npx skills add di0rio/cd-skills --skill clean-code-ai
```

Claude Code, by hand: save the skill's `SKILL.md` (or `SKILL.pt.md`, renamed to `SKILL.md`) in `~/.claude/skills/<skill>/`. Each skill's README has the exact `curl` command.

Any other agent: paste the body of `SKILL.md` into your rules file (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`).

## License

[MIT](LICENSE)
