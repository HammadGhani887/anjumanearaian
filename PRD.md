# Product Requirements Document (PRD)
# Anjuman e Araian Faisalabad — Web Platform

**Version:** 1.0  
**Date:** June 18, 2026  
**Prepared For:** Anjuman e Araian Faisalabad  
**Developed By:** NOVADEVLOGIX  
**Tech Stack:** React + TypeScript (Vite), React Router, Vanilla CSS / ShadCN UI  

---

## 1. Executive Summary

Anjuman e Araian Faisalabad requires a **dynamic, admin-controlled web platform** — not a static website. The platform must allow Anjuman's management to independently control all content (members, events, news, business directory, matrimonial inquiries, leadership profiles, etc.) through a simple, no-code admin panel.

The platform is split into three primary layers:

1. **Public Website** — Information and community-facing pages
2. **Member Portal** — Registration, login, profile management
3. **Admin Panel** — Full content management, approvals, and moderation

---

## 2. Project Scope & Goals

| Goal | Description |
|------|-------------|
| Dynamic Content | Admins can update all content without touching code |
| Member Management | Members can register, log in, and manage profiles |
| Business Directory | Community businesses can submit and get listed |
| Matrimonial | Private form-based matrimonial inquiry system |
| Role-Based Access | Admin role with granular section access |
| WhatsApp Integration | Floating button + admin dashboard visibility |
| Privacy First | Sensitive data (family, matrimonial) never public by default |

---

## 3. Public Website Pages

All public pages are already routed and partially implemented. Below is the full list with their purpose:

| Route | Page | Status |
|-------|------|--------|
| `/` | Home Page | ✅ Implemented |
| `/about` | About Us | ✅ Implemented |
| `/vision-mission` | Vision & Mission | ✅ Implemented |
| `/history` | History | ✅ Implemented |
| `/constitution` | Constitution / Memorandum PDF | ✅ Implemented |
| `/president-message` | President's Message | ✅ Implemented |
| `/secretary-message` | General Secretary Message / Profile | ✅ Implemented |
| `/founders` | Founders / Patrons | ✅ Implemented |
| `/ex-presidents` | Ex-Presidents | ✅ Implemented |
| `/cabinet` | Cabinet Members (Hierarchy/Tree) | ✅ Implemented |
| `/executive-members` | Executive Members | ✅ Implemented |
| `/advisory-board` | Advisory Board | ✅ Implemented |
| `/events` | Events | ✅ Implemented |
| `/media` | Media Gallery | ✅ Implemented |
| `/news` | News & Announcements | ✅ Implemented |
| `/overseas` | Overseas Members | ✅ Implemented |
| `/contact` | Contact Page | ✅ Implemented |
| `/matrimonial` | Matrimonial Page | ✅ Implemented |
| `/business` | Business Directory | ✅ Implemented |
| `/business/submit` | Business Submission Form | ✅ Implemented |

---

## 4. Member Portal

### 4.1 Registration (`/member/register`)
The registration form must capture:

**Personal Information**
- Full name
- CNIC / ID number
- Date of birth
- Gender
- Phone / WhatsApp number
- Email address
- City / Area
- Profile photo upload
- Document upload (e.g., CNIC scan)

**Family Information** *(private by default)*
- Father's name
- Family / branch details
- Spouse name *(optional)*
- Children details *(optional)*
- Family contact number
- City / area
- Emergency contact person
- Emergency contact number
- Relationship with emergency contact

### 4.2 Login (`/member/login`)
- Email + password authentication
- Forgot password flow
- Session persistence

### 4.3 Member Portal (`/member/portal`)
- View and edit personal profile
- Upload/update documents
- View membership status (Pending / Active / Inactive)
- View approval/rejection reason from admin

### 4.4 Admin Control Over Members
Admin can:
- Approve or reject member applications
- Set profile visibility: **Public / Private**
- Set member status: **Active / Inactive / Published / Unpublished**
- View all family information (private, admin-only)

---

## 5. Dynamic CMS / Admin Panel (`/admin`)

The admin panel is a single protected page with tab/section-based navigation.

### 5.1 Admin Authentication
- Admin login with username + password
- Session-based protection — all `/admin` routes gated

### 5.2 Content Management Sections

| Section | Admin Capabilities |
|---------|--------------------|
| **News & Announcements** | Add, Edit, Publish, Unpublish, Delete |
| **Events** | Add, Edit, Publish, Unpublish, Delete |
| **Media** | Upload photos/videos, manage gallery |
| **Members** | View applications, Approve/Reject, set visibility & status |
| **Business Directory** | Review submissions, Approve/Reject, manage sponsorships & discount offers, set payment status |
| **Matrimonial Inquiries** | View submissions (private), Approve for visibility, Reject |
| **Leadership Content** | Update President/Secretary messages, Cabinet, Founders, etc. |
| **Overseas Members** | Add / Edit / Delete overseas member profiles |
| **Site Settings** | WhatsApp number, contact info, basic site metadata |

### 5.3 Admin UX Principle
The interface should feel like a **simple form-based CMS** — not a developer tool. Every action must be reachable within 2 clicks. Use clear "Add New", "Edit", "Publish", "Approve", "Reject" buttons throughout.

---

## 6. Business Community / Business Directory

### 6.1 Public Directory (`/business`)
- Filterable listing of approved businesses
- Cards showing: Logo, Business Name, Category, City, Short Description
- Discount offer badge for Anjuman members
- Contact button (WhatsApp/Phone — only if admin has allowed public display)

### 6.2 Business Submission Form (`/business/submit`)
Public form (Google Form style) with:

