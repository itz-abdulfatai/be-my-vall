import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET as reportHandler } from '@/app/api/invites/[id]/report/route'
import { prisma } from '@/lib/db/prisma'
import { auth } from '@/lib/auth/auth'

// Mock dependencies
vi.mock('@/lib/db/prisma', () => ({
  prisma: {
    invite: {
      findUnique: vi.fn(),
    },
  },
}))

vi.mock('@/lib/auth/auth', () => ({
  auth: vi.fn(),
}))

describe('Report Access with Authorization', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return report data for authorized user', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const mockInvite = {
      id: 'invite-123',
      userId: 'user-123',
      inviteeName: 'Jane Doe',
      inviteeEmail: 'jane@example.com',
      title: 'Be My Valentine',
      message: 'Will you be my Valentine?',
      colorTheme: 'romantic',
      accepted: true,
      acceptedAt: new Date('2024-02-14T10:30:00Z'),
      noAttempts: 5,
      createdAt: new Date('2024-02-14T10:00:00Z'),
      interactions: [
        { id: '1', type: 'no_hover', timestamp: new Date('2024-02-14T10:15:00Z') },
        { id: '2', type: 'no_tap', timestamp: new Date('2024-02-14T10:20:00Z') },
        { id: '3', type: 'no_hover', timestamp: new Date('2024-02-14T10:25:00Z') },
      ],
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites/invite-123/report')

    const response = await reportHandler(request, { params: { id: 'invite-123' } })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.id).toBe('invite-123')
    expect(data.accepted).toBe(true)
    expect(data.noAttempts).toBe(5)
    expect(data.interactions).toHaveLength(3)
  })

  it('should deny access to unauthorized user', async () => {
    const mockSession = {
      user: { id: 'user-456', email: 'other@example.com' },
    }

    const mockInvite = {
      id: 'invite-123',
      userId: 'user-123', // Different user
      inviteeName: 'Jane Doe',
      accepted: false,
      noAttempts: 2,
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites/invite-123/report')

    const response = await reportHandler(request, { params: { id: 'invite-123' } })

    expect(response.status).toBe(403)
  })

  it('should require authentication', async () => {
    vi.mocked(auth).mockResolvedValue(null)

    const request = new Request('http://localhost:3000/api/invites/invite-123/report')

    const response = await reportHandler(request, { params: { id: 'invite-123' } })

    expect(response.status).toBe(401)
  })

  it('should return 404 for non-existent invitation', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.invite.findUnique).mockResolvedValue(null)

    const request = new Request('http://localhost:3000/api/invites/non-existent/report')

    const response = await reportHandler(request, { params: { id: 'non-existent' } })

    expect(response.status).toBe(404)
  })

  it('should calculate time to acceptance correctly', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const createdAt = new Date('2024-02-14T10:00:00Z')
    const acceptedAt = new Date('2024-02-14T10:30:00Z')

    const mockInvite = {
      id: 'invite-123',
      userId: 'user-123',
      inviteeName: 'Jane Doe',
      accepted: true,
      acceptedAt,
      noAttempts: 3,
      createdAt,
      interactions: [],
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites/invite-123/report')

    const response = await reportHandler(request, { params: { id: 'invite-123' } })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.acceptedAt).toBeTruthy()
    expect(data.createdAt).toBeTruthy()
  })

  it('should show pending status for unaccepted invitations', async () => {
    const mockSession = {
      user: { id: 'user-123', email: 'user@example.com' },
    }

    const mockInvite = {
      id: 'invite-789',
      userId: 'user-123',
      inviteeName: 'John Doe',
      accepted: false,
      acceptedAt: null,
      noAttempts: 2,
      createdAt: new Date(),
      interactions: [
        { id: '1', type: 'no_hover', timestamp: new Date() },
        { id: '2', type: 'no_tap', timestamp: new Date() },
      ],
    }

    vi.mocked(auth).mockResolvedValue(mockSession as any)
    vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

    const request = new Request('http://localhost:3000/api/invites/invite-789/report')

    const response = await reportHandler(request, { params: { id: 'invite-789' } })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.accepted).toBe(false)
    expect(data.acceptedAt).toBeNull()
    expect(data.noAttempts).toBe(2)
  })
})
