# ResumeIQ

> **Build a Stronger Resume. Land Your Next Opportunity.**

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google_Gemini_AI-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-black.svg?style=flat-square)

---

## 1. Project Overview

**ResumeIQ** is an AI-powered resume analysis platform that helps job seekers evaluate their resumes against specific job descriptions. It identifies relevant skills, highlights missing keywords, provides actionable feedback, and suggests improvements to resume bullet points to help candidates make their applications more relevant and competitive for modern engineering placements.

Designed with a minimal, restrained SaaS aesthetic inspired by high-end design systems (Linear, Notion, Stripe), ResumeIQ prioritizes clear typography, spacious layouts, honest metric assessments, and practical usability over generic AI hype.

---

## 2. Problem Statement

Job seekers often struggle with:
1. **Blind Submissions**: Sending identical resumes to different job posts without understanding how well their stated skills align with the specific role requirements.
2. **Vague Bullet Points**: Writing passive task descriptions (e.g., *"Worked on APIs and helped team"*) instead of high-impact accomplishment statements with quantifiable outcomes.
3. **Keyword Omissions**: Overlooking critical domain keywords that are standard in target job listings.
4. **Misleading ATS Scores**: Many commercial tools claim to provide "Real ATS scores" using opaque or fabricated algorithms, creating false expectations. ResumeIQ explicitly labels its rating as an **Estimated Resume Match Score** based on clear, verifiable criteria.

---

## 3. Core Features

- **In-Memory PDF Resume Text Extraction**: Reliable parsing of text-based PDF resumes with zero temporary files left on disk.
- **Job-Specific Skill Alignment**:
  - **Demonstrated Skills**: Skills clearly identified in both the resume and the job post.
  - **Skills Not Demonstrated**: Capabilities requested in the job description that were absent from the resume text (framed ethically as unevidenced, not unpossessed).
- **ATS Keyword Insights**: Discovers present vs recommended keywords to guide intentional resume tailoring.
- **Section-by-Section Quality Audit**: Granular reviews and rating badges (`Strong`, `Needs Improvement`, `Missing`) across:
  - Professional Summary
  - Technical Skills
  - Work Experience
  - Technical Projects
  - Education
  - Achievements
- **Actionable Bullet Point Rewrites**: Extracts weak statements from the resume and provides rewrites following the *Action Verb + Technical Context + Measurable Outcome* format, complete with a one-click copy button.
- **Analysis History & Persistence**: Filter and review past evaluation reports, or delete analyses with confirmation modals.
- **Print & PDF Export**: Clean, print-optimized stylesheet (`@media print`) enabling one-click browser PDF export.
- **JWT Authentication & Route Protection**: Secure password hashing with bcrypt, stateless JWT tokens, and strict user isolation.

---

## 4. Application Architecture

ResumeIQ follows a clean, decoupled client-server architecture:

```
[ Frontend: React + Vite + TypeScript + Tailwind CSS ]
                       │
                       │ REST API (JSON / FormData)
                       ▼
    [ Backend: Express.js + Node.js + TypeScript ]
     ├── Authentication (JWT + Bcrypt)
     ├── File Upload (Multer memoryStorage)
     ├── PDF Extraction (unpdf)
     └── AI Service (Google Gemini API)
                       │
                       ▼
       [ Database: MongoDB / Mongoose ]
       (with built-in in-memory fallback for zero-friction setup)
```

---

## 5. AI Analysis Workflow

```mermaid
flowchart TD
    A["User Uploads PDF & Pastes Job Description"] --> B["Multer processes buffer in memory"]
    B --> C["unpdf extracts & validates clean text content"]
    C --> D["Backend constructs strict JSON prompt schema"]
    D --> E["Gemini API analyzes relevance, skills & keywords"]
    E --> F["Response validated & parsed to structured object"]
    F --> G["Report saved to MongoDB under authenticated user"]
    G --> H["Rendered on Results Page with copy & print actions"]
```

---

## 6. Screenshots

Place application screenshots in the [`screenshots/`](./screenshots) directory:

| Landing Page | Resume Analyzer |
| :---: | :---: |
| ![Landing Page Preview](screenshots/landing-page.png) | ![Analyzer Preview](screenshots/analyzer.png) |

| Results Report | Analysis History |
| :---: | :---: |
| ![Results Preview](screenshots/results.png) | ![History Preview](screenshots/history.png) |

---

## 7. Technology Stack

### Frontend
- **React 19**: Modern component architecture with hooks and context.
- **TypeScript**: Complete end-to-end type safety.
- **Vite 6**: Fast development server and optimized production bundling.
- **Tailwind CSS**: Custom color palette, restrained warm orange accents, and minimal typography.
- **React Router v7**: Declarative client-side routing with protected route guards.
- **Lucide React**: Clean, lightweight SVG icon system.
- **Axios**: HTTP client with request/response interceptors for auth tokens.

### Backend
- **Node.js (v20+) & Express.js**: REST API server.
- **TypeScript**: Strict type definitions for requests, controllers, and models.
- **unpdf**: Robust modern PDF text extraction.
- **Multer**: Memory-based multipart form-data handling with strict 5MB PDF limits.
- **jsonwebtoken & bcryptjs**: Secure password hashing and token verification.

### Database
- **MongoDB**: Document database storing users and full resume analysis reports.
- **Mongoose**: Schema modeling, indexing, and validation.
- **Zero-Setup Memory Fallback**: Automatically activates if local MongoDB is not running, allowing instant zero-configuration testing.

