# Backend Migration & Namecheap VPS Deployment Plan

This document details the architectural decisions and deployment strategy for migrating the **Anjuman-e-Araian** platform from a frontend-only localStorage mockup to a fully dynamic web application with a secure database.

---

## 1. Hosting & Infrastructure Architecture

We will host the backend API server and database on a virtual private server (VPS) for maximum control and scalability.

### Chosen Hosting: **Namecheap VPS (Spark Plan)**
* **Pricing:** ~$3.88/month (Billed yearly)
* **Server Specifications:**
  * 1 CPU Core
  * 1 GB RAM
  * 20 GB SSD Storage (RAID 10)
  * 1000 GB Bandwidth
* **Operating System:** Ubuntu Server (LTS)

### Database: **MySQL**
* Installed and managed locally on the VPS.
* Free and open-source database server with excellent Node.js drivers (`mysql2` or `sequelize` ORM).

---

## 2. Image Optimization & Storage Strategy

To prevent the VPS's 20 GB SSD storage from filling up and slowing down the site, all media files (member photos, CNIC scans, matrimonial profiles, events, receipts) will be stored on cloud storage.

### Cloud Storage Provider: **Cloudinary (Free Tier)**
* **Free Limit:** 25 GB of storage space/monthly transformations.

### Optimization Workflow (Sharp Library)
To ensure we never hit the 25 GB limit, the Node.js server will process every uploaded photo before storing it in the cloud.

```
[React Frontend (Vite)]
       │  (Uploads raw image via Multipart Form-Data)
       ▼
[Node.js Backend API]
       │  (Processes image in memory using 'sharp' library)
       ├─► Convert image format to WebP
       ├─► Resize large image (e.g., max width 1200px)
       ├─► Compress quality to 75-80% (Reduces file size from 5MB to ~150KB)
       ▼
[Cloudinary Cloud Store] ◄── (Uploads optimized WebP buffer)
       │  (Returns secure HTTPS URL link)
       ▼
[MySQL Database] ◄────────── (Saves the URL text string only)
```

---

## 3. Server-Side Deployment Stack

On the Namecheap VPS, we will install and configure the following services to ensure the API stays running 24/7:

1. **Node.js (LTS Version):** Runtime environment.
2. **PM2 (Process Manager):** Keeps the Node.js API application alive, automatically restarts it if it crashes, and starts it on server boot.
3. **Nginx:** Reverse proxy server to route incoming traffic from Port 80/443 (HTTP/HTTPS) to the internal Node.js port (e.g., `3000`).
4. **Certbot (Let's Encrypt):** Automates free SSL certificates configuration for secure connections.

---

## 4. Migration & Launch Steps

### Phase 1: Backend API Development
* Set up a Node.js repository with `express`, `mysql2`, `sharp`, and `cloudinary` SDK.
* Create REST API endpoints for all pages:
  * **Auth:** Member login/signup, Admin login.
  * **CMS:** News, Events, Leadership Messages.
  * **Directories:** Matrimonial proposals, Business listings.
* Implement JWT (JSON Web Token) authentication for members and admins.

### Phase 2: Frontend Integration
* Replace all `localStorage` reads and writes in `src/app/lib/*Store.ts` with standard `fetch`/`axios` API requests targeting the local/live backend URL.

### Phase 3: VPS Server Configuration
* Connect to Namecheap VPS via SSH.
* Install Node.js, Nginx, MySQL, and PM2.
* Upload/clone backend code and set up environment variables (`.env`).
* Point custom domain (e.g., `api.yourdomain.com`) to the VPS IP address.
* Run Certbot for SSL.
