import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { sendAcceptanceEmail } from '@/lib/services/email';
import { ErrorResponses } from '@/lib/utils/api-errors';
import { Prisma } from '@prisma/client';

export async function POST(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Validate invitation ID
    if (!params.id || typeof params.id !== 'string') {
      return ErrorResponses.badRequest('Invalid invitation ID');
    }

    // Check if invite exists
    const invite = await prisma.invite.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    });

    if (!invite) {
      return ErrorResponses.notFound('Invitation', 'This invitation does not exist');
    }

    // Check if already accepted
    if (invite.accepted) {
      return ErrorResponses.conflict('This invitation has already been accepted');
    }

    // Update invitation to accepted
    const updatedInvite = await prisma.invite.update({
      where: { id: params.id },
      data: {
        accepted: true,
        acceptedAt: new Date(),
      },
    });

    // Send acceptance notification to user (non-blocking)
    sendAcceptanceEmail({
      to: invite.user.email,
      senderName: invite.user.name,
      inviteeName: invite.inviteeName,
    }).catch((error) => {
      console.error('Failed to send acceptance email:', error);
    });

    return NextResponse.json({
      success: true,
      acceptedAt: updatedInvite.acceptedAt,
    });
  } catch (error) {
    console.error('Error accepting invitation:', error);
    
    // Handle Prisma-specific errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return ErrorResponses.notFound('Invitation', 'This invitation no longer exists');
      }
      return ErrorResponses.internalError('Database error occurred', {
        code: error.code
      });
    }

    return ErrorResponses.internalError('Failed to accept invitation');
  }
}
