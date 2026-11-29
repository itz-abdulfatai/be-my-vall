import '@testing-library/jest-dom'
import { beforeAll, afterAll, afterEach } from 'vitest'

// Mock environment variables
beforeAll(() => {
  process.env.NEXTAUTH_SECRET = 'IqIzNm294zTIZH9255WfKrTi1q1P4ippVD1vVbSPh9s'
  process.env.NEXTAUTH_URL = 'http://localhost:3000'
  process.env.DATABASE_URL = 'prisma+postgres://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza181YWFDd25kUGtCZ1o2cnE4bzVzOEwiLCJhcGlfa2V5IjoiMDFLSEMwMkU1Sk05SkVDN0dZOFdOSkJDMDUiLCJ0ZW5hbnRfaWQiOiJlNWUwZmJiZGVkNTVjZDI0OTY4YmVhYzc2MWFiNjljZjVkZjUxNDRjZWM2M2MwOTk3OWEwODA4NzdhNmM5NTJhIiwiaW50ZXJuYWxfc2VjcmV0IjoiOTk5YzYzOTktYjMxZi00ZWEwLTg0OGMtY2QyNTY2OTkwZWQyIn0.GqMUxax206Q_LMkobTBx-SU7n_JprhTPCinc1thMsls'
})

afterEach(() => {
  // Clean up after each test
})

afterAll(() => {
  // Final cleanup
})
