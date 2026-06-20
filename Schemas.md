# Database Schemas
# Anjuman e Araian Faisalabad — Web Platform

**Version:** 1.0  
**Date:** June 18, 2026  
**Target Database:** MySQL 8.0+  
**Format:** Prisma / SQL Relational Modeling

---

## Entity Relationship Diagram

```mermaid
erDiagram
    ADMINS ||--o{ CONTENT : creates
    ADMINS ||--o{ MEDIA_GALLERY : uploads
    ADMINS ||--o{ SITE_SETTINGS : updates
    
    MEMBERS ||--o| FAMILY_INFO : has_one
    MEMBERS ||--o{ BUSINESSES : submits
    
    CONTENT ||--o{ CONTENT_IMAGES : contains
```

---

## 1. Core Users & Access

### `admins`
Stores authorized administrators and their role-based access levels.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | Unique admin identifier |
| `username` | VARCHAR(100) | Unique, Not Null | Admin login username |
| `password_hash` | VARCHAR(255) | Not Null | Bcrypt hashed password |
| `role` | ENUM | Not Null | `superadmin`, `content_manager`, `welfare_manager` |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

---

## 2. Membership System

### `members`
The core table for registered community members.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | Unique member identifier |
| `member_no` | VARCHAR(50) | Unique, Nullable | Generated upon approval (e.g., AAF-2026-001) |
| `full_name` | VARCHAR(150) | Not Null | |
| `father_name` | VARCHAR(150) | Not Null | |
| `cnic` | VARCHAR(15) | Unique, Not Null | 13-digit format |
| `dob` | DATE | Not Null | |
| `gender` | ENUM | Not Null | `Male`, `Female`, `Other` |
| `blood_group` | VARCHAR(5) | Nullable | e.g., 'O+', 'A-' |
| `email` | VARCHAR(255) | Unique, Not Null | Used for login |
| `password_hash` | VARCHAR(255) | Not Null | Bcrypt hashed password |
| `phone` | VARCHAR(20) | Not Null | |
| `whatsapp` | VARCHAR(20) | Nullable | |
| `whatsapp_public`| BOOLEAN | Default FALSE | Whether to display publicly |
| `address` | TEXT | Not Null | |
| `city` | VARCHAR(100) | Not Null | |
| `district` | VARCHAR(100) | Nullable | |
| `province` | VARCHAR(100) | Not Null | |
| `occupation` | VARCHAR(100) | Nullable | |
| `education` | VARCHAR(100) | Nullable | |
| `membership_type`| ENUM | Not Null | `ordinary`, `life`, `patron` |
| `visibility` | ENUM | Default 'private' | `public`, `private` (Admin controlled) |
| `status` | ENUM | Default 'pending' | `pending`, `approved`, `rejected`, `inactive` |
| `rejection_reason`| TEXT | Nullable | Visible to member in portal |
| `admin_note` | TEXT | Nullable | Internal note, hidden from member |
| `photo_url` | VARCHAR(500) | Nullable | Path to passport photo |
| `cnic_front_url` | VARCHAR(500) | Nullable | Path to CNIC front image |
| `cnic_back_url` | VARCHAR(500) | Nullable | Path to CNIC back image |
| `approved_at` | DATETIME | Nullable | Timestamp of approval |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

### `family_info`
Strictly private family details mapped 1-to-1 with a member.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `member_id` | UUID / CHAR(36) | Unique, Foreign Key | Refers to `members.id` (ON DELETE CASCADE) |
| `spouse_name` | VARCHAR(150) | Nullable | |
| `children_count` | INT | Default 0 | |
| `children_details`| TEXT | Nullable | Names, ages, etc. |
| `family_branch` | VARCHAR(150) | Nullable | Biradari / Sub-caste |
| `family_city` | VARCHAR(100) | Nullable | Ancestral city |
| `family_contact_name`| VARCHAR(150) | Nullable | |
| `family_contact_number`| VARCHAR(20) | Nullable | |
| `emergency_contact_name`| VARCHAR(150) | Nullable | |
| `emergency_contact_number`| VARCHAR(20) | Nullable | |
| `emergency_relationship`| VARCHAR(50) | Nullable | |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

---

## 3. Community Modules