### AI Engine
- **Google Gemini API (`gemini-1.5-flash`)**: Fast, cost-efficient, structured JSON generation for resume evaluations.

---

## 8. Folder Structure

```
ResumeIQ/
├── client/                     # Frontend React + TypeScript application
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, ScoreGauge, SectionCard, BulletComparison
│   │   ├── context/            # AuthContext (state, token management)
│   │   ├── pages/              # Landing, Login, Signup, Dashboard, Analyzer, Results, History
│   │   ├── services/           # Axios API client, authService, resumeService
│   │   ├── types/              # Client TypeScript interfaces
│   │   ├── App.tsx             # Route definitions
│   │   ├── index.css           # Tailwind directives & @media print styles
│   │   └── main.tsx            # React root mount
│   ├── package.json
│   ├── tailwind.config.js      # Custom theme colors & typography
│   └── vite.config.ts          # Vite configuration with API proxy
├── server/                     # Backend Node.js + Express API
│   ├── src/
│   │   ├── config/             # Database connection & memory fallback logic
│   │   ├── controllers/        # authController, resumeController
│   │   ├── middleware/         # authMiddleware, uploadMiddleware, errorMiddleware
│   │   ├── models/             # User, ResumeAnalysis Mongoose schemas
│   │   ├── routes/             # authRoutes, resumeRoutes
│   │   ├── services/           # geminiService, pdfService, storeService
│   │   ├── types/              # Server TypeScript interfaces
│   │   └── index.ts            # Express server initialization
│   ├── package.json
│   ├── tsconfig.json
│   └── test-api.ts             # Comprehensive automated API test suite
├── screenshots/                # Application preview images
├── .env.example                # Sample environment configuration
├── .gitignore                  # Git exclusions for secrets, uploads, and dependencies
├── package.json                # Root package for workspace orchestration
└── README.md                   # Project documentation
```

---

## 9. Getting Started

### Prerequisites
- **Node.js**: v20 or higher (`node -v`)
- **npm**: v10 or higher (`npm -v`)
- **Google Gemini API Key**: Obtain a free key at [Google AI Studio](https://aistudio.google.com/)
- **MongoDB** *(Optional)*: Local MongoDB instance or MongoDB Atlas connection string. (If omitted, the server will automatically use the built-in in-memory persistence layer).

---

### Step 1: Clone Repository

```bash
git clone https://github.com/mtsssrinivas/ResumeIQ.git
cd ResumeIQ
```

---

### Step 2: Configure Environment Variables

Create `.env` in the `server/` directory:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/resumeiq
JWT_SECRET=your_super_secret_jwt_key_2026
GEMINI_API_KEY=your_actual_gemini_api_key_from_google_ai_studio
```

---

### Step 3: Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

### Step 4: Run the Application

#### Terminal 1 — Start Backend Server:
```bash
cd server
npm run dev
```
*Backend runs on `http://localhost:5000`.*

#### Terminal 2 — Start Frontend Client:
```bash
cd client
npm run dev
```
*Frontend runs on `http://localhost:5173`.*

Open your browser and navigate to **`http://localhost:5173`**.

---

## 10. Automated Testing

ResumeIQ includes a full end-to-end integration test suite verifying user registration, login, profile retrieval, genuine PDF text parsing, file type validation, and Gemini error handling:

```bash
cd server
npm test
```

---

## 11. API Reference

### Authentication Endpoints
| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Register new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | No |
| `GET` | `/api/auth/me` | Retrieve profile of authenticated user | **Yes** |

### Resume Endpoints
| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/resume/analyze` | Upload PDF (`resume`) & analyze against `jobDescription` | **Yes** |
| `GET` | `/api/resume/history` | List previous analysis summaries for the user | **Yes** |
| `GET` | `/api/resume/:id` | Fetch full analysis report by ID | **Yes** |
| `DELETE` | `/api/resume/:id` | Permanently delete an analysis record | **Yes** |

### System Endpoints
| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/health` | Health check & Gemini API key configuration status | No |

---

## 12. Security Considerations

- **API Key Protection**: The Gemini API key is stored strictly on the server and is never exposed to the client.
- **In-Memory Uploads**: Resumes are held as buffers in volatile memory during parsing and are never permanently stored as unmanaged files on disk.
- **User Data Isolation**: Every resume report is linked to `userId` and ownership is strictly verified before reading or deleting records.
- **Strict Input Validation**: Rejects files larger than 5MB or non-PDF mime types. Sanitizes inputs and validates required job description length.
- **Password Hashing**: Stored with bcrypt salt factor 10.

---

## 13. Limitations & Future Roadmap

### Current Limitations
- Supports text-based PDF resumes only (scanned image-only PDFs without OCR text layers are rejected with clear user notifications).
- Match scores are heuristic estimations from language models, not proprietary algorithms of commercial ATS vendors.

### Future Improvements
- **DOCX File Support**: Support Word document parsing alongside PDF.
- **Interactive Bullet Editor**: Allow in-place editing of bullet points with live metric feedback before downloading.
- **Multiple Target Role Profiles**: Organize resume versions into distinct career tracks (e.g. Backend vs Frontend vs DevOps).
- **Interview Question Generator**: Generate tailored technical interview questions based on identified resume skill gaps.

---

## 14. Author

Created by **Srinivas** ([@mtsssrinivas](https://github.com/mtsssrinivas)).

Developed as a modern full-stack and AI engineering placement portfolio project.
