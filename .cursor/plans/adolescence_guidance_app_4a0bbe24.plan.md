---
name: Adolescence Guidance App
overview: Build a React Native mobile app that gives teenagers age-appropriate guidance and gives parents a trusted, bounded window into their teen's journey—delivered through expert-reviewed content, structured learning paths, and a safety-first AI assistant, rolled out in clear phases from foundation to full vision.
todos:
  - id: scaffold-project
    content: Create Expo React Native + TypeScript monorepo at ~/Projects/adolescence-guide
    status: in_progress
  - id: setup-supabase
    content: "Provision Supabase: auth, users/teen/parent tables, RLS policies, parent_teen_links"
    status: pending
  - id: setup-cms
    content: Configure Sanity/Strapi with article and learning-path schemas; seed one pilot path
    status: pending
  - id: phase1-teen-app
    content: "Build Phase 1: onboarding, age-filtered content library, one guided path with progress"
    status: pending
  - id: phase2-linking
    content: "Build Phase 2: parent-teen invite linking, privacy toggles, parent dashboard"
    status: pending
  - id: phase3-ai-chat
    content: "Build Phase 3: Edge Function AI chat with age-band prompts, crisis detection, citations"
    status: pending
  - id: content-pipeline
    content: "Parallel: recruit advisors, define topic pillars, produce expert-reviewed content"
    status: pending
  - id: phase5-launch
    content: "Phase 5: legal review, accessibility, beta testing, app store submission"
    status: pending
isProject: false
---

# Adolescence Guidance App — Build Plan

## Product vision

A **dual-audience mobile app** where:
- **Teens** explore topics privately, follow guided paths, and ask questions in a safe AI chat.
- **Parents** get age-appropriate resources, conversation starters, and optional visibility into shared progress—without violating teen privacy.

**Core principle:** Trust through **expert-reviewed content**, **strict age gating**, and **transparent parent–teen boundaries**.

---

## Personas and user flows

```mermaid
flowchart TD
    subgraph onboarding [Onboarding]
        Start[App launch] --> Role{Select role}
        Role -->|Teen| TeenAge[Enter age band]
        Role -->|Parent| ParentSignup[Create parent account]
        TeenAge --> TeenConsent{Under 13?}
        TeenConsent -->|Yes| ParentLinkRequired[Require parent link + consent]
        TeenConsent -->|No| TeenProfile[Create teen profile]
        ParentSignup --> ParentDashboard[Parent home]
        ParentLinkRequired --> ParentDashboard
        TeenProfile --> TeenHome[Teen home]
    end

    subgraph teenFlow [Teen experience]
        TeenHome --> Library[Content library]
        TeenHome --> Paths[Guided paths]
        TeenHome --> Chat[AI chat]
        TeenHome --> LinkParent[Link parent optional/required]
    end

    subgraph parentFlow [Parent experience]
        ParentDashboard --> ParentContent[Parent resources]
        ParentDashboard --> LinkedTeens[Linked teens overview]
        ParentDashboard --> Starters[Conversation starters]
        LinkedTeens --> SharedProgress[Shared path progress only]
    end
```

---

## Recommended tech stack

| Layer | Choice | Why |
|-------|--------|-----|
| Mobile | **React Native + Expo** (TypeScript) | One codebase for iOS/Android; fast iteration; OTA updates |
| Backend | **Supabase** (Postgres, Auth, RLS, Edge Functions) | Auth + DB + row-level security fits parent/teen privacy model |
| AI | **OpenAI or Anthropic API** via Edge Function proxy | Never expose API keys in the app; server-side guardrails |
| CMS | **Sanity** or **Strapi** | Non-engineers can publish expert-reviewed articles and path content |
| Analytics | **PostHog** (privacy-conscious) | Funnel and feature usage without selling data |
| Notifications | **Expo Notifications + FCM/APNs** | Path reminders, parent link invites |

**Project location:** `~/Projects/adolescence-guide/` (or your preferred name), initialized with Expo + TypeScript.

