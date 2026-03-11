# TDD Agent Memory - DG Web Tools

## Project: dg_web_tools

### Stack
- Next.js 16 (App Router, Turbopack)
- TypeScript 5.x (strict mode)
- Tailwind CSS v4 + shadcn/ui (@base-ui/react variant, NOT Radix UI)
- Drizzle ORM + NeonDB Serverless
- Vitest v4 + @testing-library/react

### Key Patterns

1. shadcn/ui uses @base-ui/react (not Radix UI) - SheetTrigger does NOT support asChild prop
2. pnpm-workspace.yaml needs `onlyBuiltDependencies: [esbuild]` for Vitest to work
3. create-next-app blocks existing files - use temp dir then copy
4. Drizzle ORM relations functions have low line coverage by V8 - expected behavior
5. next.config.ts turbopack.root must use __dirname (absolute path)

### Test Coverage Baseline
- lib/tools.ts: 100%
- lib/utils.ts: 100%
- components/tools/ToolCard.tsx: 100%
- lib/db/schema.ts: ~42% (Drizzle internal functions not invocable in unit tests)
