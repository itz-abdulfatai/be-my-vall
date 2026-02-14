import { auth } from "@/lib/auth/auth"
import { prisma } from "@/lib/db/prisma"
import { NextResponse } from "next/server"
import { ErrorResponses } from "@/lib/utils/api-errors"
import { Prisma } from "@prisma/client"

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Validate invitation ID
    if (!params.id || typeof params.id !== 'string') {
      return ErrorResponses.badRequest('Invalid invitation ID');
    }

    // Verify user session
    const session = await auth()
    
    if (!session?.user) {
      return ErrorResponses.unauthorized('You must be logged in to view reports');
    }

    // Fetch invitation with interactions
    const invite = await prisma.invite.findUnique({
      where: { id: params.id },
      include: {
        interactions: {
          orderBy: { timestamp: "asc" }
        }
      }
    })

    if (!invite) {
      return ErrorResponses.notFound('Invitation', 'This invitation does not exist');
    }

    // Verify user ownership
    if (invite.userId !== session.user.id) {
      return ErrorResponses.forbidden('You do not have permission to view this report');
    }

    // Calculate time to acceptance
    let timeToAcceptance: number | null = null
    if (invite.accepted && invite.acceptedAt) {
      const createdTime = invite.createdAt.getTime()
      const acceptedTime = invite.acceptedAt.getTime()
      timeToAcceptance = acceptedTime - createdTime // milliseconds
    }

    // Format report data
    const reportData = {
      id: invite.id,
      inviteeName: invite.inviteeName,
      accepted: invite.accepted,
      acceptedAt: invite.acceptedAt,
      noAttempts: invite.noAttempts,
      timeToAcceptance,
      createdAt: invite.createdAt,
      interactions: invite.interactions.map(interaction => ({
        id: interaction.id,
        type: interaction.type,
        timestamp: interaction.timestamp
      }))
    }

    return NextResponse.json(reportData)
  } catch (error) {
    console.error("Error fetching report:", error)
    
    // Handle Prisma-specific errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return ErrorResponses.internalError('Database error occurred', {
        code: error.code
      });
    }

    return ErrorResponses.internalError('Failed to fetch report data');
  }
}
