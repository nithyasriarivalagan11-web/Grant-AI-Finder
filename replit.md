# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains an AI Grant Proposal Generator — a full-stack web app that uses Google Gemini AI to generate professional, submission-ready grant proposals.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: Google Gemini (via Replit AI Integrations) — gemini-3-flash-preview

## Apps

- **grant-generator** (`artifacts/grant-generator`) — React + Vite frontend at `/`
- **api-server** (`artifacts/api-server`) — Express backend at `/api`

## Key Features

- Generate professional grant proposals via Gemini AI (8-section structured output)
- Proposal history page with past submissions
- Download proposal as markdown file
- Full proposal stored in PostgreSQL

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Database Schema

- `grants` — stores all generated proposals (funding, researcher, idea, all proposal sections, full markdown text)

## AI Integration

- Uses `@workspace/integrations-gemini-ai` lib which wraps the `@google/genai` SDK
- API key and base URL are auto-configured via Replit AI Integrations (no user key needed)
- Model: `gemini-3-flash-preview`

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
