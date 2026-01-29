# TextToSchedule

Turn any text into calendar events using AI.

**Live Demo:** [texttoschedule.vercel.app](https://texttoschedule.vercel.app)  
**GitHub:** [JohnClawd4Derek/texttoschedule](https://github.com/JohnClawd4Derek/texttoschedule)

## Features

- 🧠 **AI-Powered Extraction** - Paste emails, notes, messages and extract events automatically
- 📅 **Multiple Export Options** - Download ICS files or add to Google Calendar
- 🌍 **Timezone Support** - Works with any timezone
- 🔗 **Video Link Detection** - Auto-detects Zoom, Meet, Teams links
- 🔒 **Privacy First** - We never store your text or events
- ⚡ **Instant Results** - Get events in seconds

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (gemini-1.5-flash)
- **Calendar**: ICS generation

## Getting Started

### Prerequisites

- Node.js 18+
- Google Gemini API key

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd texttoschedule

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local

# Run development server
npm run dev
```

### Environment Variables

Create `.env.local` with:

```env
GEMINI_API_KEY=your_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Manual

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── page.tsx           # Landing page
│   ├── app/page.tsx       # Main app
│   └── api/
│       ├── parse/         # AI parsing endpoint
│       └── calendar/ics/  # ICS generation
├── lib/
│   ├── ai.ts              # Gemini API wrapper
│   ├── calendar.ts        # ICS generation
│   └── utils.ts           # Utilities
└── types/
    └── index.ts           # TypeScript types
```

## API Endpoints

### POST /api/parse

Parse text into calendar events.

**Request:**
```json
{
  "text": "Meeting tomorrow at 2pm at Blue Bottle",
  "timezone": "America/Los_Angeles"
}
```

**Response:**
```json
{
  "events": [
    {
      "id": "event-123",
      "title": "Meeting",
      "start": "2026-01-30T14:00:00",
      "end": "2026-01-30T15:00:00",
      "location": "Blue Bottle",
      "isOnline": false
    }
  ]
}
```

### POST /api/calendar/ics

Generate ICS file from events.

**Request:**
```json
{
  "events": [...]
}
```

**Response:** ICS file download

## License

MIT
