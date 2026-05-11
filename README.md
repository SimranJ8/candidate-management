# CandidateHub — Candidate Management Dashboard

A modern, responsive Candidate Management Dashboard built with React that allows users to view, search, filter, and add applicants. Data is fetched from DummyJSON public API.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-latest-646CFF?logo=vite)

## Features

- **Applicant Listing** — View all applicants with Name, Email, College, Skills, and Status
- **Search & Filter** — Debounced search by name/email and filter by application status
- **Applicant Detail View** — Click any card to see full profile with contact info, skills, and more
- **Add Applicant Form** — Validated form with real-time error handling
- **API Integration** — Fetches data from [DummyJSON](https://dummyjson.com/users) public API
- **Dark Mode** — Toggle between light and dark themes (persisted in localStorage)
- **Pagination** — Navigate through paginated applicant data
- **State Management** — Context API + useReducer pattern
- **Animations** — Smooth page transitions, card hover effects using Framer Motion
- **Mobile-first Responsive Design** — Works on all screen sizes

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| Tailwind CSS v4 | Styling |
| React Router v6 | Client-side Routing |
| Framer Motion | Animations |
| Lucide React | Icons |
| Context + useReducer | State Management |
| DummyJSON API | Data Source |

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm (v7+)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd candidate-management-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ApplicantCard.jsx    # Individual applicant card
│   ├── FilterDropdown.jsx   # Status filter dropdown
│   ├── Layout.jsx           # Main layout with sidebar
│   ├── Loader.jsx           # Skeleton loading states
│   ├── Pagination.jsx       # Pagination controls
│   ├── SearchBar.jsx        # Debounced search input
│   ├── SkillTag.jsx         # Skill tag chip
│   ├── StatusBadge.jsx      # Color-coded status badge
│   ├── ThemeToggle.jsx      # Dark mode toggle
│   └── Toast.jsx            # Notification toasts
├── context/
│   ├── ApplicantContext.jsx # Applicant state management
│   └── ThemeContext.jsx     # Theme/dark mode state
├── pages/
│   ├── AddApplicant.jsx     # Add applicant form
│   ├── ApplicantDetail.jsx  # Applicant detail view
│   └── ApplicantList.jsx    # Main listing page
├── services/
│   └── api.js               # API integration layer
├── App.jsx                  # Root component with routing
├── main.jsx                 # Entry point
└── index.css                # Global styles & Tailwind
```

## API Endpoints Used

| Endpoint | Method | Purpose |
|---|---|---|
| `/users?limit=12&skip=N` | GET | Fetch paginated users |
| `/users/{id}` | GET | Fetch single user details |
| `/users/search?q=query` | GET | Search users by name |
| `/users/add` | POST | Add new user |

## Deployment

This project can be deployed to **Vercel** or **Netlify**:

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## License

MIT
