import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { ErrorResponses } from '@/lib/utils/api-errors';
import { Prisma } from '@prisma/client';

const VALID_INTERACTION_TYPES = ['no_hover', 'no_tap'] as const;
type InteractionType = typeof VALID_INTERACTION_TYPES[number];

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Validate invitation ID
    if (!params.id || typeof params.id !== 'string') {
      return ErrorResponses.badRequest('Invalid invitation ID');
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return ErrorResponses.badRequest('Invalid JSON in request body');
    }

    const { type } = body;

    if (!type || !VALID_INTERACTION_TYPES.includes(type as InteractionType)) {
      return ErrorResponses.validationError(
        'Invalid interaction type',
        { validTypes: VALID_INTERACTION_TYPES }
      );
    }

    // Check if invite exists
    const invite = await prisma.invite.findUnique({
      where: { id: params.id },
      select: { id: true, accepted: true }
    });

    if (!invite) {
      return ErrorResponses.notFound('Invitation', 'This invitation does not exist');
    }

    // Don't track interactions for already accepted invitations
    if (invite.accepted) {
      return NextResponse.json({
        success: true,
        noAttempts: 0,
        message: 'Invitation already accepted'
      });
    }

    // Create interaction record and increment noAttempts
    const [, updatedInvite] = await prisma.$transaction([
      prisma.interaction.create({
        data: {
          inviteId: params.id,
          type,
        },
      }),
      prisma.invite.update({
        where: { id: params.id },
        data: {
          noAttempts: {
            increment: 1,
          },
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      noAttempts: updatedInvite.noAttempts,
    });
  } catch (error) {
    console.error('Error tracking interaction:', error);
    
    // Handle Prisma-specific errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return ErrorResponses.notFound('Invitation', 'This invitation no longer exists');
      }
      return ErrorResponses.internalError('Database error occurred', {
        code: error.code
      });
    }

    return ErrorResponses.internalError('Failed to track interaction');
  }
}
