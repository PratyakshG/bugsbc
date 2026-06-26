# 🚀 BugBC Development Roadmap

> Last Updated: 26 June 2026

---

# Vision

BugBC is a developer-first debugging marketplace where developers can post coding problems and receive structured solutions from experienced developers.

Unlike Fiverr or Upwork, BugBC is centered around **individual programming issues**, not long-term freelancing.

The long-term goal is to become the fastest place on the internet to get programming problems solved.

---

# Product Principles

These principles are considered **frozen** for the MVP.

## Authentication

- Better Auth
- Google OAuth only
- Database sessions
- Every authenticated user is a Member

---

## User Model

Two identities exist.

Better Auth User

↓

Member

The application only works with `Member`.

---

## Marketplace Model

Users can:

- Post Issues
- Submit Solutions

No Buyer/Solver roles.

Only one privileged role exists:

- Admin

---

## Solution Flow

Issue Posted

↓

Multiple developers submit solutions

↓

Issue owner accepts one solution

↓

Payment released

No issue claiming or locking.

---

## Tech Stack

| Layer | Technology |
|--------|------------|
| Framework | Next.js 16 |
| Language | TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Authentication | Better Auth |
| Database | MongoDB + Mongoose |
| Validation | Zod |
| Forms | React Hook Form |
| Uploads | UploadThing |
| Payments | Razorpay |
| Deployment | Vercel |

---

# Development Principles

These rules should remain consistent throughout development.

- Feature-first architecture
- Thin App Router pages
- Server Components by default
- Server Actions for mutations
- Route Handlers only for third-party integrations
- One responsibility per component
- No duplicated queries
- No premature abstractions

---

# Folder Structure

```text
src/
│
├── app/
├── features/
├── components/
├── lib/
├── models/
├── config/
├── constants/
├── hooks/
└── types/
```

---

# Current Milestone

## v0.0.1 Foundation

### Completed

- [x] Project initialization
- [x] Folder structure
- [x] Environment validation
- [x] Config layer
- [x] Metadata
- [x] Utility layer
- [x] MongoDB connection
- [x] Better Auth
- [x] Member model
- [x] Current member resolution

---

### In Progress

Dashboard Shell

---

### Remaining

- Dashboard Shell
- Issue Feature
- Profile Completion
- Solution System
- Payments
- Reviews
- Notifications

---

# Version Roadmap

## v0.0.1

Project foundation

---

## v0.1.0

Dashboard

Authentication

Navigation

---

## v0.2.0

Issue creation

Issue listing

Issue details

---

## v0.3.0

Solution submission

Accept solution

---

## v0.4.0

Razorpay integration

Escrow

Platform fee

---

## v0.5.0

Notifications

Reviews

Profiles

---

## v1.0.0

Public Launch

---

# Future Ideas

Ideas that are intentionally postponed.

- AI issue diagnosis
- AI-generated fixes
- GitHub repository integration
- Code diff viewer
- Team workspaces
- Organizations
- Subscription plans
- API
- Mobile app
- Browser extension

---

# Deferred Decisions

Future improvements

- Redis
- WebSockets
- Queue system
- Microservices
- PostgreSQL
- Search engine
- CDN optimization

---

# Current Goal

Finish the Dashboard Shell.

Immediately after that, build the Issue feature end-to-end before introducing any secondary features.