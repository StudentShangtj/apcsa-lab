# APCSA Learning LAB

AP Computer Science A Learning Management System built with Next.js, Supabase, and Shadcn UI.

## Project Overview

This is a full-stack LMS (Learning Management System) designed specifically for AP Computer Science A courses. It features:

- **Student Portal**: Dashboard, lessons, practice problems, assignments, live classes, grades, and resources
- **Teacher Portal**: Class management, assignment creation, student progress tracking, and grading
- **Authentication**: User registration and login via Supabase Auth
- **Database**: PostgreSQL database for storing users, classes, materials, etc.
- **Storage**: File uploads and storage via Supabase Storage

## Tech Stack

- **Frontend**: Next.js 16 (App Router) + TypeScript
- **UI**: Shadcn UI + Tailwind CSS
- **Backend & Database**: Supabase
- **Icons**: Lucide React

## Project Structure

```
apcsa-lab/
├── src/
│   ├── app/
│   │   ├── assignments/      # Assignments page
│   │   ├── grades/           # Grades page
│   │   ├── lessons/          # Lessons page
│   │   ├── live/             # Live classes page
│   │   ├── login/            # Login/Signup page
│   │   ├── practice/         # AP Practice page
│   │   ├── resources/        # Resources page
│   │   ├── teacher/          # Teacher dashboard
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Student dashboard
│   ├── components/
│   │   ├── navbar.tsx        # Navigation bar
│   │   └── ui/               # Shadcn UI components
│   ├── lib/
│   │   └── supabase.ts       # Supabase client
│   └── providers/
│       └── SupabaseProvider.tsx  # Auth context
├── .env.local                # Environment variables
├── supabase-schema.sql       # Database schema
└── package.json
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key
3. Create `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. Run the SQL schema in Supabase SQL Editor (from `supabase-schema.sql`)

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Features

### Student Features
- **Dashboard**: View learning progress, upcoming tasks, and live classes
- **Lessons**: Access course lessons organized by units
- **AP Practice**: Practice MCQs and FRQs with AP-style questions
- **Assignments**: Submit assignments and view grades/feedback
- **Live Classes**: Join live class sessions
- **Grades**: Track course performance and overall grade
- **Resources**: Download and access study materials

### Teacher Features
- **Dashboard**: Overview of classes, students, and pending tasks
- **Class Management**: Create and manage classes
- **Assignment Creation**: Create and distribute assignments
- **Grading**: Grade submissions and provide feedback
- **Student Progress**: Track each student's progress
- **Resource Management**: Upload and manage course materials

## Database Schema

The database includes tables for:
- `users`: User profiles and roles (student/teacher)
- `classes`: Course classes with unique join codes
- `materials`: Learning materials and resources
- `tasks`: Assignments and lesson tasks
- `practice_problems`: AP practice problems (MCQ/FRQ)
- `progress_tracking`: Student progress records
- `feedback`: Instructor feedback on assignments

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint

## Next Steps

To complete the integration:

1. **Connect Supabase**: Add your actual Supabase URL and anon key
2. **Implement Supabase Queries**: Replace mock data with real database calls
3. **Add File Uploads**: Implement file upload to Supabase Storage
4. **Add Real-time Features**: Use Supabase real-time subscriptions
5. **Enhance Security**: Add proper RLS (Row Level Security) policies
6. **Test Roles**: Implement proper role-based access control

## Design Philosophy

- Clean, minimal UI inspired by Apple's design
- Blue/cyan color scheme for tech/educational feel
- Responsive design for all screen sizes
- Smooth animations and transitions
- Accessibility considerations

## License

MIT
