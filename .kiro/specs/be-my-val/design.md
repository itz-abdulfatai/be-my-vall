# Design Document

## Overview

Be My Val is a Next.js 14+ application using the App Router, React Server Components, and TypeScript. The application features a playful Valentine invitation system with interactive UI elements, real-time tracking, and multi-channel notification delivery. The architecture emphasizes serverless deployment, edge-ready API routes, and responsive design for both desktop and mobile experiences.

## Architecture

### Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS with custom color themes
- **Email Service**: Resend or SendGrid
- **WhatsApp Service**: Twilio WhatsApp API
- **Deployment**: Vercel (recommended) or similar serverless platform

### System Architecture

```mermaid
graph TB
    Client[Client Browser]
    NextApp[Next.js App Router]
    API[API Routes]
    Auth[NextAuth.js]
    DB[(PostgreSQL)]
    Email[Email Service]
    WhatsApp[WhatsApp API]
    
    Client -->|HTTP/HTTPS| NextApp
    NextApp -->|Server Actions| API
    NextApp -->|Auth Requests| Auth
    API -->|Queries| DB
    Auth -->|User Data| DB
    API -->|Send Email| Email
    API -->|Send WhatsApp| WhatsApp
```

### Directory Structure

```
app/
├── (auth)/
│   ├── login/
│   └── signup/
├── (dashboard)/
│   ├── create/
│   └── invites/
│       └── [id]/
│           └── report/
├── invite/
│   └── [id]/
├── api/
│   ├── invites/
│   └── notifications/
├── layout.tsx
└── page.tsx

components/
├── auth/
├── invitation/
│   ├── InviteForm.tsx
│   ├── ResponseInterface.tsx
│   └── ColorThemeSelector.tsx
└── ui/

lib/
├── db/
│   └── prisma.ts
├── auth/
│   └── auth.config.ts
├── services/
│   ├── email.ts
│   ├── whatsapp.ts
│   └── invitation.ts
└── utils/

prisma/
└── schema.prisma
```

## Components and Interfaces

### 1. Authentication System

**Components:**
- `SignupForm`: Collects email, password, name, and gender
- `LoginForm`: Standard email/password login
- `AuthProvider`: NextAuth.js session provider

**API Routes:**
- `/api/auth/[...nextauth]`: NextAuth.js handler

**Database Schema:**
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  gender    String   // "male", "female", "other"
  createdAt DateTime @default(now())
  invites   Invite[]
}
```

### 2. Invitation Creation System

**Components:**
- `InviteForm`: Multi-step form for creating invitations
  - Step 1: Invitee name and optional contact details
  - Step 2: Message selection (predefined or custom)
  - Step 3: Color theme selection (5 options)
- `ColorThemeSelector`: Visual color theme picker
- `MessageSelector`: Predefined messages with custom input option
- `SuccessPage`: Displays shareable link with copy functionality

**Color Themes:**
```typescript
const COLOR_THEMES = {
  romantic: { primary: '#FFB6C1', secondary: '#FFF0F5', accent: '#FF69B4' },
  classic: { primary: '#FF1493', secondary: '#FFFFFF', accent: '#C71585' },
  soft: { primary: '#FFC0CB', secondary: '#FFFAFD', accent: '#FFB6D9' },
  vibrant: { primary: '#FF007F', secondary: '#FFE4F0', accent: '#FF1493' },
  elegant: { primary: '#E6B8D0', secondary: '#FFFFFF', accent: '#D8A7C5' }
}
```

**API Routes:**
- `POST /api/invites`: Creates new invitation
- `GET /api/invites/[id]`: Retrieves invitation details

**Database Schema:**
```prisma
model Invite {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  inviteeName     String
  inviteeEmail    String?
  inviteeWhatsApp String?
  title           String
  message         String
  colorTheme      String    @default("romantic")
  shareText       String
  accepted        Boolean   @default(false)
  acceptedAt      DateTime?
  noAttempts      Int       @default(0)
  createdAt       DateTime  @default(now())
  interactions    Interaction[]
}

model Interaction {
  id        String   @id @default(cuid())
  inviteId  String
  invite    Invite   @relation(fields: [inviteId], references: [id])
  type      String   // "no_hover", "no_tap", "yes_click"
  timestamp DateTime @default(now())
}
```

### 3. Response Interface

**Components:**
- `InvitePage`: Main invitation display with interactive buttons
- `MovingNoButton`: Desktop hover-reactive button with smooth animation
- `MobileNoButton`: Mobile tap-reactive button
- `YesButton`: Growing button that scales on each "No" interaction
- `ThankYouMessage`: Acceptance confirmation display

**Client-Side Logic:**
```typescript
// Desktop: Mouse proximity detection
useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    const button = noButtonRef.current
    if (!button) return
    
    const rect = button.getBoundingClientRect()
    const distance = calculateDistance(e.clientX, e.clientY, rect)
    
    if (distance < 100) {
      moveButton()
      trackInteraction('no_hover')
      increaseYesButtonSize()
    }
  }
  
  window.addEventListener('mousemove', handleMouseMove)
  return () => window.removeEventListener('mousemove', handleMouseMove)
}, [])

