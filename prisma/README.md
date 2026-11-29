# Database Setup Guide

## Prerequisites

1. PostgreSQL server running locally or remotely
2. Database connection string configured in `.env` file

## Initial Setup

### 1. Configure Database URL

Update the `DATABASE_URL` in your `.env` file:

```env
prisma+postgres://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza181YWFDd25kUGtCZ1o2cnE4bzVzOEwiLCJhcGlfa2V5IjoiMDFLSEMwMkU1Sk05SkVDN0dZOFdOSkJDMDUiLCJ0ZW5hbnRfaWQiOiJlNWUwZmJiZGVkNTVjZDI0OTY4YmVhYzc2MWFiNjljZjVkZjUxNDRjZWM2M2MwOTk3OWEwODA4NzdhNmM5NTJhIiwiaW50ZXJuYWxfc2VjcmV0IjoiOTk5YzYzOTktYjMxZi00ZWEwLTg0OGMtY2QyNTY2OTkwZWQyIn0.GqMUxax206Q_LMkobTBx-SU7n_JprhTPCinc1thMsls"
```

### 2. Apply Migrations

Once your PostgreSQL server is running, apply the migrations:

```bash
pnpm db:migrate
```

This will create the following tables:
- `User` - Stores user accounts with authentication details
- `Invite` - Stores Valentine invitations with customization options
- `Interaction` - Tracks user interactions with the "No" button

### 3. Generate Prisma Client

The Prisma client is already generated, but if you need to regenerate it:

```bash
pnpm db:generate
```

## Available Scripts

- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:push` - Push schema changes to database (development)
- `pnpm db:migrate` - Create and apply migrations
- `pnpm db:studio` - Open Prisma Studio to view/edit data

## Schema Overview

### User Model
- Stores authenticated users who create invitations
- Fields: email, password (hashed), name, gender

### Invite Model
- Stores Valentine invitations with customization
- Fields: invitee details, message, color theme, acceptance status
- Relations: belongs to User, has many Interactions

### Interaction Model
- Tracks "No" button interactions (hover/tap events)
- Fields: type (no_hover, no_tap, yes_click), timestamp
- Relations: belongs to Invite

## Notes

- The migration files are version-controlled and ready to apply
- When the database is available, run `pnpm db:migrate` to create all tables
- The Prisma client is generated in `node_modules/@prisma/client`
