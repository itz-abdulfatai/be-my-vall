import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST as interactHandler } from '@/app/api/invites/[id]/interact/route'
import { POST as acceptHandler } from '@/app/api/invites/[id]/accept/route'
import { prisma } from '@/lib/db/prisma'

// Mock dependencies
vi.mock('@/lib/db/prisma', () => ({
  prisma: {
    invite: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    interaction: {
      create: vi.fn(),
    },
    $transaction: vi.fn(),
  },
}))

vi.mock('@/lib/services/email', () => ({
  sendAcceptanceEmail: vi.fn().mockResolvedValue(undefined),
}))

describe('Response Interface Interactions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('No Button Interactions', () => {
    it('should track desktop hover interaction', async () => {
      const mockInvite = {
        id: 'invite-123',
        userId: 'user-123',
        inviteeName: 'Jane Doe',
        accepted: false,
        noAttempts: 0,
      }

      const mockInteraction = {
        id: 'interaction-123',
        inviteId: 'invite-123',
        type: 'no_hover',
        timestamp: new Date(),
      }

      const updatedInvite = {
        ...mockInvite,
        noAttempts: 1,
      }

      vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)
      vi.mocked(prisma.$transaction).mockResolvedValue([mockInteraction, updatedInvite] as any)

      const request = new Request('http://localhost:3000/api/invites/invite-123/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'no_hover' }),
      })

      const response = await interactHandler(request, { params: { id: 'invite-123' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.noAttempts).toBe(1)
    })

    it('should track mobile tap interaction', async () => {
      const mockInvite = {
        id: 'invite-456',
        userId: 'user-123',
        inviteeName: 'John Doe',
        accepted: false,
        noAttempts: 2,
      }

      const mockInteraction = {
        id: 'interaction-456',
        inviteId: 'invite-456',
        type: 'no_tap',
        timestamp: new Date(),
      }

      const updatedInvite = {
        ...mockInvite,
        noAttempts: 3,
      }

      vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)
      vi.mocked(prisma.$transaction).mockResolvedValue([mockInteraction, updatedInvite] as any)

      const request = new Request('http://localhost:3000/api/invites/invite-456/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'no_tap' }),
      })

      const response = await interactHandler(request, { params: { id: 'invite-456' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.noAttempts).toBe(3)
    })

    it('should not track interactions for accepted invitations', async () => {
      const mockInvite = {
        id: 'invite-789',
        userId: 'user-123',
        inviteeName: 'Jane Doe',
        accepted: true,
        acceptedAt: new Date(),
        noAttempts: 5,
      }

      vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

      const request = new Request('http://localhost:3000/api/invites/invite-789/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'no_hover' }),
      })

      const response = await interactHandler(request, { params: { id: 'invite-789' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.message).toBe('Invitation already accepted')
      expect(prisma.$transaction).not.toHaveBeenCalled()
    })
  })

  describe('Yes Button Acceptance', () => {
    it('should accept invitation and record timestamp', async () => {
      const mockInvite = {
        id: 'invite-123',
        userId: 'user-123',
        inviteeName: 'Jane Doe',
        accepted: false,
        noAttempts: 3,
        user: {
          email: 'user@example.com',
          name: 'Test User',
        },
      }

      const acceptedInvite = {
        ...mockInvite,
        accepted: true,
        acceptedAt: new Date(),
      }

      vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)
      vi.mocked(prisma.invite.update).mockResolvedValue(acceptedInvite as any)

      const request = new Request('http://localhost:3000/api/invites/invite-123/accept', {
        method: 'POST',
      })

      const response = await acceptHandler(request, { params: { id: 'invite-123' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(prisma.invite.update).toHaveBeenCalledWith({
        where: { id: 'invite-123' },
        data: {
          accepted: true,
          acceptedAt: expect.any(Date),
        },
      })
    })

    it('should not accept already accepted invitation', async () => {
      const mockInvite = {
        id: 'invite-456',
        userId: 'user-123',
        inviteeName: 'John Doe',
        accepted: true,
        acceptedAt: new Date(),
        noAttempts: 5,
      }

      vi.mocked(prisma.invite.findUnique).mockResolvedValue(mockInvite as any)

      const request = new Request('http://localhost:3000/api/invites/invite-456/accept', {
        method: 'POST',
      })

      const response = await acceptHandler(request, { params: { id: 'invite-456' } })

      expect(response.status).toBe(409)
      expect(prisma.invite.update).not.toHaveBeenCalled()
    })

    it('should return 404 for non-existent invitation', async () => {
      vi.mocked(prisma.invite.findUnique).mockResolvedValue(null)

      const request = new Request('http://localhost:3000/api/invites/non-existent/accept', {
        method: 'POST',
      })

      const response = await acceptHandler(request, { params: { id: 'non-existent' } })

      expect(response.status).toBe(404)
    })
  })
})
