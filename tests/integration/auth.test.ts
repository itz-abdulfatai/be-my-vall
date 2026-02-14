import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST as signupHandler } from '@/app/api/auth/signup/route'
import { prisma } from '@/lib/db/prisma'
import bcrypt from 'bcryptjs'

// Mock Prisma
vi.mock('@/lib/db/prisma', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}))

describe('Authentication Flow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Signup', () => {
    it('should create a new user with valid credentials', async () => {
      const mockUser = {
        id: 'test-user-id',
        email: 'test@example.com',
        name: 'Test User',
        gender: 'male',
        password: 'hashed-password',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      vi.mocked(prisma.user.findUnique).mockResolvedValue(null)
      vi.mocked(prisma.user.create).mockResolvedValue(mockUser)

      const request = new Request('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123',
          name: 'Test User',
          gender: 'male',
        }),
      })

      const response = await signupHandler(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.user.email).toBe('test@example.com')
      expect(prisma.user.create).toHaveBeenCalled()
    })

    it('should reject signup with existing email', async () => {
      const existingUser = {
        id: 'existing-user-id',
        email: 'existing@example.com',
        name: 'Existing User',
        gender: 'female',
        password: 'hashed-password',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      vi.mocked(prisma.user.findUnique).mockResolvedValue(existingUser)

      const request = new Request('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'existing@example.com',
          password: 'password123',
          name: 'Test User',
          gender: 'male',
        }),
      })

      const response = await signupHandler(request)
      const data = await response.json()

      expect(response.status).toBe(409)
      expect(data.message).toContain('email')
    })

    it('should reject signup with missing required fields', async () => {
      const request = new Request('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test@example.com',
          // Missing password, name, and gender
        }),
      })

      const response = await signupHandler(request)
      const data = await response.json()

      expect(response.status).toBe(422)
      expect(data.message).toContain('required')
    })
  })
})
