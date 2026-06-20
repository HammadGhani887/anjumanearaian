# Application Flow Document
# Anjuman e Araian Faisalabad — Web Platform

**Version:** 1.0  
**Date:** June 18, 2026  
**Project:** Dynamic Web Platform, CMS, and Member Portal  

---

This document outlines the core user journeys and application flows for the Anjuman e Araian platform. It is broken down into Public Visitor, Member, Business, Matrimonial, and Admin flows.

---

## 1. Public Visitor Flow

The public visitor flow focuses on community engagement, information consumption, and navigation toward actionable modules (Registration, Business, Matrimonial).

```mermaid
graph TD
    A[Public Visitor lands on Home Page] --> B{What are they looking for?}
    B -->|General Info| C[About, Vision, History, Constitution]
    B -->|Leadership| D[President/Sec Messages, Cabinet, Founders]
    B -->|Community Updates| E[News & Announcements, Events Gallery]
    B -->|Contact/Help| F[Contact Page, WhatsApp Floating Button]
    B -->|Actionable Modules| G{Choose Action}
    
    G -->|Become a Member| H[Member Registration Flow]
    G -->|Find/List Business| I[Business Directory Flow]
    G -->|Find Partner| J[Matrimonial Flow]
```

---

## 2. Member Registration & Portal Flow

This flow tracks how a user registers, gets approved by the admin, and interacts with their private portal.

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (React)
    participant B as Backend (Node.js)
    participant A as Admin Panel
    
    U->>F: Navigates to /member/register
    F->>U: Displays 6-Step Registration Form
    U->>F: Submits Details, Family Info & Uploads Documents
    F->>B: POST /api/members/register
    B-->>F: Success (Status: Pending)
    F->>U: Shows "Application Received" screen
    
    Note over A, B: Admin Review Process
    A->>B: Admin views pending applications
    A->>B: Admin Approves Member (Generates Member No.)
    
    U->>F: Navigates to /member/login
    U->>F: Enters Email & Password
    F->>B: POST /api/auth/member/login
    B-->>F: Returns JWT Token & Member Data
    F->>U: Redirects to /member/portal
    
    Note over U, F: Member Portal Access
    U->>F: Views Profile, Edits Contact Info, Views ID Card
    U->>F: Views Family Info (Read-only, contact office to change)
```

---

## 3. Business Directory Workflow

This workflow ensures that only verified businesses (who have paid the sponsorship fee) appear on the public directory.

```mermaid
graph TD
    A[Community Member / Business Owner] --> B[Navigates to /business/submit]
    B --> C[Fills out Business Details & Uploads Logo]
    C --> D[Makes Payment via Bank/Easypaisa]
    D --> E[Uploads Payment Receipt & Submits Form]
    
    E --> F((Pending Status))
    F --> G[Admin Reviews Submission in Dashboard]
    
    G -->|Receipt Invalid/Rejected| H[Status: Rejected / Admin Note Added]
    G -->|Receipt Valid| I[Admin marks Payment as 'Verified']
    
    I --> J[Status: Approved]
    J --> K[Business automatically appears on Public Directory /business]
```

---

## 4. Matrimonial Service Flow

The matrimonial flow is strictly private. Submissions are never published on the website; they are collected securely for the admin committee.

```mermaid
graph TD
    A[User navigates to /matrimonial] --> B[Reads Privacy Notice]
    B --> C[Fills Candidate Details & Partner Requirements]
    C --> D[Pays Rs. 1000 Verification Fee via Bank/Easypaisa]
    D --> E[Uploads Receipt & Photos]
    E --> F[Submits Form]
    
    F --> G((Pending Status - Private DB))
    
    G --> H[Matrimonial Committee (Admin) logs into Dashboard]
    H --> I[Admin reviews details & payment]
    
    I -->|Payment Verified| J[Admin marks as Approved]
    I -->|Invalid| K[Admin marks as Rejected]
    
    J --> L[Committee contacts candidate offline via Phone/WhatsApp]
    
    style G fill:#fef9c3,stroke:#eab308
    style L fill:#dcfce7,stroke:#22c55e
```

---

## 5. Admin Panel Flow

The admin panel is the central control hub for the entire platform. Access is restricted based on admin roles.

```mermaid
graph LR
    A[Admin User] -->|Enters Credentials| B(Admin Login /admin)
    B -->|Authenticates| C{Role Check}
    
    C -->|Content Manager| D[News & Events Management]
    C -->|Welfare Manager| E[Members, Business, Matrimonial Management]
    C -->|Superadmin| F[Full Access to all Tabs]
    
    D --> D1[Add/Edit/Publish/Delete Articles & Events]
    
    E --> E1[Approve/Reject Members]
    E --> E2[Verify Business Payments & Publish]
    E --> E3[Review Private Matrimonial Entries]
    E --> E4[Toggle Member Visibility Public/Private]
    
    F --> D1
    F --> E1
    F --> E2
    F --> E3
    F --> F1[Manage Site Settings & Overseas Chapters]
```

---

## 6. Global Features: WhatsApp Integration Flow

*   **Public View:** A floating WhatsApp button is visible on all public pages. Clicking it opens a popup with predefined quick messages (e.g., "I need help with membership"). Clicking a message opens the native WhatsApp app/web to message the official Anjuman number.
*   **Admin View:** When an admin reviews a Member, Business, or Matrimonial application, the applicant's submitted phone/WhatsApp number is presented as a clickable link, allowing the admin to initiate a chat with the applicant instantly for verification or support.
