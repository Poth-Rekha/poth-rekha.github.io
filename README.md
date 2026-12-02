# Pothrekha · পথরেখা

**Your career's path, from zero to professional.** A free, day-by-day roadmap platform in Bangla for five of the most in-demand tech careers.

🌐 **Live:** https://poth-rekha.github.io

| Path | Sessions | What you become |
|---|---|---|
| Cyber Security (Hack Log) | 144 | SOC Analyst, Penetration Tester, AppSec Engineer |
| AI & Machine Learning | 71 | ML Engineer, AI Engineer, Computer Vision / NLP Engineer |
| Data Science & Analytics | 48 | Data Analyst, BI Analyst, Data Scientist |
| Web Development | 46 | Frontend, Backend, Full-stack Developer |
| Cloud & DevOps | 37 | DevOps Engineer, Cloud Engineer, SRE |

## How it works

1. **Take a short quiz.** Eight questions about your interests, goals and setup rank the five paths for you, with reasons.
2. **Pick a path and press Start.** That day becomes Day 1, and each session's estimated time places it on a calendar.
3. **Tick off tasks each day.** Every task has a plain-Bangla "what's happening" note and a link to a free, official resource. If you skip a day, the rest of your sessions move forward.

Every path starts with an optional **"Before you begin"** phase for people who are completely new to computers: computer basics, typing, how to learn on your own, technical English and CS50. Every session has a **"Learn by video"** section, with free full-length courses that play inside the site and one-click YouTube searches in Bangla and English. All resources are free.

**Motivation and tools:** a daily streak with a 7-day view, 10 achievement badges, a small celebration when you finish a session, private notes on every session, and a downloadable certificate when you complete a stage (a self-learning record, not an accredited credential). It has light and dark modes and can be installed as an app on a phone (PWA, opens offline).

Every path has three stages (Beginner → Intermediate → Professional), a glossary of terms, and a guide. You can switch paths at any time, and each path keeps its own progress. Accounts use only a username and password and work on any device.

## Project structure

```
index.html        the app: landing page, quiz, today view, roadmap, paths, glossary, guide
quiz.js           quiz questions and how each answer scores the paths
videos.js         free video courses matched to each phase
sw.js             service worker (installable app, offline shell)
manifest.webmanifest, icons/   app install metadata and icons
paths/            one file per career path (content only)
  registry.js     path registry
  cyber-1.js      cyber security, stage 1
  cyber-2.js      cyber security, stages 2–3
  cyber-3.js      cyber security: foundations, specialization, blue team, GRC
  cyber.js        cyber security path details
  ml.js  ds.js  web.js  devops.js
  foundation.js   optional "Before you begin" phase added to every path
schema.sql        database for accounts and progress (Supabase)
```

To add or edit content, change only the files in `paths/`. Each session has a title, a goal, an estimated time, a "why", tasks (text, link, note), glossary terms, and an optional best-practice note.

## Accounts and data

Accounts and progress are stored in Supabase (Postgres). The tables are locked with Row Level Security, and the site can only call five database functions (`hl_signup`, `hl_login`, `hl_get`, `hl_save`, `hl_logout`), each of which works only on the logged-in user's own row. Passwords are stored as bcrypt hashes. The publishable key in `index.html` is meant to be public. To set up a fresh database, run `schema.sql` in the Supabase SQL Editor.

There is no admin panel. The project owner can see sign-ups and progress in the Supabase dashboard (Table Editor → `hl_users`).

## Tech

Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages, with Supabase for accounts.
