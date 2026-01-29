# TOOLS.md - Local Notes

Skills define *how* tools work. This file is for *your* specifics — the stuff that's unique to your setup.

## Google Calendar
- **Account:** jwli.thu@gmail.com
- **Credentials:** `/home/ubuntu/clawd/config/google-calendar.json`
- **Read script:** `/home/ubuntu/clawd/scripts/gcal.sh [days]`
- **Write script:** `/home/ubuntu/clawd/scripts/gcal-add.sh "Title" "Start" "End" "Location" "Description"`
- **Scope:** Full read/write access

## Gmail (John's email)
- **Account:** johnclawdderek@gmail.com
- **Credentials:** `/home/ubuntu/clawd/config/gmail.json`
- **Helper script:** `/home/ubuntu/clawd/scripts/gmail.sh [inbox|read|send]`
- **Scope:** Read + Send

## Web Search
- **Provider:** Brave Search API (free tier)
- **Rate limit:** 1 request/second
- **Monthly quota:** 2,000 queries

---

Add whatever helps you do your job. This is your cheat sheet.

## Cloudflare
- **Account:** johnclawdderek@gmail.com
- **Account ID:** a365e7dea7a743bfab37d4a4986bd7f7
- **API Token:** stored in env (CLOUDFLARE_API_TOKEN)
- **Pages project:** english-flashcards → https://english-flashcards.pages.dev
