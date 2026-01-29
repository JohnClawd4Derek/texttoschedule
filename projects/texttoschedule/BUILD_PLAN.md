# TextToSchedule - Build Plan

## Overview
A SaaS that converts plain text into calendar events using AI.
Target price: $3/month or usage-based ($0.05/parse)

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Hosting**: Vercel (free tier to start)
- **Database**: Supabase (auth + postgres)
- **AI**: Claude API (Haiku for cost efficiency)
- **Payments**: Stripe
- **Calendar**: Google Calendar API + ICS export

## Build Phases

### Phase 1: Project Setup ✅ COMPLETE
- [x] Create project directory
- [x] Initialize Next.js project (manual setup)
- [x] Set up Tailwind CSS
- [x] Create basic folder structure
- [x] Set up environment variables template

### Phase 2: Landing Page ✅ COMPLETE
- [x] Hero section with value proposition
- [x] How it works (3 steps)
- [x] Pricing section
- [x] CTA button
- [x] Dark mode support
- [x] Mobile responsive

### Phase 3: Core Parsing UI ✅ COMPLETE
- [x] Text input component (large textarea)
- [x] Timezone selector
- [x] Parse button
- [x] Loading state
- [x] Event list display
- [x] Event card component (selectable)
- [x] Select all / deselect functionality

### Phase 4: AI Integration ✅ COMPLETE
- [x] Claude API wrapper (lib/ai.ts)
- [x] Extraction prompt
- [x] Response parsing
- [x] Error handling

### Phase 5: Calendar Export ✅ PARTIAL
- [x] ICS file generation
- [x] ICS download button
- [ ] Google Calendar OAuth setup
- [ ] Google Calendar event creation

### Phase 6-8: Auth, Payments, Deploy
- [ ] Pending (not needed for MVP)

---
NEXT STEPS:
1. Install dependencies: npm install
2. Create .env with ANTHROPIC_API_KEY
3. Test locally: npm run dev
4. Deploy to Vercel

### OLD Phase 2: Landing Page
- [ ] Hero section with value proposition
- [ ] How it works (3 steps)
- [ ] Pricing section
- [ ] CTA button
- [ ] Dark mode support
- [ ] Mobile responsive

### Phase 3: Core Parsing UI
- [ ] Text input component (large textarea)
- [ ] Timezone selector
- [ ] Parse button
- [ ] Loading state
- [ ] Event list display
- [ ] Event card component (editable)
- [ ] Select all / deselect functionality

### Phase 4: AI Integration
- [ ] Claude API wrapper
- [ ] Extraction prompt
- [ ] Response parsing
- [ ] Error handling
- [ ] Rate limiting

### Phase 5: Calendar Export
- [ ] ICS file generation
- [ ] ICS download button
- [ ] Google Calendar OAuth setup
- [ ] Google Calendar event creation
- [ ] Success/error feedback

### Phase 6: Auth & Database
- [ ] Supabase project setup
- [ ] Auth configuration (magic link + Google)
- [ ] User profile table
- [ ] Usage tracking table
- [ ] Middleware for protected routes

### Phase 7: Payments
- [ ] Stripe account setup
- [ ] Checkout session creation
- [ ] Webhook handling
- [ ] Usage tracking
- [ ] Free tier enforcement

### Phase 8: Polish & Deploy
- [ ] Error boundaries
- [ ] Loading states
- [ ] Toast notifications
- [ ] SEO meta tags
- [ ] Vercel deployment
- [ ] Custom domain (optional)

## File Structure
```
texttoschedule/
├── app/
│   ├── page.tsx                 # Landing
│   ├── app/page.tsx             # Main parsing UI
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Tailwind
│   └── api/
│       ├── parse/route.ts       # AI parsing
│       ├── calendar/
│       │   ├── google/
│       │   │   ├── auth/route.ts
│       │   │   ├── callback/route.ts
│       │   │   └── create/route.ts
│       │   └── ics/route.ts
│       └── webhooks/
│           └── stripe/route.ts
├── components/
│   ├── ui/                      # Shadcn components
│   ├── landing/
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   └── Pricing.tsx
│   ├── app/
│   │   ├── TextInput.tsx
│   │   ├── EventList.tsx
│   │   ├── EventCard.tsx
│   │   └── ExportButtons.tsx
│   └── shared/
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── ai.ts                    # Claude wrapper
│   ├── calendar.ts              # Google + ICS
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   └── stripe.ts
├── types/
│   └── index.ts
├── .env.example
├── package.json
└── tailwind.config.js
```

## Environment Variables
```
# AI
ANTHROPIC_API_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Google Calendar
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Key Code Snippets to Build

### 1. AI Extraction (lib/ai.ts)
```typescript
export async function extractEvents(text: string, timezone: string) {
  // Call Claude API with structured extraction prompt
  // Return parsed events array
}
```

### 2. Event Type (types/index.ts)
```typescript
export interface CalendarEvent {
  id: string;
  title: string;
  start: string;      // ISO datetime
  end: string;        // ISO datetime
  location?: string;
  description?: string;
  isOnline: boolean;
  videoLink?: string;
}
```

### 3. ICS Generation (lib/calendar.ts)
```typescript
export function generateICS(events: CalendarEvent[]): string {
  // Generate RFC 5545 compliant ICS
}
```

## Progress Tracking

| Phase | Status | Notes |
|-------|--------|-------|
| 1. Setup | 🔄 In Progress | |
| 2. Landing | ⏳ Pending | |
| 3. Parse UI | ⏳ Pending | |
| 4. AI | ⏳ Pending | |
| 5. Calendar | ⏳ Pending | |
| 6. Auth | ⏳ Pending | |
| 7. Payments | ⏳ Pending | |
| 8. Deploy | ⏳ Pending | |

## Resume Instructions

If token limit hit, resume by:
1. Read this BUILD_PLAN.md
2. Check which phase is in progress
3. Continue from the next uncompleted task
4. Update progress tracking as you go

## Notes
- Derek prefers Claude but has token limits
- Can use OpenAI for simple tasks if needed
- No need to ask permission - just build
- Price target: $1-5/month (settled on $3/month)