// Mobile: Tap prevention
const handleNoTap = (e: TouchEvent) => {
  e.preventDefault()
  moveButton()
  trackInteraction('no_tap')
  increaseYesButtonSize()
}
```

**API Routes:**
- `POST /api/invites/[id]/interact`: Tracks "No" button interactions
- `POST /api/invites/[id]/accept`: Records acceptance

### 4. Notification System

**Services:**
- `EmailService`: Sends invitation and acceptance emails
- `WhatsAppService`: Sends invitation and acceptance messages via Twilio

**Email Templates:**
- Invitation email with link and personalized message
- Acceptance notification to user

**API Routes:**
- `POST /api/notifications/send`: Triggered after invitation creation
- `POST /api/notifications/acceptance`: Triggered after acceptance

**Implementation:**
```typescript
// lib/services/email.ts
export async function sendInvitationEmail(
  to: string,
  inviteLink: string,
  message: string
) {
  // Using Resend or SendGrid
  await emailClient.send({
    to,
    subject: "You've received a Valentine invitation! 💕",
    html: renderInvitationTemplate(inviteLink, message)
  })
}

// lib/services/whatsapp.ts
export async function sendWhatsAppInvitation(
  to: string,
  message: string
) {
  await twilioClient.messages.create({
    from: 'whatsapp:+14155238886',
    to: `whatsapp:${to}`,
    body: message
  })
}
```

### 5. Report Dashboard

**Components:**
- `ReportPage`: Displays invitation statistics
- `StatsCard`: Individual metric display
- `TimelineChart`: Visual representation of interactions

**Metrics Displayed:**
- Acceptance status
- Time to acceptance
- Total "No" button attempts
- Interaction timeline
- Invitee name

**API Routes:**
- `GET /api/invites/[id]/report`: Fetches report data with auth check

**Authorization:**
```typescript
// Verify user owns the invitation
const invite = await prisma.invite.findUnique({
  where: { id: params.id },
  include: { interactions: true }
})

if (invite.userId !== session.user.id) {
  return new Response('Unauthorized', { status: 403 })
}
```

## Data Models

### Complete Prisma Schema

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  gender    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  invites   Invite[]
}

model Invite {
  id              String        @id @default(cuid())
  userId          String
  user            User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  inviteeName     String
  inviteeEmail    String?
  inviteeWhatsApp String?
  title           String
  message         String
  colorTheme      String        @default("romantic")
  shareText       String
  accepted        Boolean       @default(false)
  acceptedAt      DateTime?
  noAttempts      Int           @default(0)
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
  interactions    Interaction[]
  
  @@index([userId])
}

model Interaction {
  id        String   @id @default(cuid())
  inviteId  String
  invite    Invite   @relation(fields: [inviteId], references: [id], onDelete: Cascade)
  type      String
  timestamp DateTime @default(now())
  
  @@index([inviteId])
}
```

## Error Handling

### Client-Side Errors

- Form validation errors displayed inline
- Network errors with retry mechanism
- Graceful degradation for animation failures

### Server-Side Errors

- Database connection failures: Return 503 with retry-after header
- Authentication failures: Redirect to login
- Authorization failures: Return 403 with error message
- Notification delivery failures: Log error, continue with invitation creation
- Invalid invitation ID: Return 404

### Error Response Format

```typescript
interface ErrorResponse {
  error: string
  message: string
  statusCode: number
}
```

## Testing Strategy

### Unit Tests

- Utility functions (distance calculation, button positioning)
- Service layer (email, WhatsApp, invitation logic)
- Data validation functions

### Integration Tests

- API route handlers
- Database operations with Prisma
- Authentication flows

### E2E Tests

- Complete invitation creation flow
- Response interface interactions (desktop and mobile)
- Report viewing with authentication

### Testing Tools

- Jest for unit tests
- React Testing Library for component tests
- Playwright for E2E tests

## Performance Considerations

- Server Components for initial page loads
- Client Components only for interactive elements
- Database query optimization with proper indexes
- Edge runtime for API routes where possible
- Image optimization with Next.js Image component
- Lazy loading for non-critical components

## Security Considerations

- Password hashing with bcrypt
- CSRF protection via NextAuth.js
- SQL injection prevention via Prisma
- Rate limiting on API routes
- Environment variable protection
- Secure session management
- Input sanitization for custom messages
- Authorization checks on all protected routes