| Field | Type |
|-------|------|
| Business Name | Text |
| Owner / Member Name | Text |
| Business Category | Dropdown |
| City | Text |
| Address | Textarea |
| Phone / WhatsApp | Text |
| Email | Email |
| Website | URL |
| Social Media Links | Text (multiple) |
| Logo | File Upload |
| Business Description | Textarea |
| Products / Services | Textarea |
| Discount Offer for Anjuman Members | Textarea |
| Sponsorship / Listing Package | Dropdown/Text |
| Payment Proof | File Upload |

> **Rule:** No submission is auto-published. All go to admin review queue.

### 6.3 Admin Payment Status Workflow
Admin can mark payment as:
- **Pending** (default)
- **Received**
- **Verified**
- **Rejected**

Only **Verified** businesses may be published to the public directory.

---

## 7. Matrimonial Page

### 7.1 Public Form (`/matrimonial`)
Simple inquiry form (Phase 1 — not a full matrimonial portal):

| Field | Type |
|-------|------|
| Name | Text |
| Gender | Radio/Dropdown |
| Age | Number |
| City | Text |
| Education | Text |
| Profession | Text |
| Family Background | Textarea (optional) |
| Contact / WhatsApp Number | Text |
| Basic Requirement / Proposal Details | Textarea |
| Photo / Document Upload | File Upload (optional) |
| WhatsApp Contact Option | Checkbox / Link |

> **Rule:** All submissions are private and only visible to authorized admin. No public matrimonial listing without admin approval + explicit consent.

---

## 8. WhatsApp Integration

| Feature | Description |
|---------|-------------|
| Floating WhatsApp Button | Fixed-position button on all public pages linking to Anjuman's official WhatsApp |
| Admin Dashboard Display | Applicant WhatsApp numbers visible in member/business/matrimonial admin sections |
| Privacy Rule | WhatsApp numbers of members/applicants are **never** shown publicly unless admin explicitly enables it |
| Number Configuration | Admin can update the official Anjuman WhatsApp number from the Site Settings section |

---

## 9. Privacy & Data Rules

| Data Type | Default Visibility |
|-----------|-------------------|
| Member Family Information | **Private** — Admin only |
| Member Profile | Admin-controlled (Public / Private) |
| Matrimonial Submissions | **Private** — Admin only |
| Business WhatsApp/Phone | **Private** — Admin must allow public display |
| Payment Proofs | **Admin only** |
| Member Documents | **Admin only** |

---

## 10. Payment Handling

Payment is handled **manually** in Phase 1:
- Bank Transfer
- Easypaisa / JazzCash
- Receipt / payment proof upload via form

Admin marks payment status: **Pending → Received → Verified / Rejected**

No automated payment gateway integration in Phase 1.

---

## 11. Roles & Access Control

| Role | Access |
|------|--------|
| **Admin** | Full access to all admin panel sections |
| **Member (Logged In)** | Own profile, own portal only |
| **Public (Guest)** | Public website pages only, submission forms |

> Future phases may introduce sub-admin roles (e.g., Media Manager, Events Manager).

---

## 12. Non-Functional Requirements

| Requirement | Details |
|-------------|---------|
| **Responsive Design** | Mobile-first; works on all screen sizes |
| **No-Code Admin** | Admins need zero coding knowledge to operate |
| **Performance** | Fast page loads; lazy-loaded images/media |
| **Security** | Admin routes protected; sensitive data never exposed publicly |
| **Scalability** | Codebase structured to allow future modules (e.g., donation portal, scholarship section) |

---

## 13. Current Implementation Status

Based on the existing codebase (`src/app/pages/`):

| Module | Implemented |
|--------|-------------|
| All public pages (routes) | ✅ Yes |
| Admin Panel (`AdminPage.tsx` ~95KB) | ✅ Yes |
| Member Register | ✅ Yes |
| Member Login | ✅ Yes |
| Member Portal | ✅ Yes |
| Business Directory | ✅ Yes |
| Business Submit Form | ✅ Yes |
| Matrimonial Page | ✅ Yes |
| Backend / Database | ⚠️ Needs verification |
| Real Authentication | ⚠️ Needs verification |
| File Upload Persistence | ⚠️ Needs verification |

---

## 14. Open Items / Clarifications Needed

> [!IMPORTANT]
> The following items need clarification from Anjuman before or during development:

1. **Backend/Database**: Is a backend API (Node.js, Firebase, Supabase, etc.) already agreed upon or to be chosen?
2. **Hosting**: Where will the site be deployed? (Vercel config exists — likely Vercel)
3. **WhatsApp Number**: Anjuman to provide official WhatsApp number for integration
4. **Constitution PDF**: Anjuman to provide the official PDF for the Constitution/Memorandum page
5. **Leadership Photos & Bios**: Anjuman to supply photos and content for President, Secretary, Founders, Cabinet, etc.
6. **Payment Account Details**: Bank/Easypaisa/JazzCash account info for payment instructions on forms
7. **Matrimonial Consent Language**: Legal/consent text for matrimonial submissions
8. **Business Categories**: Predefined list of business categories for the directory dropdown
9. **Membership Fee**: Is there a membership registration fee? If yes, how is it collected?
10. **Domain Name**: Final domain to be configured with hosting

---

## 15. Future Phase Considerations (Out of Scope — Phase 1)

- Online payment gateway (Stripe / JazzCash API)
- Sub-admin roles (Media Manager, Events Manager)
- Full matrimonial matchmaking portal with profiles
- Scholarship / welfare fund section
- SMS / Email notification system
- Mobile app

---

*This PRD reflects the requirements as stated in `Requirement.md` and the current state of the codebase as of June 18, 2026.*
