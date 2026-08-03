# Anjuman-e-Araian — Client Deployment Guide

This document explains **where the project is currently deployed**, **why the Admin page is not working**, and **exactly how to fix and redeploy** Frontend + Backend.

---

## 1. Current Live Setup (already found)

| Part | Live URL | Host |
|------|----------|------|
| **Website (Frontend)** | https://anjumanearaian.org | Vercel |
| **Website (www)** | https://www.anjumanearaian.org → redirects to non-www | Vercel |
| **API (Backend)** | https://anjumanearain-backend-seven.vercel.app | Vercel |
| **Admin page URL** | https://anjumanearaian.org/admin | Frontend route |

- Frontend is working (public pages open).
- Backend server is running (`/health` returns OK).
- Admin page **opens**, but **login / admin actions fail** because Backend is **blocking** requests from the website domain.

---

## 2. Why Admin Page Does Not Work

When you open `/admin` and try to login, the browser calls the Backend API.

Right now Backend returns:

```text
CORS blocked for origin: https://anjumanearaian.org
CORS blocked for origin: https://www.anjumanearaian.org
```

### Meaning
Backend is live, but its environment variable `ALLOWED_ORIGINS` does **not** include your real website domain.  
So browser blocks admin login, uploads, and other API calls.

This is **not** a frontend design bug. It is a **Backend environment / CORS configuration** issue.

---

## 3. Quick Fix (Recommended — 5 minutes)

Do this on the **Backend** Vercel project (`anjumanearain-backend-seven`).

### Step A — Open Backend project on Vercel
1. Login to [https://vercel.com](https://vercel.com)
2. Open project: **anjumanearain-backend-seven** (or whatever name your Backend project has)
3. Go to: **Settings → Environment Variables**

### Step B — Set / update these variables

| Variable | Example value | Required |
|----------|---------------|----------|
| `DATABASE_URL` | Your Neon/PostgreSQL connection string | Yes |
| `JWT_SECRET` | Long random secret (64+ characters) | Yes |
| `ALLOWED_ORIGINS` | `https://anjumanearaian.org,https://www.anjumanearaian.org` | Yes |
| `ADMIN_USERNAME` | Admin email/username | Yes (first setup) |
| `ADMIN_PASSWORD` | Strong password (12+ chars) | Yes (first setup) |
| `NODE_ENV` | `production` | Recommended |
| `PORT` | `5000` (or leave default) | Optional |

**Important:**  
`ALLOWED_ORIGINS` must exactly match your live frontend domains (including `https://`).

Example:

```text
ALLOWED_ORIGINS=https://anjumanearaian.org,https://www.anjumanearaian.org
```

### Step C — Redeploy Backend
1. Go to **Deployments**
2. Click latest deployment → **Redeploy**
3. Wait until status is Ready

### Step D — Test
1. Open: https://anjumanearain-backend-seven.vercel.app/health  
   Expected: `{"status":"ok", ...}`
2. Open: https://anjumanearaian.org/admin
3. Login with admin username/password

If login still fails, check username/password and confirm admin user exists in database (see Section 6).

---

## 4. Frontend Deployment Checklist (Vercel)

Frontend project is the root folder (React + Vite).

### Required Frontend env variable

In Frontend Vercel project → **Settings → Environment Variables**:

| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://anjumanearain-backend-seven.vercel.app/api` |

> Replace with your real Backend URL if it changes.  
> Must end with `/api`.

### Redeploy Frontend after changing env
1. Change `VITE_API_URL`
2. Redeploy Frontend
3. Hard refresh browser (`Ctrl + F5`)

### Domain
- Connect custom domain `anjumanearaian.org` in Vercel Frontend project
- Keep `vercel.json` SPA rewrite (already in project) so `/admin` works on refresh

---

## 5. Full Fresh Deploy (if starting again)

### A) Database (PostgreSQL)
Use Neon (recommended) or any PostgreSQL host:

1. Create database
2. Copy connection string as `DATABASE_URL`
3. From project `backend` folder run:

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
```

### B) Backend on Vercel
1. Create new Vercel project from `backend` folder
2. Add env vars from Section 3
3. Deploy
4. Copy Backend URL (example: `https://xxxx.vercel.app`)

### C) Frontend on Vercel
1. Create Vercel project from root folder (not `backend`)
2. Set:

```text
VITE_API_URL=https://YOUR-BACKEND-URL.vercel.app/api
```

3. Deploy
4. Attach domain `anjumanearaian.org`
5. In Backend, set:

```text
ALLOWED_ORIGINS=https://anjumanearaian.org,https://www.anjumanearaian.org
```

6. Redeploy Backend

---

## 6. Admin Login Setup

Admin account is created from Backend env on first start:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

Then login at:

```text
https://anjumanearaian.org/admin
```

Use the same username/password.

If password was changed later in DB/admin panel, use the updated password.

---

## 7. How to Verify Everything Is Connected

| Check | URL / Action | Expected |
|-------|--------------|----------|
| Frontend | https://anjumanearaian.org | Homepage opens |
| Admin route | https://anjumanearaian.org/admin | Login screen opens |
| Backend health | `https://BACKEND-URL/health` | `status: ok` |
| Settings API | `https://BACKEND-URL/api/settings` | JSON settings |
| Admin login | Login on `/admin` | Enters dashboard |

### Browser DevTools quick check
1. Open `/admin`
2. Press `F12` → **Network**
3. Try login
4. Look for request to `/api/auth/admin/login`
5. If you see CORS error / blocked origin → fix `ALLOWED_ORIGINS` and redeploy Backend

---

## 8. Common Mistakes

1. **Only Frontend deployed** → Admin/login cannot work.
2. **Backend deployed but `ALLOWED_ORIGINS` missing/wrong** → Admin login fails (current issue).
3. **Frontend `VITE_API_URL` missing/wrong** → API calls go to wrong place.
4. **Forgot to Redeploy after changing env vars** → old config remains.
5. **Database URL wrong** → Backend may show Internal Server Error on login.

---

## 9. What Developer Should Confirm Before Handover

- [ ] Frontend live on domain
- [ ] Backend live and `/health` OK
- [ ] `VITE_API_URL` points to Backend `/api`
- [ ] `ALLOWED_ORIGINS` includes exact frontend domain(s)
- [ ] `DATABASE_URL` connected
- [ ] Admin can login at `/admin`
- [ ] Upload works from Admin (news/events/media)
- [ ] Member/business/matrimonial forms submit successfully

---

## 10. Support Notes for Client

- Public website pages can open even if Backend is misconfigured.
- Admin, membership approval, news/events posting, media upload all need Backend + Database.
- If domain changes (example: new `.com` domain), update **both**:
  1. Frontend domain in Vercel
  2. Backend `ALLOWED_ORIGINS`
  3. Redeploy Backend

---

## Current Fix Summary (do this now)

1. Vercel → Backend project → Environment Variables  
2. Set:

```text
ALLOWED_ORIGINS=https://anjumanearaian.org,https://www.anjumanearaian.org
```

3. Redeploy Backend  
4. Test https://anjumanearaian.org/admin login  

This should restore Admin access.
