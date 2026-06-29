@AGENTS.md

# Salon Kalkanı

No-show ve gelir kaybı önleme PWA'sı — kuaför ve güzellik salonları için.

## Development

- Development tool: Claude Code only.
- Prompts should be scoped, incremental, and token-efficient.
- Prefer small, targeted edits over full refactors.
- Do not rewrite unrelated files.

## Product

- UI language: Turkish (always).
- Stack: Next.js App Router, TypeScript, Tailwind CSS.
- MVP scope: local mock data only. Avoid backend, auth, Supabase, payment,
  and real WhatsApp API integrations until explicitly requested.

## Infrastructure references

Full Claude Code infrastructure references (Skills, MCP, design references)
live in `docs/claude-code-infrastructure.md`. Only read that file when a task
explicitly needs that infrastructure — not for normal product work.
