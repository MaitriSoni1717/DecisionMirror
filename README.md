# DecisionMirror – From Decisions to Real-World Outcomes

\<p align="center">   \<strong>A Full-Stack Decision Intelligence and Outcome Tracking Platform\</strong> \</p>

\<p align="center">   Turning everyday decisions into measurable learning experiences. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Project-Final%20Year%20Project-635BDB](https://img.shields.io/badge/Project-Final%20Year%20Project-635BDB)" />   \<img src="[https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB)" />   \<img src="[https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933)" />   \<img src="[https://img.shields.io/badge/Database-PostgreSQL-4169E1](https://img.shields.io/badge/Database-PostgreSQL-4169E1)" />   \<img src="[https://img.shields.io/badge/Status-In%20Development-orange](https://img.shields.io/badge/Status-In%20Development-orange)" /> \</p>

---

## 📌 Project Overview

**DecisionMirror** is a full-stack decision intelligence platform designed to help individuals make structured, informed, and data-driven decisions.

People make important decisions every day regarding careers, education, finances, business, and personal life. However, they often struggle to compare alternatives objectively, evaluate possible scenarios, and understand whether their decisions actually lead to the expected results.

DecisionMirror addresses this problem by providing a structured platform where users can:

- Create and manage important decisions.
- Compare multiple alternatives using weighted criteria.
- Evaluate different possible scenarios.
- Record expected outcomes and confidence levels.
- Track actual real-world results.
- Compare predicted outcomes with actual outcomes.
- Analyze historical decision-making patterns.
- Generate insights to improve future decisions.

Unlike traditional decision-support tools that only recommend an option, DecisionMirror introduces an **outcome tracking and feedback mechanism** that allows users to evaluate their decisions over time.

---

## 🎓 Student Information

| Field             | Details                                            |
| ----------------- | -------------------------------------------------- |
| Student Name      | Soni Maitri Bharatkumar                            |
| Enrollment Number | 240093116009                                       |
| Mentor Name       | Prof. Shraddha Patel                               |
| Academic Year     | 4th Year                                           |
| Semester          | 8th Semester                                       |
| Project Name      | DecisionMirror                                     |
| Project Type      | Individual Project                                 |
| Domain            | Full-Stack Web Development / Decision Intelligence |

---

## 🎯 Problem Statement

Traditional decision-making approaches often depend on personal assumptions, incomplete comparisons, and subjective judgments.

Most decision-support tools focus on comparing available options and selecting the best alternative. However, they do not necessarily help users evaluate whether their expectations matched the actual outcomes.

This creates several challenges:

1. Difficulty comparing multiple alternatives objectively.
2. Lack of structured evaluation criteria.
3. Limited understanding of best-case and worst-case scenarios.
4. No systematic record of expected outcomes.
5. Difficulty measuring prediction accuracy.
6. Lack of historical insights into decision-making behavior.

**Proposed Solution:**

DecisionMirror provides an integrated decision management, scenario analysis, prediction tracking, and outcome evaluation system.

It helps users learn from previous decisions rather than simply making another recommendation.

---

## 💡 Project Objectives

- Develop a user-friendly decision intelligence platform.
- Implement multi-criteria decision analysis.
- Provide transparent and explainable decision scores.
- Enable scenario simulation and sensitivity analysis.
- Record predictions before users make their decisions.
- Compare expected and actual outcomes.
- Analyze decision performance through interactive dashboards.
- Generate personalized, data-based insights.
- Maintain historical decision records for future reference.
- Provide an attractive, responsive and accessible user interface.

---

# 🚀 Core Features

## 1. User Authentication and Profile Management

Secure user account management.

Features:

- User registration and login.
- Password hashing and authentication.
- Individual user dashboards.
- User-specific decision records.
- Protected routes and authorization.
- Profile management.
- Password updates.
- Session management.

## 2. Decision Management

Users can create, organize, and manage their important decisions.

Features:

- Create new decisions.
- Add decision descriptions.
- Select decision categories:
  - Career
  - Education
  - Finance
  - Business
  - Personal
  - Technology
- Set decision deadlines.
- Set decision priorities.
- Edit, archive, and review decisions.
- Search and filter decisions.
- View decision history.

## 3. Multi-Criteria Decision Analysis (MCDA)

Compare different alternatives using multiple evaluation criteria.

**Example:**

A user wants to select between three career opportunities.

| Criteria               |   Weight |
| ---------------------- | -------: |
| Salary                 |      30% |
| Learning Opportunities |      25% |
| Work-Life Balance      |      20% |
| Career Growth          |      15% |
| Location               |      10% |
| **Total**              | **100%** |

Users rate each alternative against these criteria.

The system calculates weighted scores and ranks the alternatives.

**Weighted Scoring Formula:**

[
S(A)=\sum\_{i=1}^{n}w_i r\_{i,A}
]

Where:

- S(A) = Total score of alternative A.
- wᵢ = Normalized weight of criterion i.
- rᵢ,ₐ = Rating of alternative A against criterion i.
- n = Total number of criteria.

Features:

- Add and manage alternatives.
- Create custom evaluation criteria.
- Assign importance weights.
- Rate alternatives.
- Calculate weighted scores.
- Rank alternatives.
- Display score breakdowns.
- Explain why an alternative received its score.
- Visualize alternative comparisons.

## 4. Scenario Simulation

Evaluate different possible situations before making a decision.

Three scenario types:

- **Best Case:** Optimistic expected situation.
- **Expected Case:** Most reasonable anticipated situation.
- **Worst Case:** Unfavorable possible situation.

Features:

- Define scenario assumptions.
- Estimate costs and benefits.
- Identify potential risks.
- Compare multiple scenarios.
- Modify scenario parameters.
- Analyze how changing assumptions affects results.
- Display baseline versus modified results.

## 5. Sensitivity Analysis

Understand how changing evaluation criteria affects the final decision.

For example:

What happens if salary importance increases from 30% to 45%?

The system recalculates alternative scores and displays whether the ranking changes.

Features:

- Modify evaluation weights.
- Recalculate alternative scores.
- Compare original and modified rankings.
- Identify influential evaluation criteria.
- Display ranking changes through interactive charts.

## 6. Prediction and Confidence Tracking

Before committing to a decision, users can record what they expect to happen.

Features:

- Record expected outcomes.
- Enter expected numerical values where measurable.
- Record confidence levels.
- Add prediction notes and assumptions.
- Set follow-up dates.
- Preserve prediction snapshots.
- View prediction history.

An important design principle is that historical predictions should remain unchanged even when users later edit their decision criteria or alternatives.

## 7. Outcome Accuracy Engine

This is one of the central features of DecisionMirror.

After a selected period, users record the actual outcome of their decisions.

The platform compares the original prediction with the actual outcome.

**Absolute Error Formula:**

[
E=|A-P|
]

Where:

- A = Actual outcome.
- P = Predicted outcome.
- E = Absolute prediction error.

**Percentage Error Formula:**

[
PE=\frac{|A-P|}{|P|}\times100
]

Percentage error is calculated only when the predicted value is suitable for division. Zero predictions and non-numerical outcomes require alternative comparison methods.

Features:

- Record actual results.
- Compare predicted and actual values.
- Calculate prediction errors.
- Display prediction-versus-outcome comparisons.
- Maintain historical performance records.
- Review decision outcomes.
- Visualize outcome accuracy.

## 8. Personalized Analytics Dashboard

Transform historical decision records into meaningful visual insights.

Planned dashboard features:

- Total decisions created.
- Decisions completed.
- Decisions awaiting review.
- Alternative selection statistics.
- Prediction accuracy trends.
- Expected-versus-actual comparisons.
- Category-wise decision analysis.
- Confidence and outcome comparisons.
- Historical performance charts.
- Decision success trends.

Insights will be generated from available user data, with minimum-data requirements to avoid misleading conclusions.

## 9. Reports and Export

Generate professional reports based on decision records.

Features:

- Decision summary reports.
- Alternative comparison reports.
- Scenario analysis reports.
- Prediction-versus-outcome reports.
- Analytics summaries.
- PDF report generation.
- CSV report export.
- Decision history export.

## 10. Notification and Reminder System

Features:

- Decision deadline reminders.
- Outcome follow-up reminders.
- Pending review notifications.
- Scheduled decision evaluation reminders.
- Notification history.
- Mark notifications as read.

---

# 🎨 UI/UX Design and Visual Identity

DecisionMirror will use a premium, modern SaaS-inspired interface with a futuristic yet professional visual appearance.

The design will focus on attractive layouts, interactive data visualization, smooth animations, gradients, and glassmorphism-inspired components.

**Design Direction: Premium Lavender and Violet Intelligence Interface**

### Visual Design System

| Design Element   | Selected Style                            |
| ---------------- | ----------------------------------------- |
| Design Theme     | Premium Modern SaaS                       |
| Primary Colour   | Electric Violet `#635BDB`                 |
| Secondary Colour | Indigo `#5146B9`                          |
| Accent Colour    | Blue `#3B82F6`                            |
| Background       | Soft Lavender `#F5F4FF`                   |
| Card Background  | White `#FFFFFF`                           |
| Main Text        | Deep Navy `#171923`                       |
| Secondary Text   | Slate Grey `#747B8B`                      |
| Success          | Green `#16A36A`                           |
| Warning          | Amber `#E6A23C`                           |
| Typography       | Inter                                     |
| Border Style     | Soft, subtle borders                      |
| Card Style       | Rounded cards with soft shadows           |
| Animations       | Smooth transitions and micro-interactions |

### Design Characteristics

- Premium gradient hero sections.
- Modern sidebar navigation.
- Glass-effect cards used selectively.
- Attractive dashboard layouts.
- Interactive charts and visualizations.
- Smooth page transitions.
- Animated statistics and progress indicators.
- Responsive layouts for desktop, tablet, and mobile.
- Consistent typography, spacing, icons, and components.
- Light and dark theme support.

### Page-Wise UI/UX Modules

| Page                   | Main UI Components                                        |
| ---------------------- | --------------------------------------------------------- |
| Landing Page           | Hero section, product preview, features, workflow and CTA |
| Features Page          | Feature cards and detailed product sections               |
| How It Works           | Interactive workflow and step-by-step timeline            |
| About Page             | Project overview, mission and objectives                  |
| Login                  | Split-screen authentication form                          |
| Registration           | Modern registration form and validation                   |
| Dashboard              | KPI cards, charts, recent decisions and activity          |
| My Decisions           | Search, filters, decision cards and data table            |
| Create Decision        | Multi-step decision creation wizard                       |
| Decision Details       | Decision overview, progress and activity                  |
| Alternative Comparison | Comparison matrix, weighted scores and radar chart        |
| Scenario Simulation    | Interactive controls and scenario comparison              |
| Prediction Tracking    | Confidence indicators and prediction history              |
| Outcome Analysis       | Expected-versus-actual comparisons                        |
| Analytics              | Interactive charts and performance insights               |
| Decision History       | Timeline and historical records                           |
| Reports                | Report generation, preview and export                     |
| Notifications          | Notification center and reminders                         |
| Profile & Settings     | Profile, preferences and security settings                |

---

# ⭐ What Makes DecisionMirror Different?

Traditional decision-support systems mainly focus on selecting the best alternative.

DecisionMirror focuses on the complete decision lifecycle.

| Traditional Decision Tools  | DecisionMirror                        |
| --------------------------- | ------------------------------------- |
| Compare alternatives        | Compare alternatives                  |
| Calculate scores            | Calculate explainable scores          |
| Recommend an option         | Evaluate multiple scenarios           |
| Focus on initial decisions  | Track decisions over time             |
| Limited outcome evaluation  | Compare predicted and actual outcomes |
| Limited historical feedback | Analyze historical decision patterns  |

**Main Differentiator:**

The platform creates a continuous feedback loop:

**Decision → Comparison → Simulation → Prediction → Real Outcome → Evaluation → Learning**

This helps users understand not only what they decided, but also how their expectations performed in reality.

---

# 🛠️ Technology Stack

## Frontend Development

| Technology             | Purpose                              |
| ---------------------- | ------------------------------------ |
| React.js               | Component-based user interface       |
| Vite                   | Frontend development and build tool  |
| Tailwind CSS           | Responsive styling and design system |
| shadcn/ui              | Modern reusable UI components        |
| React Router           | Client-side navigation               |
| Axios                  | API communication                    |
| Recharts               | Interactive charts and analytics     |
| Lucide React           | Modern icons                         |
| Framer Motion (Motion) | UI animations and transitions        |
| React Hook Form        | Form management                      |
| Zod                    | Frontend form validation             |

## Backend Development

| Technology         | Purpose               |
| ------------------ | --------------------- |
| Node.js            | JavaScript runtime    |
| Express.js         | REST API development  |
| Prisma ORM         | Database management   |
| JWT                | Authentication        |
| bcrypt             | Password hashing      |
| Zod                | Request validation    |
| Helmet             | HTTP security headers |
| Express Rate Limit | API rate limiting     |

## Database

| Technology | Purpose                         |
| ---------- | ------------------------------- |
| PostgreSQL | Relational database             |
| Prisma ORM | Database queries and migrations |

## Development and Deployment

| Tool               | Purpose                      |
| ------------------ | ---------------------------- |
| Visual Studio Code | Development environment      |
| Git                | Version control              |
| GitHub             | Source code management       |
| Postman            | API testing                  |
| Figma              | UI/UX design and prototyping |
| Docker             | Application containerization |
| GitHub Actions     | CI/CD automation             |
| Vercel             | Frontend deployment          |
| Render             | Backend deployment           |

---

# 🏗️ System Architecture

DecisionMirror follows a client-server architecture.

```text
                       USER
                         |
                         v
                  REACT FRONTEND
                         |
             React Router / UI Components
                         |
                         v
                  REST API REQUEST
                         |
                         v
                  NODE.JS + EXPRESS
                         |
             +-----------+-----------+
             |           |           |
       Authentication Validation Business Logic
             |           |           |
             +-----------+-----------+
                         |
                         v
                     PRISMA ORM
                         |
                         v
                    POSTGRESQL
                         |
                         v
                 STORED DECISION DATA
                         |
                         v
              ANALYSIS AND CALCULATION
                         |
                         v
                   API RESPONSE
                         |
                         v
                  REACT DASHBOARD
```

The frontend communicates with the backend through REST APIs. The backend handles authentication, validation, decision calculations, scenario processing, and outcome evaluation. PostgreSQL stores the application's data.

---

# 🗄️ Planned Database Design

The following database entities are planned for the project:

| Table / Model      | Responsibility                                   |
| ------------------ | ------------------------------------------------ |
| User               | User accounts and profile information            |
| Decision           | Main decision records                            |
| Alternative        | Options associated with decisions                |
| Criterion          | Evaluation criteria and weights                  |
| AlternativeScore   | Ratings of alternatives against criteria         |
| Prediction         | Expected outcomes and confidence                 |
| Scenario           | Best, expected, and worst-case scenarios         |
| ScenarioAssumption | Assumptions associated with scenarios            |
| ActualOutcome      | Recorded real-world results                      |
| OutcomeMetric      | Metrics used to compare predictions and outcomes |
| DecisionReview     | Follow-up reviews                                |
| Notification       | Reminders and notifications                      |
| DecisionVersion    | Historical decision snapshots                    |

**Important database principle:** Historical predictions and decision calculations will be preserved as snapshots to ensure that later edits do not change previously recorded results.

---

# 🔌 Planned REST API Endpoints

| Method | Endpoint                          | Purpose                      |
| ------ | --------------------------------- | ---------------------------- |
| POST   | `/api/auth/register`              | Register a user              |
| POST   | `/api/auth/login`                 | Authenticate a user          |
| GET    | `/api/decisions`                  | Get user decisions           |
| POST   | `/api/decisions`                  | Create a decision            |
| GET    | `/api/decisions/:id`              | Get decision details         |
| PUT    | `/api/decisions/:id`              | Update a decision            |
| DELETE | `/api/decisions/:id`              | Delete or archive a decision |
| POST   | `/api/decisions/:id/alternatives` | Add alternatives             |
| POST   | `/api/decisions/:id/criteria`     | Add criteria                 |
| POST   | `/api/decisions/:id/calculate`    | Calculate weighted scores    |
| POST   | `/api/decisions/:id/scenarios`    | Create scenarios             |
| POST   | `/api/decisions/:id/predictions`  | Record predictions           |
| POST   | `/api/decisions/:id/outcomes`     | Record actual outcomes       |
| GET    | `/api/decisions/:id/accuracy`     | Evaluate prediction accuracy |
| GET    | `/api/analytics/dashboard`        | Get dashboard analytics      |

*Note: These are planned API routes and may change during implementation.*

---

# 🔐 Security Considerations

Security is an important part of the application.

Planned security measures:

- Password hashing using bcrypt.
- Secure authentication and authorization.
- Protected API endpoints.
- Input validation using Zod.
- SQL injection protection through Prisma's parameterized queries.
- HTTP security headers using Helmet.
- API rate limiting.
- Environment variables for sensitive configuration.
- User-specific data access restrictions.
- Proper error handling.
- Secure deployment configuration.

---

# 📁 Project Folder Structure

```text
DecisionMirror/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── charts/
│       │   ├── forms/
│       │   └── decisions/
│       │
│       ├── layouts/
│       │   ├── PublicLayout.jsx
│       │   └── DashboardLayout.jsx
│       │
│       ├── pages/
│       │   ├── public/
│       │   │   ├── Landing.jsx
│       │   │   ├── Features.jsx
│       │   │   ├── HowItWorks.jsx
│       │   │   └── About.jsx
│       │   │
│       │   ├── auth/
│       │   │   ├── Login.jsx
│       │   │   └── Register.jsx
│       │   │
│       │   └── app/
│       │       ├── Dashboard.jsx
│       │       ├── Decisions.jsx
│       │       ├── CreateDecision.jsx
│       │       ├── DecisionDetails.jsx
│       │       ├── Comparison.jsx
│       │       ├── Simulation.jsx
│       │       ├── Predictions.jsx
│       │       ├── Outcomes.jsx
│       │       ├── Analytics.jsx
│       │       ├── History.jsx
│       │       ├── Reports.jsx
│       │       ├── Notifications.jsx
│       │       └── Settings.jsx
│       │
│       ├── hooks/
│       ├── services/
│       ├── context/
│       ├── utils/
│       ├── routes/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   └── tests/
│
├── docs/
│   ├── architecture.md
│   ├── database-design.md
│   ├── api-documentation.md
│   └── screenshots/
│
├── .gitignore
├── README.md
└── docker-compose.yml
```

---

# ⚙️ Installation and Setup

## Prerequisites

Install the following software:

- Node.js (LTS version)
- npm
- PostgreSQL
- Git
- Visual Studio Code

## 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DecisionMirror
```

## 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

## 3. Setup Backend

Open another terminal:

```bash
cd server
npm install
```

## 4. Configure Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/decisionmirror"
JWT_SECRET=YOUR_SECRET_KEY
```

Replace the database username and password with your local PostgreSQL credentials.

## 5. Configure Prisma

```bash
npx prisma generate
npx prisma migrate dev --name init
```

## 6. Start Backend

```bash
npm run dev
```

*Note: These instructions describe the planned development setup. The backend scripts, Prisma schema, and environment configuration will be added during implementation.*

---

# 📅 Development Roadmap

The project is planned as a 12-week individual development project.

| Phase   | Development Activities                                                        |
| ------- | ----------------------------------------------------------------------------- |
| Week 1  | Project planning, GitHub setup, architecture and UI/UX design                 |
| Week 2  | React frontend foundation, design system, landing page and responsive layouts |
| Week 3  | Node.js, Express.js and PostgreSQL setup                                      |
| Week 4  | Authentication and decision management                                        |
| Week 5  | Multi-criteria decision analysis                                              |
| Week 6  | Scenario simulation and sensitivity analysis                                  |
| Week 7  | Prediction and confidence tracking                                            |
| Week 8  | Actual outcome and accuracy engine                                            |
| Week 9  | Analytics dashboard and insights                                              |
| Week 10 | Reports, exports and notifications                                            |
| Week 11 | Testing, security and optimization                                            |
| Week 12 | Docker, CI/CD, deployment and documentation                                   |

---

# 🧪 Testing Strategy

Testing will cover:

- User registration and authentication.
- Decision creation and management.
- Alternative and criteria management.
- Weighted score calculations.
- Scenario calculations.
- Sensitivity analysis.
- Prediction and outcome comparisons.
- API validation and error handling.
- User authorization and data isolation.
- Frontend functionality and responsiveness.
- Cross-browser compatibility.

Planned testing tools include Vitest, Supertest, and Postman.

---

# 🚀 Future Enhancements

Potential future improvements include:

- Advanced decision analytics.
- More sophisticated statistical analysis.
- Additional decision-making algorithms.
- Collaborative decision-making for teams.
- Advanced interactive visualizations.
- Calendar integrations.
- Mobile-responsive progressive web application.
- More detailed decision performance reports.

These enhancements will be considered after the core platform is completed.

---

# 📊 Current Project Status

**Status:** Initial Development / Setup Phase

Core functionality, frontend, backend, database, testing, and deployment are planned for implementation.

The UI/UX design direction has been established, and development will follow the proposed premium lavender and violet SaaS design system.

*Features listed in this README represent the project scope and planned implementation. Individual features will be marked as completed as development progresses.*

---

# 👩‍💻 Developed By

**Soni Maitri Bharatkumar**

- Enrollment Number: 240093116009
- College: C. K. Pithawala College of Engineering & Technology
- Academic Year: 4th Year
- Semester: 8th Semester
- Project Mentor: Prof. Shraddha Patel

---

# 📄 License

This project is currently developed as an individual academic project.

A license will be added if the project is made available for public reuse.

---

\<p align="center">
&#x20; \<strong>DecisionMirror\</strong>
&#x20; \<br/>
&#x20; From Decisions to Real-World Outcomes.
&#x20; \<br/>
&#x20; \<em>Make decisions. Track outcomes. Learn from experience.\</em>
\</p>
