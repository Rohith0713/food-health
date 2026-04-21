# 🏥 Sanctuary Health — Smart Health Tracking Platform

A **full-stack, production-ready** health tracking web application built with Next.js, Prisma, and SQLite. Designed as a modern SaaS dashboard for tracking nutrition, biometrics, sleep, and wellness habits with real-time updates and secure authentication.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

### 🔐 Authentication System
- Secure signup & login with **bcrypt** password hashing
- **JWT**-based session management via HTTP-only cookies
- Protected routes with automatic redirect to login
- User-specific data isolation

### 📊 Dynamic Dashboard
- Personalized greeting with authenticated user name
- **Daily Energy** ring chart — dynamically calculated (`remaining = goal - consumed + burned`)
- **Macronutrients** progress bars (Protein, Carbs, Fats) — pulled from real meal data
- **Habits Tracker** — interactive click-to-toggle dot indicators
- **Live BMR Simulation** — burned calories increment in real-time
- **Real-time Clock** — pulsing live clock in the navigation bar

### 🍽️ Meal Logging System
- Add meals with name, calories, protein, carbs, and fats
- **Quick Add** panel with preset common foods
- All meals stored in the database via API
- Dashboard updates instantly on submission

### 📈 Biometrics Module
- Track weight, heart rate, and BMI
- SVG-based **trend line charts** (7-day history)
- Stat cards with week-over-week comparison
- Historical readings table
- Log new readings via inline form

### 😴 Sleep Analytics
- Weekly sleep duration **bar chart** (color-coded by quality)
- Smart insights: HRV & Recovery, Consistency Alerts, Trend Analysis
- Nightly breakdown table with quality badges
- Automatic pattern detection (Consistent vs. Irregular)

### 🏃 Activity & History Timeline
- Full chronological timeline of meals, workouts, and sleep
- Today's live data + historical entries
- Day-level summaries with meal & workout counts

### 👥 Community
- Social feed with posts, likes, comments
- Interactive like toggle with heart animation
- Active health challenges with progress bars
- Community leaderboard

### 📅 Consultation Booking
- Select from health specialists (Nutritionist, Sports Medicine, Sleep)
- Date and time slot picker
- Concern description textarea
- Full booking confirmation flow

### ⚙️ Settings
- Profile editing (display name)
- Daily macro & calorie goal configuration
- Notification toggle switches with smooth animations
- Theme selector (Light / Dark / System)
- Security options (change password, export data, sign out)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript |
| **State Management** | Zustand |
| **Styling** | Vanilla CSS with custom design tokens |
| **Icons** | Lucide React |
| **Backend** | Next.js API Routes (Node.js runtime) |
| **Database** | SQLite via Prisma ORM |
| **Authentication** | JWT + bcryptjs |
| **Charts** | Custom SVG components |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # POST /api/auth/login
│   │   │   ├── signup/route.ts     # POST /api/auth/signup
│   │   │   └── me/route.ts         # GET session / POST logout
│   │   └── meals/route.ts          # GET & POST /api/meals
│   ├── biometrics/page.tsx
│   ├── community/page.tsx
│   ├── consultation/page.tsx
│   ├── history/page.tsx
│   ├── nutrition/page.tsx
│   ├── settings/page.tsx
│   ├── sleep/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   │   ├── AuthGuard.tsx            # Route protection wrapper
│   │   └── AuthPage.tsx             # Login/Signup UI
│   ├── dashboard/
│   │   ├── Dashboard.tsx            # Main dashboard grid
│   │   ├── DailyEnergy.tsx          # Calorie ring chart
│   │   ├── Macronutrients.tsx       # Macro progress bars
│   │   ├── HabitsList.tsx           # Interactive habits tracker
│   │   ├── PostWorkoutInsight.tsx   # Recovery insight card
│   │   ├── SleepAnalysis.tsx        # Sleep insight card
│   │   └── RecentActivity.tsx       # Activity timeline
│   ├── layout/
│   │   ├── Sidebar.tsx              # Navigation sidebar
│   │   └── TopNav.tsx               # Top navigation bar
│   └── logging/
│       └── FoodLoggerModal.tsx      # Meal entry modal
├── lib/
│   └── prisma.ts                    # Prisma client singleton
└── store/
    └── useUserStore.ts              # Zustand global state
prisma/
└── schema.prisma                    # Database schema
```

---

## 🗄️ Database Schema

```
User ─┬── Meal        (title, calories, protein, carbs, fats, time)
      ├── Activity     (title, caloriesBurned, time)
      ├── Habit        (name, completed, total, date)
      └── Biometric    (weight, sleepHrs, heartRate, date)
```

All tables are linked to `User` with cascading deletes.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ installed
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/Rohith0713/food-health.git
cd food-health

# Install dependencies
npm install

# Initialize the database
npx prisma db push

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment Variables (Optional)

Create a `.env` file in the root:

```env
JWT_SECRET=your_super_secret_key_here
```

If not set, a fallback key is used for development.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/signup` | Create new user account |
| `POST` | `/api/auth/login` | Authenticate and receive JWT |
| `GET` | `/api/auth/me` | Get current authenticated user |
| `POST` | `/api/auth/me` | Logout (clear JWT cookie) |
| `GET` | `/api/meals` | Fetch all meals for current user |
| `POST` | `/api/meals` | Add a new meal entry |

---

## 🎨 Design System

The application follows the **Sanctuary Health** design language:

- **Color Palette**: Pine Green (`#1a3c34`), Teal (`#2d6a5a`), Mint (`#7bc8a4`), Off-White (`#f7f9f9`)
- **Typography**: Geist Sans / Geist Mono (system fonts)
- **Layout**: Fixed sidebar (260px) + top navigation + content area
- **Components**: Soft shadows, rounded cards, clean spacing
- **Interactions**: Smooth hover transitions, animated toggles, live data updates

---

## 🏗️ Deployment

The application is deployment-ready for:

- **Vercel** — `npm run build` (zero-config with Next.js)
- **Google Cloud Run** — Containerize with Dockerfile
- **Render** — Connect repo and deploy

For production, switch the database from SQLite to **PostgreSQL** by updating `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with 💚 by <a href="https://github.com/Rohith0713">Rohith</a>
</p>
