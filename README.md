<div align="center">

<!-- Animated Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:064e3b,50:059669,100:10b981&height=230&section=header&text=EcoBite&fontSize=72&fontColor=ffffff&fontAlignY=38&desc=Surplus%20Food%20Donation%20%26%20NGO%20Pickup%20Management%20Platform&descAlignY=62&descSize=18&animation=fadeIn" width="100%" alt="EcoBite Banner" />

<!-- Dynamic Typing Subtitle -->
<a href="https://github.com/harshskarki/ecobites">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=10B981&center=true&vCenter=true&width=720&lines=Bridging+Surplus+Food+Donors+with+Verified+NGOs;Real-Time+Pickup+Coordination+%26+Expiry+Tracking;Zero+Waste+Logistics+Powered+by+the+MERN+Stack;Built+for+Speed%2C+Accountability%2C+and+Social+Impact" alt="Typing SVG" />
</a>

<br />

<!-- Project Status & Metadata Badges -->
<p>
  <a href="https://github.com/harshskarki/ecobites/stargazers">
    <img src="https://img.shields.io/github/stars/harshskarki/ecobites?style=for-the-badge&color=f59e0b&labelColor=0f172a" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/harshskarki/ecobites/network/members">
    <img src="https://img.shields.io/github/forks/harshskarki/ecobites?style=for-the-badge&color=10b981&labelColor=0f172a" alt="GitHub Forks" />
  </a>
  <a href="https://github.com/harshskarki/ecobites/issues">
    <img src="https://img.shields.io/github/issues/harshskarki/ecobites?style=for-the-badge&color=0ea5e9&labelColor=0f172a" alt="GitHub Issues" />
  </a>
  <a href="https://github.com/harshskarki/ecobites/commits/main">
    <img src="https://img.shields.io/github/last-commit/harshskarki/ecobites?style=for-the-badge&color=14b8a6&labelColor=0f172a" alt="Last Commit" />
  </a>
  <a href="#license">
    <img src="https://img.shields.io/badge/License-MIT-059669?style=for-the-badge&labelColor=0f172a" alt="MIT License" />
  </a>
</p>

<!-- Quick Action Navigation Bar -->
<p>
  <a href="https://ecobites-frontend.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_App-10b981?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="#system-architecture">
    <img src="https://img.shields.io/badge/Architecture-View_Diagrams-0d9488?style=for-the-badge&logo=diagramsdotnet&logoColor=white" alt="Architecture" />
  </a>
  <a href="#rest-api-documentation">
    <img src="https://img.shields.io/badge/API_Docs-Explore_Routes-f59e0b?style=for-the-badge&logo=postman&logoColor=white" alt="API Docs" />
  </a>
  <a href="#local-installation--setup">
    <img src="https://img.shields.io/badge/Setup_Guide-Run_Locally-0284c7?style=for-the-badge&logo=gnubash&logoColor=white" alt="Setup Guide" />
  </a>
</p>

</div>

---

> [!TIP]
> **Interactive README Guide:** Click any expandable dropdown (`▶`) below to inspect database schemas, REST API payloads, environment templates, and deployment checklists. All Mermaid diagrams support built-in zoom and pan directly on GitHub.

## Table of Contents

