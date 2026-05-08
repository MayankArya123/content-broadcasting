# Content Broadcasting System Frontend

A role-based educational content broadcasting frontend built with Next.js, Tailwind CSS, and a small custom shadcn-style UI layer.

## Project Overview

This app simulates a content management workflow where:
- **Teachers** upload subject-based broadcast content with scheduling.
- **Principals** review pending content, approve or reject it, and filter content lists.
- **Students / public users** view live teacher content on a public page.

## Key Features

- Authentication with role-based redirects
- Teacher dashboard with content stats
- Content upload form with file validation and preview
- My content page with status and scheduling states
- Principal dashboard, pending approval workflow, and all content filtering
- Public live page with loading and empty states
- Mock service layer for API-style integration
- Responsive layout and reusable UI components

## Tech Stack

- Next.js App Router
- React
- JavaScript
- Tailwind CSS
- React Hook Form
- Zod
- Axios

## Folder Structure

- `src/app/` — main pages and routes
- `src/components/` — reusable UI components
- `src/context/` — authentication context
- `src/services/` — mocked API service layer
- `src/layouts/` — dashboard shell and shared layout
- `src/lib/` — utility helpers

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

Validate production build:

```bash
npm run build
```

## Demo Credentials

- Teacher: `teacher@example.com` / `123`
- Principal: `principal@example.com` / `123`

## Routes

- `/` — app landing page
- `/auth` — login page
- `/teacher` — teacher dashboard
- `/teacher/upload` — upload content
- `/teacher/content` — teacher content list
- `/principal` — principal dashboard
- `/principal/pending` — pending approval workflow
- `/principal/content` — all content list
- `/live/[teacherId]` — public live broadcast page

## Notes

- Authentication and data are mocked in the browser for frontend demonstration purposes.
- The service layer is designed to be replaceable with a real backend later.
