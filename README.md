# Adolescence Guide

A React Native mobile app that gives teenagers age-appropriate guidance and helps parents support them—with expert-reviewed content, guided learning paths, and a safety-first AI assistant.

## Structure

```
adolescence-guide/
├── apps/mobile/          # Expo React Native app
├── packages/shared/      # Shared types, schemas, constants
├── supabase/             # Database migrations and Edge Functions
└── cms/                  # Content schemas and seed data
```

## Quick start

1. Copy environment files:
   ```bash
   cp apps/mobile/.env.example apps/mobile/.env
   cp supabase/.env.example supabase/.env
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start Supabase locally (requires [Supabase CLI](https://supabase.com/docs/guides/cli)):
   ```bash
   cd supabase && supabase start
   supabase db reset
   ```

4. Run the mobile app:
   ```bash
   npm run mobile
   ```

## Features

- **Teen experience:** age-filtered articles, guided paths, AI chat with guardrails
- **Parent experience:** conversation starters, linked teen overview (opt-in sharing only)
- **Safety:** crisis detection, RLS privacy boundaries, expert-reviewed content metadata

## Deployment

See [docs/launch-checklist.md](docs/launch-checklist.md) for beta testing and app store submission steps.
