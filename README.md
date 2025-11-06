# Next.js AuthJS Demo

A modern authentication application built with Next.js 15, AuthJS (NextAuth.js v5), Prisma, and PostgreSQL.

## Features

- 🔐 **Secure OAuth Authentication** - Google OAuth integration with AuthJS
- 👤 **User Management** - Profile page with user information
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 💾 **Database Powered** - PostgreSQL with Prisma ORM
- 🔄 **Smart Routing** - Protected routes with automatic redirects
- 🌙 **Dark Mode** - Full dark mode support

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Authentication**: AuthJS (NextAuth.js v5)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Project Structure

```
authjs/
├── app/
│   ├── page.tsx          # Home page
│   ├── login/
│   │   └── page.tsx      # Login page
│   ├── user/
│   │   └── page.tsx      # User profile page (protected)
│   └── api/
│       └── auth/
│           └── [...nextauth]/
│               └── route.ts
├── components/
│   ├── sign-in.tsx       # Sign in button component
│   └── sign-out.tsx      # Sign out button component
├── prisma/
│   └── schema.prisma     # Database schema
└── auth.ts               # AuthJS configuration

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- Google OAuth credentials

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/authdb"
AUTH_SECRET="your-secret-key-here"
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
```

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma migrate dev
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Routes

- `/` - Home page with authentication status
- `/login` - Login page (redirects to `/user` if already authenticated)
- `/user` - Protected user profile page (redirects to `/login` if not authenticated)

## Authentication Flow

1. User clicks "Sign In" on the home page or login page
2. User is redirected to Google OAuth consent screen
3. After successful authentication, user data is stored in the database
4. User is redirected to their profile page
5. Session is maintained using JWT strategy

## Database Schema

```prisma
model User {
  id        String    @id @default(cuid())
  name      String
  email     String
  picture   String
  oAuthType OAuthType
  oAuthId   String

  @@unique([oAuthType, oAuthId])
}

enum OAuthType {
  GOOGLE
}
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [AuthJS Documentation](https://authjs.dev)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com)

## License

MIT