### `businesses`
Submissions for the public business directory.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `member_id` | UUID / CHAR(36) | Foreign Key, Nullable | Refers to `members.id` (if submitted by member) |
| `business_name` | VARCHAR(200) | Not Null | |
| `owner_name` | VARCHAR(150) | Not Null | |
| `category` | VARCHAR(100) | Not Null | Pre-defined in app or free text |
| `city` | VARCHAR(100) | Not Null | |
| `address` | TEXT | Not Null | |
| `phone` | VARCHAR(20) | Not Null | |
| `email` | VARCHAR(255) | Nullable | |
| `website` | VARCHAR(255) | Nullable | |
| `social_links` | JSON | Nullable | e.g. {"facebook": "url", "instagram": "url"} |
| `description` | TEXT | Nullable | |
| `products_services`| TEXT | Nullable | |
| `discount_offer` | TEXT | Nullable | e.g. "10% off for Anjuman members" |
| `sponsorship_package`| VARCHAR(100) | Not Null | |
| `logo_url` | VARCHAR(500) | Nullable | Path to business logo |
| `payment_proof_url`| VARCHAR(500) | Not Null | Path to receipt image |
| `status` | ENUM | Default 'pending' | `pending`, `approved`, `rejected` |
| `payment_status` | ENUM | Default 'pending' | `pending`, `received`, `verified`, `rejected` |
| `admin_note` | TEXT | Nullable | Rejection reasons or internal notes |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

### `matrimonial_profiles`
Strictly private entries for the matrimonial committee.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `name` | VARCHAR(150) | Not Null | Candidate name |
| `gender` | ENUM | Not Null | `Male`, `Female` |
| `age` | INT | Not Null | |
| `city` | VARCHAR(100) | Not Null | |
| `education` | VARCHAR(150) | Not Null | |
| `profession` | VARCHAR(150) | Not Null | |
| `family_background`| TEXT | Nullable | |
| `requirements` | TEXT | Nullable | Partner preferences |
| `contact` | VARCHAR(20) | Not Null | Phone / WhatsApp |
| `photo_url` | VARCHAR(500) | Nullable | Path to candidate photo |
| `payment_proof_url`| VARCHAR(500) | Not Null | Path to receipt image |
| `status` | ENUM | Default 'pending' | `pending`, `approved`, `rejected` |
| `payment_status` | ENUM | Default 'pending' | `pending`, `received`, `verified`, `rejected` |
| `admin_note` | TEXT | Nullable | |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

---

## 4. CMS (Content Management System)

### `content`
Unified table for News, Announcements, and Events.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `type` | ENUM | Not Null | `news`, `event` |
| `title` | VARCHAR(255) | Not Null | |
| `body` | TEXT | Not Null | Rich text (HTML) or Markdown |
| `category` | VARCHAR(100) | Not Null | e.g., 'Meeting', 'Announcement' |
| `date` | DATETIME | Not Null | Event date or News publish date |
| `time` | VARCHAR(50) | Nullable | Specific to events |
| `location` | VARCHAR(255) | Nullable | Specific to events |
| `status` | ENUM | Default 'draft' | `draft`, `published`, `rejected` |
| `author_admin_id`| UUID / CHAR(36) | Foreign Key | Refers to `admins.id` |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |

### `content_images`
Allows multiple images per news/event item.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `content_id` | UUID / CHAR(36) | Foreign Key | Refers to `content.id` (ON DELETE CASCADE) |
| `image_url` | VARCHAR(500) | Not Null | Path to image file |
| `display_order` | INT | Default 0 | Determines image sequence |

### `media_gallery`
For the global image gallery (`/media`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `title` | VARCHAR(200) | Nullable | Caption for the image |
| `image_url` | VARCHAR(500) | Not Null | Path to image file |
| `category` | VARCHAR(100) | Nullable | e.g. 'Convention 2026' |
| `uploaded_by` | UUID / CHAR(36) | Foreign Key | Refers to `admins.id` |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |

---

## 5. Site Configuration & Global Data

### `site_settings`
Key-Value store for global platform configurations editable by Superadmins.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `key_name` | VARCHAR(100) | Primary Key | e.g., 'whatsapp_number', 'contact_email' |
| `key_value`| TEXT | Not Null | e.g., '+923008655522' |
| `updated_at`| DATETIME | On Update CURRENT_TIMESTAMP | |
| `updated_by`| UUID / CHAR(36) | Foreign Key | Refers to `admins.id` |

### `overseas_chapters`
Dynamic table for the `/overseas` directory.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID / CHAR(36) | Primary Key | |
| `country` | VARCHAR(100) | Not Null | |
| `city` | VARCHAR(150) | Not Null | |
| `established_year`| INT | Not Null | |
| `coordinator_name`| VARCHAR(150) | Not Null | |
| `phone` | VARCHAR(50) | Not Null | |
| `email` | VARCHAR(255) | Not Null | |
| `member_count` | INT | Default 0 | Approximate number of members |
| `flag_emoji` | VARCHAR(10) | Nullable | e.g. 🇬🇧, 🇸🇦 |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP | |
| `updated_at` | DATETIME | On Update CURRENT_TIMESTAMP | |
