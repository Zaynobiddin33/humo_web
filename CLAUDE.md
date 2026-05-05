# Humopedia Project

## Agent Pipeline

When building or modifying frontend features, use this three-stage agent pipeline in order:

### 1. Idea Refiner (`idea-refiner`)
- **Role:** Takes the user's raw prompt/idea and refines it into a clear, structured, professional-grade concept.
- **When:** Always run first when the user describes a new feature, page, component, or design change.
- **Output:** A polished brief with clear requirements, scope, and direction that feeds into the next stage.

### 2. Creative Agent (`creative-agent`)
- **Role:** Takes the refined idea and produces a creative, visually striking, best-appealing design approach.
- **When:** Run after the idea refiner has produced a clear brief. The creative agent designs the actual solution -- layout, interactions, visual direction, and code.
- **Output:** The implemented frontend code (HTML/CSS/JS) with bold, original design choices.

### 3. UI/UX Expert (`ui-ux-expert`)
- **Role:** Reviews the creative agent's output for UI/UX quality, accessibility, spacing, typography, responsiveness, and polish. Applies fixes directly.
- **When:** Always run last, after any frontend content is created or edited. This is mandatory -- do not skip.
- **Output:** Production-ready frontend code with all UI/UX issues resolved.

### Pipeline Rules
- For new features or significant changes: run all three agents in sequence (idea-refiner → creative-agent → ui-ux-expert).
- For minor edits or tweaks: the ui-ux-expert alone is sufficient.
- Each agent is launched via the Task tool with the appropriate `subagent_type`.
- Do not wait for the user to ask -- run the pipeline proactively.

## gstack

Use the `/browse` skill from gstack for **all web browsing**. Never use `mcp__claude-in-chrome__*` tools.

### Available skills

/office-hours, /plan-ceo-review, /plan-eng-review, /plan-design-review, /design-consultation, /design-shotgun, /design-html, /review, /ship, /land-and-deploy, /canary, /benchmark, /browse, /connect-chrome, /qa, /qa-only, /design-review, /setup-browser-cookies, /setup-deploy, /setup-gbrain, /retro, /investigate, /document-release, /codex, /cso, /autoplan, /plan-devex-review, /devex-review, /careful, /freeze, /guard, /unfreeze, /gstack-upgrade, /learn

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