---

## Information architecture (full vision)

### Teen-facing
1. **Home** — Continue path, suggested article, quick “Ask something” entry
2. **Explore** — Topic library filtered by age band (e.g. 13–15, 16–17)
3. **Paths** — Multi-step modules (puberty, mental health, friendships, digital life, identity, family)
4. **Ask** — AI chat with citations to library content when possible
5. **Me** — Profile, linked parent status, privacy settings, crisis resources (always one tap away)

### Parent-facing
1. **Home** — Linked teen(s), recommended reads, conversation prompts
2. **Learn** — Parent-specific articles (how to listen, when to seek help)
3. **Teen overview** — Only **explicitly shared** data: path completion %, topics teen opted to share
4. **Link teen** — Invite code / QR flow

### Shared backend concepts
- **Age bands** drive content visibility and AI tone
- **Share flags** on path progress (teen controls what parents see)
- **Crisis keywords** bypass normal chat and surface hotline UI immediately

---

## Safety, privacy, and compliance (non-negotiable)

Build these into **Phase 1**, not as an afterthought:

1. **COPPA / minor privacy**
   - Under-13: parent account required; minimal data collection; no behavioral ads
   - Clear privacy policy and terms written for families (legal review before launch)

2. **Parent–teen data boundaries**
   - Postgres **Row Level Security (RLS)** so parents only read `teen_shared_*` tables
   - Teens see a plain-language “What my parent can see” screen

3. **AI guardrails** (server-side in Edge Function)
   - System prompt locked to educational/supportive tone; refuse medical/legal diagnosis
   - Topic blocklist + age-band content policies
   - **Crisis detection** → static crisis screen (988, Crisis Text Line, local equivalents)
   - Log flagged sessions for human review (no full chat storage for minors by default—or short retention with consent)

4. **Content trust**
   - Every article/path step has `reviewedBy`, `reviewedAt`, `ageBands[]`
   - “Not a substitute for professional care” disclaimer on mental health content

5. **App store requirements**
   - Apple/Google families & health-related metadata
   - Age rating aligned with content (likely 12+ or 17+ depending on topics)

---

## Data model (high level)

```mermaid
erDiagram
    users ||--o| teen_profiles : has
    users ||--o| parent_profiles : has
    users ||--o{ parent_teen_links : participates
    teen_profiles ||--o{ path_progress : tracks
    teen_profiles ||--o{ chat_sessions : owns
    content_articles }o--o{ age_bands : tagged
    learning_paths ||--|{ path_steps : contains
    path_progress }o--|| learning_paths : references
    parent_teen_links {
        uuid id
        uuid parent_user_id
        uuid teen_user_id
        string status
        timestamp linked_at
    }
    path_progress {
        uuid id
        uuid teen_id
        uuid path_id
        int step_index
        boolean shared_with_parent
    }
```

---

## Phased delivery (full vision, incremental build)

### Phase 1 — Foundation (weeks 1–4)
**Goal:** Authenticated app shell, age-aware content, one complete path.

- Expo project scaffold: navigation (React Navigation), theming, accessible UI
- Supabase Auth: email + magic link or Apple/Google sign-in
- Role-based onboarding (teen vs parent) + age band selection
- CMS integration: fetch articles by topic + age band
- **One pilot path** (e.g. “Understanding emotions”) with 5–7 steps and progress persistence
- Static crisis resources screen (global header button)
- Basic parent account creation (no linking yet)

**Exit criteria:** Teen can sign up, read filtered content, complete a path, and see progress.

### Phase 2 — Parent–teen linking and trust (weeks 5–7)
**Goal:** Family accounts with explicit privacy controls.

- Invite-code link flow (parent generates → teen accepts)
- RLS policies for all parent/teen tables
- Teen privacy settings: per-path “share with parent” toggle
- Parent home: linked teen list + shared progress only
- Parent content library (conversation starters tied to path topics)
- Push notifications for link invites and path reminders

