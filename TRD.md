# Technical Requirements Document (TRD)
# Anjuman e Araian Faisalabad — Web Platform

**Version:** 1.0  
**Date:** June 18, 2026  
**Project:** Dynamic Web Platform, CMS, and Member Portal  

---

## 1. System Architecture Overview

The platform will follow a standard **Client-Server Architecture** (Single Page Application + RESTful API).

*   **Frontend (Client):** React application handling UI, routing, and state.
*   **Backend (Server):** Node.js application serving as an API layer, handling business logic, authentication, and file uploads.
*   **Database:** MySQL relational database for structured data storage (Members, News, Events, Businesses, etc.).
*   **File Storage:** Local server file system (or object storage) for uploaded images and PDFs.

----

## 2. Technology Stack

### 2.1 Frontend
*   **Framework:** React 18+ with TypeScript
*   **Build Tool:** Vite
*   **Routing:** React Router v7
*   **Styling:** Vanilla CSS / Custom Design System (ShadCN inspired)
*   **Icons:** Lucide React

### 2.2 Backend
*   **Runtime:** Node.js (v20+)
*   **Framework:** Express.js (Standard, lightweight, and easy to deploy)
*   **Language:** TypeScript (Recommended for type safety across stack) or JavaScript
*   **Authentication:** JWT (JSON Web Tokens) with bcrypt for password hashing
*   **File Uploads:** Multer (for handling multipart/form-data)
*   **ORM / Query Builder:** Sequelize ORM, Prisma, or Knex.js (Prisma is highly recommended for TypeScript + MySQL)

### 2.3 Database
*   **Engine:** MySQL (v8.0+)
*   **Structure:** Relational schema with foreign keys for data integrity.

---

## 3. Hosting & Deployment (Namecheap Analysis)

The client has proposed using **Namecheap** for hosting the project. 

### Is Namecheap good for this project?
**Yes, but with an important condition regarding the hosting plan type.**

1.  **Shared Hosting (Stellar / Stellar Plus):** 
    *   *Pros:* Very cheap, comes with cPanel, easy MySQL setup, free SSL.
    *   *Cons:* Running Node.js on shared hosting is often restrictive, slow, and sometimes blocked depending on the plan. While Namecheap cPanel has a "Setup Node.js App" tool, it can be clunky for modern apps and has resource limits. File uploads might hit inode limits quickly.
2.  **VPS Hosting (Recommended):**
    *   *Pros:* Full root access. You can install Node.js natively, run PM2 (process manager) to keep the backend alive, install MySQL, and configure Nginx as a reverse proxy. It provides the exact environment a Node.js app needs.
    *   *Cons:* Requires some server administration knowledge to set up (or a control panel like CyberPanel/CloudPanel).

**Hosting Recommendation:**
Buy a **Namecheap VPS** (e.g., Pulsar or Quasar plan). It is highly affordable, handles Node.js + MySQL perfectly, and gives you total control over file storage sizes.

### Deployment Architecture on VPS
*   **Web Server:** Nginx (Acts as a reverse proxy for the Node.js API and serves the static React frontend files).
*   **Process Manager:** PM2 (Keeps the Node.js backend running and restarts it if it crashes).
*   **Database:** MySQL running locally on the VPS.
*   **SSL:** Certbot (Let's Encrypt) for free HTTPS.

---

## 4. Database Schema (High-Level MySQL Structure)

Here are the primary tables required:

1.  **Users / Admins (`admins`)**
    *   `id`, `username`, `password_hash`, `role` (superadmin, content_manager, welfare_manager), `created_at`
2.  **Members (`members`)**
    *   `id`, `member_no`, `full_name`, `father_name`, `cnic`, `dob`, `email`, `phone`, `password_hash`, `status` (pending/approved/rejected), `visibility` (public/private), etc.
3.  **Family Information (`family_info`)**
    *   `id`, `member_id` (FK), `spouse_name`, `children_count`, `family_branch`, `emergency_contact`, etc.
4.  **News & Events (`content`)**
    *   `id`, `type` (news/event), `title`, `body`, `date`, `location`, `status`, `created_by` (FK)
5.  **Businesses (`businesses`)**
    *   `id`, `member_id` (FK, optional), `business_name`, `category`, `status`, `payment_status`, `logo_url`, etc.
6.  **Matrimonial (`matrimonial_profiles`)**
    *   `id`, `name`, `gender`, `age`, `city`, `requirements`, `status`, `payment_status`, `photo_url`, etc.

---

## 5. File Upload Strategy

Currently, the frontend converts files to Base64 strings. For a production Node.js backend:
1.  Frontend must be updated to send files using `FormData` (multipart/form-data).
2.  Backend (Express + Multer) will receive the files, save them to a `/public/uploads` directory on the Namecheap server.
3.  The database will store the relative URL string (e.g., `/uploads/profiles/12345.jpg`).
4.  Nginx or Express will serve these static files back to the frontend.

---

## 6. API Endpoints Overview

The Node.js backend will expose a REST API. Example routes:

*   **Auth:** 
    *   `POST /api/auth/admin/login`
    *   `POST /api/auth/member/login`
*   **Members:** 
    *   `POST /api/members/register` (Public)
    *   `GET /api/members/me` (Protected - Member)
    *   `GET /api/members` (Protected - Admin)
    *   `PATCH /api/members/:id/status` (Protected - Admin)
*   **Content (News/Events):**
    *   `GET /api/content/news` (Public - Published only)
    *   `POST /api/content/news` (Protected - Admin)
*   **Uploads:**
    *   `POST /api/upload` (Protected - Returns file URL)

---

## 7. Next Steps for Backend Integration

1.  **Initialize Node.js Project:** Create the Express server and set up TypeScript.
2.  **Database Connection:** Set up MySQL connection pool (using Prisma or Sequelize).
3.  **Define Models:** Create the MySQL tables based on the schema.
4.  **Build Auth & Middleware:** Implement JWT login and role-based route protection.
5.  **Build Controllers:** Write the CRUD logic for Members, Businesses, etc.
6.  **Refactor Frontend:** Replace all `localStorage` calls in `src/app/lib/*Store.ts` with standard `fetch()` or `axios` API calls to the new Node.js server.