| Section | Focus Area |
| :--- | :--- |
| [1. Project Overview](#1-project-overview) | Problem statement, platform mission, and impact goals |
| [2. Visual Showcase](#2-visual-showcase) | Donor dashboard, NGO pickup queue, and responsive UI views |
| [3. Core Features & Role Breakdown](#3-core-features--role-breakdown) | Detailed breakdown of Donor, NGO, and System capabilities |
| [4. System Architecture](#4-system-architecture) | Interactive Mermaid architecture and donation lifecycle diagrams |
| [5. Tech Stack](#5-tech-stack) | Frontend, backend, database, and cloud deployment tools |
| [6. Project Directory Structure](#6-project-directory-structure) | Annotated folder hierarchy for client and server modules |
| [7. Database Schema Design](#7-database-schema-design) | MongoDB Atlas collections, field types, and relationships |
| [8. REST API Documentation](#8-rest-api-documentation) | Interactive endpoint explorer with sample JSON payloads |
| [9. Local Installation & Setup](#9-local-installation--setup) | Prerequisites, environment variables, and startup scripts |
| [10. Deployment Guide](#10-deployment-guide) | Production setup on Vercel and MongoDB Atlas |
| [11. Roadmap & Future Scope](#11-roadmap--future-scope) | Completed milestones and upcoming features |
| [12. Contributing & License](#12-contributing--license) | Contribution workflow, author details, and MIT license |

---

## 1. Project Overview

**EcoBite** is a full-stack surplus food donation and NGO pickup management platform engineered to eliminate the coordination gap between food donors (restaurants, catering halls, college canteens, supermarkets, and households) and local food rescue organizations.

Every day, high-quality edible food is discarded simply because donors lack a fast channel to notify nearby shelters before the food spoils. EcoBite solves this through role-based dashboards, structured expiry tracking, and real-time pickup status transitions backed by MongoDB Atlas and Express.js.

### The Problem vs. The EcoBite Approach

| Challenge in Traditional Food Rescue | How EcoBite Solves It |
| :--- | :--- |
| **Slow Manual Coordination** via phone calls and group chats leads to spoiled batches. | **Instant Surplus Listing** pushes available meals directly into the live NGO discovery feed with pickup deadlines. |
| **Double-Booking & Miscommunication** when multiple volunteers arrive for the same batch. | **Atomic Claim Locking** assigns a donation to a single NGO upon acceptance and updates its status across all dashboards. |
| **Zero Visibility After Handover** leaves donors unsure whether food actually reached recipients. | **End-to-End Status Lifecycle** tracks every batch through `Available` -> `Claimed` -> `Picked Up` -> `Completed`. |
| **Unstructured Food Safety Info** risks distributing expired or improperly stored items. | **Mandatory Metadata Enforcement** captures preparation time, expiry window, food category (Veg/Non-Veg), and serving count. |

---

## 2. Visual Showcase

> [!NOTE]
> Replace the placeholder image paths below with screenshots stored inside a `/docs/screenshots/` folder in your repository to display live UI previews.

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Donor Dashboard</strong><br />
      <img src="https://placehold.co/600x340/064e3b/ffffff?text=Donor+Dashboard+Preview" alt="Donor Dashboard" width="100%" /><br />
      <sub>Create surplus listings, set expiry windows, and monitor live pickup status.</sub>
    </td>
    <td align="center" width="50%">
      <strong>NGO Pickup Queue</strong><br />
      <img src="https://placehold.co/600x340/0f172a/10b981?text=NGO+Pickup+Dashboard+Preview" alt="NGO Pickup Dashboard" width="100%" /><br />
      <sub>Browse active donations, filter by food type/quantity, and claim pickups in one click.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Donation Listing & Details Modal</strong><br />
      <img src="https://placehold.co/600x340/0d9488/ffffff?text=Listing+Details+%26+Expiry+Timer" alt="Listing Details" width="100%" /><br />
      <sub>Inspect pickup address, contact details, servings count, and safety window.</sub>
    </td>
    <td align="center" width="50%">
      <strong>Impact & Pickup History</strong><br />
      <img src="https://placehold.co/600x340/1e293b/f59e0b?text=Completed+Pickups+%26+History" alt="Pickup History" width="100%" /><br />
      <sub>Audit past contributions, completed rescues, and total servings redistributed.</sub>
    </td>
  </tr>
</table>

---

## 3. Core Features & Role Breakdown

EcoBite separates workflows cleanly using **Role-Based Access Control (RBAC)** so donors and NGOs only see tools relevant to their operational role.

<details open>
<summary><strong>Donor Portal Capabilities (Restaurants, Events, Households)</strong></summary>
<br />

* **Structured Surplus Posting:** Create listings with food title, description, dietary type (Veg / Non-Veg / Packaged), estimated servings, pickup location, and strict expiry timestamp.
* **Live Listing Management:** Edit uncollected listings, cancel unavailable batches, and track real-time transitions when an NGO claims a pickup.
* **Pickup Verification:** Confirm handover when the assigned NGO representative arrives on-site, marking the donation as completed.
* **Contribution History:** Review all past donations with timestamps, recipient NGO names, and cumulative meals saved.

</details>

<details>
<summary><strong>NGO & Food Rescue Portal Capabilities</strong></summary>
<br />

* **Real-Time Donation Feed:** View all currently `Available` surplus batches sorted by urgency and remaining freshness window.
* **Smart Filtering:** Filter donations by dietary preference, minimum serving quantity, or pickup locality to match vehicle and shelter capacity.
* **One-Click Pickup Claiming:** Reserve a batch immediately to lock it from duplicate claims and unlock full donor contact and address details.
* **Active Dispatch Queue:** Manage claimed pickups separately from completed rescues with clear status progression controls.

</details>

<details>
<summary><strong>Security, Authentication & Backend Reliability</strong></summary>
<br />

* **JWT-Based Authentication:** Stateless session handling with role claims (`donor` vs `ngo`) embedded in signed tokens.
* **Password Encryption:** Credentials hashed using `bcryptjs` with salting before persistence in MongoDB Atlas.
* **Protected API Middleware:** Route guards verify authentication tokens and enforce ownership checks so users can only mutate authorized records.
* **Automated Expiry Handling:** Expired unclaimed food listings are flagged and excluded from active pickup feeds to uphold food safety.

</details>

---

## 4. System Architecture

### High-Level Full-Stack Architecture

```mermaid
flowchart LR
    subgraph Client ["Frontend Layer (React + Tailwind CSS / Vercel)"]
        UI_Donor["Donor Dashboard"]
        UI_NGO["NGO Dashboard"]
        Auth_UI["Auth & Role Router"]
        API_Client["Axios / Fetch Service"]
    end

    subgraph Server ["Backend Layer (Node.js + Express.js)"]
        Middleware["Auth & RBAC Middleware"]
        Auth_Ctrl["Auth Controller"]
        Donation_Ctrl["Donation Controller"]
        Pickup_Ctrl["Pickup & Status Controller"]
    end

    subgraph Database ["Cloud Persistence (MongoDB Atlas)"]
        Users_Col[("Users Collection")]
        Donations_Col[("Donations Collection")]
        Pickups_Col[("Pickup Logs")]
    end

    UI_Donor --> API_Client
    UI_NGO --> API_Client
    Auth_UI --> API_Client

    API_Client -->|"HTTPS / JSON + JWT"| Middleware
    Middleware --> Auth_Ctrl
    Middleware --> Donation_Ctrl
    Middleware --> Pickup_Ctrl

    Auth_Ctrl --> Users_Col
    Donation_Ctrl --> Donations_Col
    Pickup_Ctrl --> Donations_Col
    Pickup_Ctrl --> Pickups_Col

    style Client fill:#064e3b,stroke:#10b981,color:#ffffff
    style Server fill:#0f172a,stroke:#0ea5e9,color:#ffffff
    style Database fill:#1e293b,stroke:#f59e0b,color:#ffffff
```

### Donation & Pickup Lifecycle Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Donor
    participant Frontend as EcoBite Web App
    participant API as Express REST API
    participant DB as MongoDB Atlas
    actor NGO

    Donor->>Frontend: Submit surplus food form (qty, location, expiry)
    Frontend->>API: POST /api/donations (JWT: donor)
    API->>DB: Save listing with status = "Available"
    DB-->>API: Return created donation ID
    API-->>Frontend: 201 Created

    NGO->>Frontend: Open active donations feed
    Frontend->>API: GET /api/donations?status=Available
    API->>DB: Query non-expired available batches
    DB-->>API: Return matching donations
    API-->>Frontend: Render live pickup cards

    NGO->>Frontend: Click "Claim Pickup"
    Frontend->>API: PATCH /api/donations/:id/claim (JWT: ngo)
    API->>DB: Atomic update status = "Claimed", assignedNgo = ngoId
    DB-->>API: Confirm lock
    API-->>Frontend: Unlock donor address & pickup confirmation

    Donor->>Frontend: Confirm physical handover
    Frontend->>API: PATCH /api/donations/:id/complete
    API->>DB: Update status = "Completed", completedAt = timestamp
    API-->>Frontend: Update impact stats on both dashboards
```

---

## 5. Tech Stack

<div align="center">

<!-- Frontend -->
<img src="https://img.shields.io/badge/React-18+-0f172a?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/JavaScript-ES6+-0f172a?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
<img src="https://img.shields.io/badge/Tailwind_CSS-3+-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/Vite-Bundler-0f172a?style=for-the-badge&logo=vite&logoColor=F59E0B" alt="Vite" />

<!-- Backend & Database -->
<img src="https://img.shields.io/badge/Node.js-LTS-0f172a?style=for-the-badge&logo=nodedotjs&logoColor=10B981" alt="Node.js" />
<img src="https://img.shields.io/badge/Express.js-REST_API-0f172a?style=for-the-badge&logo=express&logoColor=ffffff" alt="Express" />
<img src="https://img.shields.io/badge/MongoDB_Atlas-NoSQL-0f172a?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB Atlas" />
<img src="https://img.shields.io/badge/Mongoose-ODM-0f172a?style=for-the-badge&logo=mongoose&logoColor=EF4444" alt="Mongoose" />

<!-- Security & Hosting -->
<img src="https://img.shields.io/badge/JWT-Auth-0f172a?style=for-the-badge&logo=jsonwebtokens&logoColor=14B8A6" alt="JWT" />
<img src="https://img.shields.io/badge/Vercel-Deployment-0f172a?style=for-the-badge&logo=vercel&logoColor=ffffff" alt="Vercel" />

</div>

<br />

| Layer | Technology | Architectural Role |
| :--- | :--- | :--- |
| **Frontend UI** | React.js, Tailwind CSS | Component-driven Donor and NGO dashboards with responsive layouts and fast state updates. |
| **Backend API** | Node.js, Express.js | Modular RESTful routes, request validation, status state-machine enforcement, and error handling. |
| **Database** | MongoDB Atlas, Mongoose | Cloud-hosted document store for flexible food metadata, user roles, and indexed status queries. |
| **Authentication** | JSON Web Tokens (JWT), bcryptjs | Stateless authorization headers and salted password hashing for secure role separation. |
| **Deployment** | Vercel | Continuous deployment from GitHub with environment secret management and edge delivery. |

---

## 6. Project Directory Structure

```text
EcoBite/
├── client/                          # Frontend React Application
│   ├── public/                      # Static assets & favicon
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Navbar.jsx           # Role-aware top navigation bar
│   │   │   ├── DonationCard.jsx     # Surplus batch summary & status badge
│   │   │   ├── StatusTracker.jsx    # Visual Available -> Completed stepper
│   │   │   └── ProtectedRoute.jsx   # Role guard for Donor/NGO pages
│   │   ├── pages/                   # Application views
│   │   │   ├── Landing.jsx          # Public homepage & platform overview
│   │   │   ├── Login.jsx            # User authentication view
│   │   │   ├── Register.jsx         # Donor / NGO onboarding form
│   │   │   ├── DonorDashboard.jsx   # Create & track food donations
│   │   │   └── NgoDashboard.jsx     # Browse, filter & claim active pickups
│   │   ├── context/                 # Global Auth & Session Context
│   │   ├── services/                # Configured Axios API client
│   │   ├── App.jsx                  # Route definitions
│   │   └── main.jsx                 # React DOM entry point
│   ├── .env.example                 # Frontend environment template
│   └── package.json
│
├── server/                          # Backend Express REST API
│   ├── config/
│   │   └── db.js                    # MongoDB Atlas connection logic
│   ├── controllers/
│   │   ├── authController.js        # Registration, login & profile logic
│   │   └── donationController.js    # CRUD, claim lock & completion handlers
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT verification
│   │   └── roleMiddleware.js        # Donor / NGO permission checks
│   ├── models/
│   │   ├── User.js                  # Donor & NGO user schema
│   │   └── Donation.js              # Surplus food listing & pickup schema
│   ├── routes/
│   │   ├── authRoutes.js            # /api/auth/* endpoints
│   │   └── donationRoutes.js        # /api/donations/* endpoints
│   ├── server.js                    # Express app entry point & CORS config
│   ├── .env.example                 # Backend environment template
│   └── package.json
│
├── vercel.json                      # Vercel routing & build configuration
└── README.md
```

---

## 7. Database Schema Design

<details>
<summary><strong>Users Collection (<code>models/User.js</code>)</strong></summary>
<br />

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key | Auto-generated MongoDB unique identifier. |
| `name` | `String` | Required, Trimmed | Full name of individual, restaurant, or NGO. |
| `email` | `String` | Required, Unique, Lowercase | Login identifier indexed for fast lookup. |
| `password` | `String` | Required, Hashed | `bcryptjs` hashed password (excluded from API responses). |
| `role` | `String` | Enum: `donor`, `ngo` | Governs dashboard access and API route permissions. |
| `phone` | `String` | Required | Direct pickup coordination number. |
| `address` | `String` | Required | Default pickup location (Donor) or HQ address (NGO). |
| `createdAt` | `Date` | Auto-generated | Account creation timestamp. |

</details>

<details>
<summary><strong>Donations Collection (<code>models/Donation.js</code>)</strong></summary>
<br />

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key | Unique donation batch identifier. |
| `donorId` | `ObjectId` | Ref: `User`, Required | Reference to the Donor who created the listing. |
| `ngoId` | `ObjectId` | Ref: `User`, Default: `null` | Reference to the NGO that claimed the pickup. |
| `foodTitle` | `String` | Required | Short summary (e.g., "40 Plates Veg Biryani & Dal"). |
| `foodType` | `String` | Enum: `Veg`, `Non-Veg`, `Packaged` | Dietary classification for NGO filtering. |
| `quantityServings` | `Number` | Required, Min: 1 | Estimated number of people the batch can feed. |
| `pickupAddress` | `String` | Required | Exact handover address and landmark notes. |
| `expiryTime` | `Date` | Required | Deadline after which the food must not be distributed. |
| `status` | `String` | Enum: `Available`, `Claimed`, `Picked Up`, `Completed`, `Expired` | Current state in the rescue lifecycle. |
| `claimedAt` | `Date` | Optional | Timestamp when an NGO locked the batch. |
| `completedAt` | `Date` | Optional | Timestamp when handover was confirmed. |

</details>

---

## 8. REST API Documentation

All protected routes expect an HTTP header: `Authorization: Bearer <YOUR_JWT_TOKEN>`.

<details>
<summary><strong>Authentication Routes (<code>/api/auth</code>)</strong></summary>
<br />

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| ![POST](https://img.shields.io/badge/POST-10b981?style=flat-square) | `/api/auth/register` | Public | Register a new `donor` or `ngo` account and return a JWT. |
| ![POST](https://img.shields.io/badge/POST-10b981?style=flat-square) | `/api/auth/login` | Public | Authenticate credentials and issue a signed JWT. |
| ![GET](https://img.shields.io/badge/GET-0ea5e9?style=flat-square) | `/api/auth/me` | Protected | Fetch currently authenticated user profile and role. |

**Sample Request (`POST /api/auth/register`):**
```json
{
  "name": "Green Plate Bistro",
  "email": "contact@greenplate.example",
  "password": "StrongPassword@123",
  "role": "donor",
  "phone": "+91-9876543210",
  "address": "Sector 15, Navi Mumbai, Maharashtra"
}
```

</details>

<details>
<summary><strong>Donation & Pickup Routes (<code>/api/donations</code>)</strong></summary>
<br />

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| ![GET](https://img.shields.io/badge/GET-0ea5e9?style=flat-square) | `/api/donations` | Protected | Fetch all active/available surplus listings (supports `?foodType=` & `?status=`). |
| ![POST](https://img.shields.io/badge/POST-10b981?style=flat-square) | `/api/donations` | Donor Only | Create a new surplus food listing. |
| ![GET](https://img.shields.io/badge/GET-0ea5e9?style=flat-square) | `/api/donations/my` | Protected | Fetch listings created by the logged-in Donor or claimed by the logged-in NGO. |
| ![PATCH](https://img.shields.io/badge/PATCH-f59e0b?style=flat-square) | `/api/donations/:id/claim` | NGO Only | Atomically claim an `Available` donation for pickup. |
| ![PATCH](https://img.shields.io/badge/PATCH-f59e0b?style=flat-square) | `/api/donations/:id/status` | Donor / NGO | Advance pickup status (`Picked Up` or `Completed`). |
| ![DELETE](https://img.shields.io/badge/DELETE-ef4444?style=flat-square) | `/api/donations/:id` | Donor Only | Delete an unclaimed donation listing. |

**Sample Request (`POST /api/donations`):**
```json
{
  "foodTitle": "Fresh Cooked Rice, Dal & Sabzi",
  "foodType": "Veg",
  "quantityServings": 35,
  "pickupAddress": "Plot 12, Near Railway Station, Panvel",
  "expiryTime": "2026-12-12T22:30:00.000Z"
}
```

</details>

---

## 9. Local Installation & Setup

### Prerequisites

* **Node.js** `v18.0+` and **npm** `v9.0+`
* A free **MongoDB Atlas** cluster ([cloud.mongodb.com](https://www.mongodb.com/atlas))
* **Git** installed locally

### Step 1: Clone the Repository

```bash
git clone [https://github.com/harshskarki/ecobites.git](https://github.com/harshskarki/ecobites.git)
cd ecobites
```

### Step 2: Configure Environment Variables

> [!IMPORTANT]
> Never commit `.env` files to GitHub. Ensure `.env` is listed in your `.gitignore` before pushing changes.

<details open>
<summary><strong>Backend Environment Template (<code>server/.env</code>)</strong></summary>

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ecobite?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_64_char_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

</details>

<details>
<summary><strong>Frontend Environment Template (<code>client/.env</code>)</strong></summary>

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

</details>

### Step 3: Install Dependencies & Run Locally

Open two terminals in VS Code:

**Terminal 1 (Start Backend Server):**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 (Start Frontend Client):**
```bash
cd client
npm install
npm run dev
```

The application will run locally at `http://localhost:5173` and communicate with the Express API at `http://localhost:5000`.

---

## 10. Deployment Guide

<details>
<summary><strong>Deploying EcoBite to Vercel + MongoDB Atlas</strong></summary>
<br />

1. **Whitelist Cloud IPs in MongoDB Atlas:**
   * Open MongoDB Atlas -> **Network Access** -> **Add IP Address** -> select **Allow Access from Anywhere (`0.0.0.0/0`)** so Vercel serverless functions can connect.
2. **Import Repository to Vercel:**
   * Sign in at [vercel.com](https://vercel.com), click **Add New Project**, and import `harshskarki/ecobites`.
3. **Configure Production Environment Variables:**
   * Add `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in **Project Settings -> Environment Variables**.
   * Set `VITE_API_BASE_URL` on the frontend project to point to your deployed backend URL.
4. **Verify Production CORS:**
   * Confirm your Express `cors()` middleware allows requests from your production `.vercel.app` domain.

</details>

---

## 11. Roadmap & Future Scope

- [x] Role-based Donor and NGO authentication with JWT
- [x] Surplus food listing creation with expiry timestamps and serving counts
- [x] Dedicated Donor and NGO dashboards with live status transitions
- [x] MongoDB Atlas cloud persistence and Vercel deployment pipeline
- [ ] Real-time WebSocket / Socket.io push alerts for newly posted nearby batches
- [ ] Interactive map view with radius-based geospatial filtering (`2dsphere` index)
- [ ] Automated SMS / email pickup confirmation alerts
- [ ] Exportable monthly CSR & sustainability impact reports (PDF/CSV) for institutional donors

---

## 12. Contributing & License

### How to Contribute

Contributions, bug reports, and feature ideas are welcome:

1. **Fork** this repository.
2. Create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Commit your changes with clear messages:
   ```bash
   git commit -m "feat: add geospatial filter to NGO dashboard"
   ```
4. Push to your fork and open a **Pull Request** against `main`.

### License

Distributed under the **MIT License**. See the `LICENSE` file for details.

---

<div align="center">

### Built & Maintained By

**Harshvardhan Singh Karki & team**

<p>
  <a href="https://github.com/harshskarki">
    <img src="https://img.shields.io/badge/GitHub-harshskarki-0f172a?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://linkedin.com/in/harshskarki">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0284c7?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://harshvardhan-dev-seven.vercel.app">
    <img src="https://img.shields.io/badge/Portfolio-Visit_Site-10b981?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
  <a href="mailto:harshskarki@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact-f59e0b?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

<!-- Animated Footer Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:10b981,50:059669,100:064e3b&height=120&section=footer" width="100%" alt="EcoBite Footer" />

</div>