**Exit criteria:** Parent and teen linked; teen controls visibility; parent cannot access chat or private activity.

### Phase 3 — AI assistant with guardrails (weeks 8–10)
**Goal:** Safe “Ask” experience grounded in your content.

- Supabase Edge Function: `chat` endpoint with rate limits per user
- System prompts per age band; retrieval of relevant CMS articles injected into context
- Crisis keyword detection → crisis UI (no continued AI chat)
- Chat UI: streaming responses, “Based on our guides” citations
- Session metadata only (no long-term chat storage for teens unless opted in)

**Exit criteria:** Teen can ask questions; crisis cases escalate correctly; responses stay on-topic and age-appropriate.

### Phase 4 — Content scale and engagement (weeks 11–14)
**Goal:** Enough library depth to feel like a real product.

- 5–8 guided paths across core adolescence topics
- 40–60 expert-reviewed articles (batch content pipeline in CMS)
- Search and topic filters
- Bookmarks and “continue reading”
- Parent weekly digest (optional notification of shared milestones)

### Phase 5 — Quality, compliance, and launch (weeks 15–18)
**Goal:** TestFlight / Play Internal → public beta.

- Legal: privacy policy, terms, parental consent copy
- Accessibility pass (screen reader, dynamic type, contrast)
- Beta with 10–20 families; structured feedback on tone and usefulness
- Analytics funnels (onboarding completion, path completion, chat usage)
- App Store / Play Store submission assets
- Incident process for flagged AI/content reports

---

## Suggested project structure

```
adolescence-guide/
├── apps/
│   └── mobile/                 # Expo React Native app
│       ├── app/                # Expo Router screens
│       ├── components/
│       ├── features/
│       │   ├── auth/
│       │   ├── content/
│       │   ├── paths/
│       │   ├── chat/
│       │   └── parent/
│       ├── lib/                # supabase client, api hooks
│       └── constants/          # age bands, crisis resources
├── packages/
│   └── shared/                 # types, zod schemas, age-band helpers
├── supabase/
│   ├── migrations/
│   └── functions/chat/         # AI proxy + guardrails
└── cms/                        # Sanity/Strapi schema + seed content
```

---

## MVP content strategy (parallel track)

Content quality is the product. Start this **in Phase 1** alongside engineering:

1. Define **8–10 topic pillars** (mental health, body changes, friendships, school stress, identity, family conflict, digital safety, substances, consent/relationships, future planning)
2. Recruit **1–2 adolescent health advisors** (pediatrician, school counselor, or licensed therapist) to review all copy
3. Write teen copy in **second person, non-judgmental tone**; parent copy in **“how to support”** framing
4. Each path step: short read (2–3 min) + reflection prompt + optional “talk to a parent about this” share toggle

---

## Key risks and mitigations

| Risk | Mitigation |
|------|------------|
| AI gives harmful advice | Server guardrails, crisis routing, human review queue, no open-ended medical claims |
| Parents over-surveil teens | Opt-in sharing only; clear UX; no chat/transcript access |
| Regulatory exposure | Legal review; minimal data; no ads targeting minors |
| Thin content at launch | Ship one excellent path before scaling; quality bar over quantity |
| Teen distrust | Brand as “for you, not for parents to spy”; teen-first design |

---

## Success metrics (first 90 days post-beta)

- **Activation:** 60%+ of signups complete onboarding and one path step
- **Trust:** \< 1% flagged AI sessions requiring escalation review
- **Family value:** 40%+ of teen accounts link a parent voluntarily
- **Retention:** 30%+ week-4 return among teens who completed one path

---

## What we will build first (immediate next steps after plan approval)

1. Create `~/Projects/adolescence-guide` with Expo + TypeScript + Expo Router
2. Provision Supabase project (auth, core tables, RLS skeleton)
3. Set up CMS with article + path schemas and seed **one pilot path**
4. Implement teen onboarding, content library, and path UI
5. Draft crisis resources and privacy copy placeholders for legal review

No code will be written until you confirm this plan.
