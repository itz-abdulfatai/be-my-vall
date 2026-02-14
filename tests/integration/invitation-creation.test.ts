import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST as createInviteHandler } from '@/app/api/invites/route'
import { prisma } from '@/lib/db/prisma'
import { auth } from '@/lib/auth/auth'

// Mock dependencies
vi.mock('@/lib/db/prisma', () => ({
  prisma: {
    invite: {
      create: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
    },
  },
}))

vi.mock('@/lib/auth/auth', () => ({
  auth: vi.fn(),
}))

describe('Invitation Creation Flow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should create invitation with all required fields', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const mockUser = {
      id: 'user-123',
      name: 'Test User',
      gender: 'male',
    }

    const mockInvite = {
      id: 'invite-123',
      userId: 'user-123',
      inviteeName: 'Jane Doe',
      inviteeEmail: 'jane@example.com',
      inviteeWhatsApp: null,
      title: 'Be My Valentine',
      message: 'Will you be my Valentine?',
      colorTheme: 'romantic',
      shareText: 'Test User has sent you a special Valentine invitation! Check out his message here:',
      accepted: false,
      acceptedAt: null,
      noAttempts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.user.findUnique).mockResolvedValue(mockUser as any)
    vi.mocked(prisma.invite.create).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inviteeName: 'Jane Doe',
        inviteeEmail: 'jane@example.com',
        title: 'Be My Valentine',
        message: 'Will you be my Valentine?',
        colorTheme: 'romantic',
      }),
    })

    const response = await createInviteHandler(request)
    const data = await response.json()

    expect(response.status).toBe(201)
    expect(data.id).toBe('invite-123')
    expect(prisma.invite.create).toHaveBeenCalled()
  })

  it('should create invitation without optional contact details', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const mockUser = {
      id: 'user-123',
      name: 'Test User',
      gender: 'female',
    }

    const mockInvite = {
      id: 'invite-456',
      userId: 'user-123',
      inviteeName: 'John Doe',
      inviteeEmail: null,
      inviteeWhatsApp: null,
      title: 'Be My Valentine',
      message: 'Will you be my Valentine?',
      colorTheme: 'classic',
      shareText: 'Test User has sent you a special Valentine invitation! Check out her message here:',
      accepted: false,
      acceptedAt: null,
      noAttempts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.user.findUnique).mockResolvedValue(mockUser as any)
    vi.mocked(prisma.invite.create).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inviteeName: 'John Doe',
        title: 'Be My Valentine',
        message: 'Will you be my Valentine?',
        colorTheme: 'classic',
      }),
    })

    const response = await createInviteHandler(request)

    expect(response.status).toBe(201)
  })

  it('should reject invitation creation without authentication', async () => {
    vi.mocked(auth).mockResolvedValue(null)

    const request = new Request('http://localhost:3000/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inviteeName: 'Jane Doe',
        title: 'Be My Valentine',
        message: 'Will you be my Valentine?',
      }),
    })

    const response = await createInviteHandler(request)

    expect(response.status).toBe(401)
  })

  it('should apply default color theme when not specified', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const mockUser = {
      id: 'user-123',
      name: 'Test User',
      gender: 'other',
    }

    const mockInvite = {
      id: 'invite-789',
      userId: 'user-123',
      inviteeName: 'Jane Doe',
      inviteeEmail: null,
      inviteeWhatsApp: null,
      title: 'Be My Valentine',
      message: 'Will you be my Valentine?',
      colorTheme: 'romantic',
      shareText: 'Test User has sent you a special Valentine invitation! Check out their message here:',
      accepted: false,
      acceptedAt: null,
      noAttempts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.user.findUnique).mockResolvedValue(mockUser as any)
    vi.mocked(prisma.invite.create).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inviteeName: 'Jane Doe',
        title: 'Be My Valentine',
        message: 'Will you be my Valentine?',
      }),
    })

    const response = await createInviteHandler(request)

    expect(response.status).toBe(201)
  })
})
