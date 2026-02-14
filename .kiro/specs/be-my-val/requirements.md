# Requirements Document

## Introduction

Be My Val is a Next.js web application that enables users to create and send playful Valentine's Day invitations. The system allows users to sign up, create personalized invitation links with customizable messages and color themes, and track responses through an interactive interface where the "No" option playfully evades selection while the "Yes" option becomes increasingly prominent.

## Glossary

- **User**: An authenticated person who creates Valentine invitations
- **Invitee**: The recipient of a Valentine invitation (may be anonymous or identified by contact details)
- **Invitation System**: The core application that manages invitation creation, delivery, and response tracking
- **Response Interface**: The interactive page where invitees respond to invitations
- **Report Dashboard**: The authenticated view showing invitation statistics and acceptance status
- **Contact Service**: The subsystem responsible for sending invitations via email or WhatsApp
- **Authentication System**: The subsystem managing user registration and login
- **Color Theme**: A predefined set of colors applied to invitation and response pages

## Requirements

### Requirement 1

**User Story:** As a visitor, I want to sign up for a free account, so that I can create and manage Valentine invitations.

#### Acceptance Criteria

1. THE Authentication System SHALL provide a registration form accepting email and password and google signin
2. THE Authentication System SHALL create a user account with gender information and name for message personalization
3. WHEN registration is successful, THE Authentication System SHALL authenticate the user and grant access to invitation creation features
4. THE Authentication System SHALL provide a login mechanism for returning users

### Requirement 2

**User Story:** As a user, I want to create a Valentine invitation with customizable messages, color themes, and optional recipient contact details, so that I can send personalized invitations.

#### Acceptance Criteria

1. THE Invitation System SHALL provide a form accepting invitee name, optional email address, and optional WhatsApp number
2. THE Invitation System SHALL allow users to select predefined love messages or enter custom text
3. THE Invitation System SHALL provide 5 color theme options for invitation customization
4. THE Invitation System SHALL apply pink and white shades as the default color theme
5. THE Invitation System SHALL generate a unique invitation identifier and URL path in the format "/invite/{id}"
6. WHEN an invitation is created, THE Invitation System SHALL display a success page containing the shareable invitation link
7. THE Invitation System SHALL generate dynamic invitation text incorporating the user's name, selected gender pronoun, and invitation link

### Requirement 3

**User Story:** As a user, I want the system to automatically send my invitation via email or WhatsApp when I provide contact details, so that my invitee receives the invitation directly.

#### Acceptance Criteria

1. WHERE the user provides an email address, THE Contact Service SHALL send the invitation link and personalized text via email
2. WHERE the user provides a WhatsApp number, THE Contact Service SHALL send the invitation link and personalized text via WhatsApp
3. THE Contact Service SHALL complete delivery within 60 seconds of invitation creation
4. IF delivery fails, THEN THE Invitation System SHALL log the error and still provide the shareable link to the user

### Requirement 4

**User Story:** As an invitee viewing the invitation on desktop, I want the "No" button to move away when my mouse approaches it, so that the experience is playful and engaging.

#### Acceptance Criteria

1. WHEN the invitee's mouse cursor is within 100 pixels of the "No" button, THE Response Interface SHALL smoothly animate the button to a random position at least 100 pixels away
2. THE Response Interface SHALL disable click interactions on the "No" button
3. THE Response Interface SHALL track each evasion event and increment a counter in the database
4. WHEN an evasion event occurs, THE Response Interface SHALL increase the "Yes" button size by a defined increment

### Requirement 5

**User Story:** As an invitee viewing the invitation on mobile, I want the "No" button to move away when I tap it, so that the experience is playful and consistent across devices.

#### Acceptance Criteria

1. WHEN the invitee taps the "No" button, THE Response Interface SHALL smoothly animate the button to a random position
2. THE Response Interface SHALL prevent the tap from registering as a valid selection
3. THE Response Interface SHALL track each tap attempt and increment a counter in the database
4. WHEN a tap attempt occurs, THE Response Interface SHALL increase the "Yes" button size by a defined increment

### Requirement 6

**User Story:** As an invitee, I want to accept the invitation by clicking "Yes", so that my response is recorded and the user is notified.

#### Acceptance Criteria

1. WHEN the invitee clicks the "Yes" button, THE Response Interface SHALL display a congratulatory message with thank you text
2. THE Invitation System SHALL record the acceptance timestamp in the database
3. THE Invitation System SHALL mark the invitation as accepted with no option to revert
4. WHEN an invitation is accepted, THE Response Interface SHALL display only the thank you message on subsequent visits
5. WHERE the user provided contact details, THE Contact Service SHALL send a congratulations notification to the user within 60 seconds

### Requirement 7

**User Story:** As a user, I want to view a detailed report of my invitation's performance, so that I can see if it was accepted and how the invitee interacted with it.

#### Acceptance Criteria

1. THE Report Dashboard SHALL be accessible at the URL path "/invites/{id}/report"
2. THE Report Dashboard SHALL verify that the authenticated user has ownership of the requested invitation
3. THE Report Dashboard SHALL display acceptance status, acceptance timestamp, total "No" button evasion attempts, and time elapsed until acceptance
4. IF the invitation has not been accepted, THEN THE Report Dashboard SHALL display pending status with current interaction statistics
5. THE Report Dashboard SHALL deny access to users who do not own the invitation

### Requirement 8

**User Story:** As an invitee, I want to see the personalized title and love messages in my chosen color theme when I open the invitation link, so that I understand the invitation context.

#### Acceptance Criteria

1. WHEN an invitee accesses "/invite/{id}", THE Response Interface SHALL retrieve and display the invitation title
2. THE Response Interface SHALL display the love messages selected or entered by the user
3. THE Response Interface SHALL apply the color theme selected by the user during invitation creation
4. THE Response Interface SHALL present the "Yes" and "No" response options
5. IF the invitation has already been accepted, THEN THE Response Interface SHALL display only the thank you message with the selected color theme

### Requirement 9

**User Story:** As a user, I want to copy the invitation link and customizable text from the success page, so that I can share it through any communication channel.

#### Acceptance Criteria

1. WHEN invitation creation succeeds, THE Invitation System SHALL display a success page with the complete invitation link
2. THE Invitation System SHALL provide copyable text containing the user's name, gender-appropriate pronoun, and invitation link
3. THE Invitation System SHALL allow users to select from predefined text templates or view their custom text
4. THE Invitation System SHALL provide a copy-to-clipboard function for the invitation text and link
5. THE Invitation System SHALL apply the selected color theme to the success page
