# Implementation Plan

- [x] 1. Initialize Next.js project with core dependencies

  - Create Next.js 14+ project with TypeScript and App Router
  - Install and configure Tailwind CSS
  - Install Prisma, NextAuth.js v5, and other core dependencies
  - Set up environment variables structure
  - _Requirements: 1.1, 1.2, 2.1_

- [x] 2. Set up database schema and Prisma configuration

  - Create Prisma schema with User, Invite, and Interaction models
  - Configure PostgreSQL connection
  - Generate Prisma client
  - Create initial migration
  - _Requirements: 1.1, 2.1, 2.3, 6.2, 7.3_

- [x] 3. Implement authentication system

  - [x] 3.1 Configure NextAuth.js with credentials provider

    - Set up NextAuth.js configuration file
    - Implement credentials provider with email/password and google auth
    - Configure session strategy and callbacks
    - _Requirements: 1.1, 1.3, 1.4_

  - [x] 3.2 Create signup page and API route

    - Build signup form component with email, password, name, and gender fields
    - Implement password hashing with bcrypt
    - Create user registration API route
    - Add form validation
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 3.3 Create login page

    - Build login form component
    - Implement NextAuth.js sign-in flow
    - Add error handling for invalid credentials
    - _Requirements: 1.4_

- [x] 4. Create color theme system

  - [x] 4.1 Define color theme constants and types

    - Create TypeScript types for color themes
    - Define 5 color theme objects (romantic, classic, soft, vibrant, elegant)
    - Set romantic (pink/white) as default theme
    - _Requirements: 2.3, 2.4_

  - [x] 4.2 Build ColorThemeSelector component

    - Create visual color theme picker with preview
    - Implement theme selection state management
    - Add hover effects for theme options
    - _Requirements: 2.3_

- [x] 5. Implement invitation creation flow

  - [x] 5.1 Create invitation form component

    - Build multi-step form with invitee name, optional email, optional WhatsApp fields
    - Add message selection (predefined options and custom input)
    - Integrate ColorThemeSelector component
    - Implement form validation
    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 5.2 Create invitation creation API route

    - Implement POST /api/invites endpoint
    - Generate unique invitation ID
    - Save invitation to database with all fields
    - Return invitation data including shareable link
    - _Requirements: 2.4, 2.5_

  - [x] 5.3 Build success page with shareable link

    - Display generated invitation link
    - Create dynamic share text with user name and gender pronoun
    - Implement copy-to-clipboard functionality
    - Apply selected color theme to page
    - _Requirements: 2.5, 2.6, 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 6. Implement notification services

  - [x] 6.1 Create email service integration

    - Set up Resend or SendGrid client
    - Create invitation email template
    - Implement sendInvitationEmail function
    - Create acceptance notification email template
    - Implement sendAcceptanceEmail function
    - _Requirements: 3.1, 6.5_

  - [x] 6.2 Create WhatsApp service integration

    - Set up Twilio WhatsApp API client
    - Implement sendWhatsAppInvitation function
    - Format WhatsApp message with invitation link
    - _Requirements: 3.2_

  - [x] 6.3 Create notification API route

    - Implement POST /api/notifications/send endpoint
    - Trigger email or WhatsApp based on provided contact details
    - Add error logging for delivery failures
    - Ensure non-blocking execution (continue even if delivery fails)
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 7. Build invitation response interface

  - [x] 7.1 Create invite page layout

    - Build /app/invite/[id]/page.tsx
    - Fetch invitation data from database
    - Display title and love messages
    - Apply selected color theme
    - Handle already-accepted state (show thank you message only)
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 7.2 Implement desktop "No" button with hover detection

    - Create MovingNoButton component with mouse proximity detection
    - Calculate distance between cursor and button
    - Animate button to random position when cursor within 100px
    - Disable button clicks
    - Trigger interaction tracking on each evasion
    - _Requirements: 4.1, 4.2, 4.3_

  - [x] 7.3 Implement mobile "No" button with tap handling

    - Create MobileNoButton component with tap event handling
    - Prevent tap from registering as valid selection
    - Animate button to random position on tap
    - Trigger interaction tracking on each tap attempt
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 7.4 Implement "Yes" button with dynamic sizing

    - Create YesButton component that grows on each "No" interaction
    - Calculate size increment based on interaction count
    - Implement smooth size transition animation
    - Handle click event to trigger acceptance
    - _Requirements: 4.4, 5.4_

  - [x] 7.5 Create interaction tracking API route

    - Implement POST /api/invites/[id]/interact endpoint
    - Record interaction type (no_hover, no_tap) in database
    - Increment noAttempts counter on Invite model
    - Return updated interaction count
    - _Requirements: 4.3, 5.3_

  - [x] 7.6 Implement acceptance flow

    - Create POST /api/invites/[id]/accept endpoint
    - Record acceptance timestamp in database
    - Mark invitation as accepted
    - Trigger acceptance notification to user
    - Return success response
    - _Requirements: 6.1, 6.2, 6.3, 6.5_

  - [x] 7.7 Build thank you message component

    - Create ThankYouMessage component with congratulatory text
    - Apply selected color theme
    - Display on acceptance and subsequent visits
    - _Requirements: 6.1, 6.4, 8.5_

- [x] 8. Implement report dashboard

  - [x] 8.1 Create report page with authentication

    - Build /app/invites/[id]/report/page.tsx
    - Verify user session with NextAuth.js
    - Check invitation ownership
    - Return 403 for unauthorized access
    - _Requirements: 7.1, 7.2, 7.5_

  - [x] 8.2 Create report data API route

    - Implement GET /api/invites/[id]/report endpoint
    - Fetch invitation with interactions
    - Verify user ownership
    - Calculate time to acceptance
    - Return formatted report data
    - _Requirements: 7.2, 7.3, 7.4_

  - [x] 8.3 Build report UI components

    - Create StatsCard component for individual metrics
    - Display acceptance status, timestamp, and "No" attempts
    - Show time elapsed until acceptance
    - Display pending status if not yet accepted
    - Apply responsive design for mobile and desktop
    - _Requirements: 7.3, 7.4_

- [x] 9. Add responsive design and mobile optimization

  - Configure Tailwind breakpoints for mobile/desktop
  - Ensure all components are mobile-responsive
  - Test touch interactions on mobile devices
  - Optimize button animations for mobile performance
  - _Requirements: 4.1, 5.1_

- [x] 10. Implement error handling and validation

  - Add client-side form validation with error messages
  - Implement API error responses with proper status codes
  - Add try-catch blocks for database operations
  - Create error boundary components for React errors
  - Add loading states for async operations
  - _Requirements: 3.4, 7.5_

- [x] 11. Write integration tests for critical flows


  - Test invitation creation flow end-to-end
  - Test response interface interactions
  - Test authentication flows
  - Test report access with authorization
  - _Requirements: All_
