# berlinstartupjobs-cli

Searches berlinstartupjobs.com through its public WordPress REST API. Zero runtime
dependencies: `bun install` only pulls TypeScript types for `typecheck`.

```bash
bun run src/cli.ts search -q "data" --jobage 14 --format table
bun run src/cli.ts detail <id> --format plain
bun run test        # offline parsing tests plus a small live smoke test
bun run typecheck
```

See `../SKILL.md` for flags and `../url-reference.md` for the endpoints.
