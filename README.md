# Civic Setu - Community Issue Reporting Platform

A Next.js application that allows citizens to report and track community issues, with role-based dashboards for users, district heads, and administrators.

## Features

- **User Dashboard**: Report issues, view community feed, track personal reports
- **District Head Dashboard**: Review and manage reports, estimate costs and duration
- **Admin Dashboard**: System-wide analytics and management
- **Real-time Updates**: Track report status and progress
- **Media Support**: Upload images, videos, and voice notes
- **Location-based**: Report issues with precise location data
- **Voting System**: Community can upvote/downvote reports
- **Comments**: Discussion threads for each report

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI
- **File Storage**: Cloudinary
- **TypeScript**: Full type safety

## Project Structure

```
civic-setu/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (dashboard)/       # Dashboard routes
│   │   │   ├── user/          # User dashboard
│   │   │   ├── district-head/ # District head dashboard
│   │   │   └── admin/         # Admin dashboard
│   │   └── api/               # API routes
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Layout components
│   │   ├── auth/             # Authentication components
│   │   ├── user/             # User-specific components
│   │   ├── district-head/    # District head components
│   │   ├── admin/            # Admin components
│   │   └── shared/           # Shared components
│   ├── lib/                  # Utilities and configurations
│   │   ├── hooks/            # Custom React hooks
│   │   └── types/            # TypeScript type definitions
│   └── data/                 # Mock data and constants
├── prisma/                   # Database schema and migrations
└── public/                   # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Clerk account for authentication
- Cloudinary account for file storage

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd civic-setu
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Fill in the required environment variables in `.env.local`:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/user
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/user

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/civic_setu"

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Set up the database:
```bash
npx prisma db push
npx prisma db seed
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Pages Converted

The following HTML pages have been converted to Next.js components:

1. **page1.html** → `src/app/(dashboard)/user/feed/page.tsx` - Community feed page
2. **page2.html** → `src/app/(dashboard)/user/my-reports/page.tsx` - User's submitted reports
3. **page3.html** → `src/app/(dashboard)/user/submit/page.tsx` - Submit new report page

## Key Features Implemented

### User Dashboard
- **Feed Page**: Community reports with filtering, voting, and comments
- **My Reports**: Personal reports with status tracking and progress bars
- **Submit Report**: Multi-step form with category selection and voice recording
- **Profile**: User information and settings

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Touch-friendly interface for mobile devices
- Adaptive layouts for different screen sizes

### Interactive Elements
- Real-time voting system
- Voice recording with waveform animation
- Category selection with visual feedback
- Status progress tracking

## Database Schema

The application uses Prisma with PostgreSQL and includes models for:
- Users (with role-based access)
- Reports (with categories, status, and media)
- Votes and Comments
- Districts and administrative hierarchy

## API Routes

- `GET/POST /api/reports` - List and create reports
- `GET/PUT/DELETE /api/reports/[id]` - Individual report operations
- Additional routes for votes, comments, and user management

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:seed` - Seed database with sample data

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
