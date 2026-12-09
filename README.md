# Laravel Notes — Nuxt Frontend

A Nuxt 3 single-page application that consumes the Laravel Go JSON API v1.
It supports login, registration, notes list, search, create, detail, edit, delete, and image display.

Related backend repository: https://github.com/uchemcolin/laravel_go_notes

---

## Table of Contents

1. Overview
2. Requirements
3. Quick Start
4. Configuration
5. Authentication
6. Pages
7. API Usage
8. Images
9. CORS
10. Project Structure
11. Build and Deploy
12. Troubleshooting
13. Screenshots
14. License

---

## 1. Overview

This app is a separate frontend from the Inertia/Vue app inside the Go backend.
It calls the Go API at http://localhost:8000/api/v1 and stores the bearer token in a cookie.

---

## 2. Requirements

- Node.js 20 or newer
- npm
- The Go backend running at http://localhost:8000

---

## 3. Quick Start

    cd notes_nuxt
    npm install
    npm run dev

Open http://localhost:3000

---

## 4. Configuration

nuxt.config.ts:

    runtimeConfig: {
      public: {
        apiBase: 'http://localhost:8000/api/v1',
      },
    },

Change apiBase if the backend runs elsewhere.
You can also set NUXT_PUBLIC_API_BASE in the environment.

---

## 5. Authentication

- Login posts to /api/v1/tokens.
- The returned token is stored in the api_token cookie (24h, sameSite lax).
- composables/useApi.ts attaches Authorization: Bearer <token> to every request.
- middleware/auth.global.ts redirects unauthenticated users to /login and authenticated users away from /login and /register.

---

## 6. Pages

- /login          — email + password, obtains a token
- /register       — creates a user via POST /api/v1/register
- /notes          — list, search, create, image upload
- /notes/[id]     — detail with image, Edit link, Delete button
- /notes/edit     — edit form (loaded via ?id=), with file replace and remove
- /forgot-password — requests a reset link via POST /api/v1/forgot-password
- /reset-password   — sets a new password via POST /api/v1/reset-password

---

## 7. API Usage

composables/useApi.ts exports:

- apiFetch<T>(path, opts) — authenticated fetch against the API
- token — the reactive token cookie

Example:

    const { apiFetch } = useApi()
    const notes = await apiFetch('/notes')

---

## 8. Images

Images are served by the Go backend at:

    http://localhost:8000/storage/<file_path>

The backend must expose its public storage via a symlink (see the backend README).

---

## 9. CORS

The Go backend must allow http://localhost:3000.
Configure the CORS middleware on the Go side with:

- Allowed origins: http://localhost:3000
- Allowed methods: GET, POST, PUT, DELETE, OPTIONS
- Allowed headers: Authorization, Content-Type, Accept

---

## 10. Project Structure

    composables/
      useApi.ts        authenticated fetch helper
    middleware/
      auth.global.ts   route guard
    pages/
      login.vue
      register.vue
      notes/
        index.vue
        [id].vue
        edit.vue
    nuxt.config.ts
    tailwind.config.js
    assets/css/main.css

---

## 11. Build and Deploy

Development:

    npm run dev

Production build:

    npm run build
    npm run preview

Static generation:

    npm run generate

Deploy the generated output to any static host, or run the Node server for SSR.

---

## 12. Troubleshooting

- Images not loading: verify the backend symlink and the storage URL.
- 401 on API calls: the token cookie is missing or expired (24h). Log in again.
- CORS errors: confirm the Go backend allows the Nuxt origin.
- Edit page blank: check the browser console. The load function must guard against undefined API responses.
- Update fails: the API needs a POST route for updates if method spoofing (_method=PUT) is used.

---

## 13. Connect

- LinkedIn: https://www.linkedin.com/in/tochukwu-uchem-802888144/
- Website: https://uchemtochukwu.netlify.app/
- GitHub: https://github.com/uchemcolin
- GitLab: https://gitlab.com/uchemcolin