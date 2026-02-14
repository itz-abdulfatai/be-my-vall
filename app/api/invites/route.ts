import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { prisma } from '@/lib/db/prisma';
import { ErrorResponses, validateRequiredFields, isValidEmail, isValidPhone } from '@/lib/utils/api-errors';
import { Prisma } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return ErrorResponses.unauthorized('You must be logged in to create invitations');
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return ErrorResponses.badRequest('Invalid JSON in request body');
    }

    const {
      inviteeName,
      inviteeEmail,
      inviteeWhatsApp,
      title,
      message,
      colorTheme
    } = body;

    // Validate required fields
    const validation = validateRequiredFields(
      { inviteeName, title, message },
      ['inviteeName', 'title', 'message']
    );

    if (!validation.isValid) {
      return ErrorResponses.validationError(
        'Missing required fields',
        { missing: validation.missing }
      );
    }

    // Validate email format if provided
    if (inviteeEmail && !isValidEmail(inviteeEmail)) {
      return ErrorResponses.validationError('Invalid email address format');
    }

    // Validate phone format if provided
    if (inviteeWhatsApp && !isValidPhone(inviteeWhatsApp)) {
      return ErrorResponses.validationError('Invalid phone number format');
    }

    // Get user data for share text generation
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { name: true, gender: true }
    });

    if (!user) {
      return ErrorResponses.notFound('User', 'Your user account was not found');
    }

    // Generate pronoun based on gender
    const pronoun = user.gender === 'male' ? 'his' : user.gender === 'female' ? 'her' : 'their';
    
    // Generate share text
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const shareText = `${user.name} has sent you a special Valentine invitation! Check out ${pronoun} message here:`;

    // Create invitation in database
    const invite = await prisma.invite.create({
      data: {
        userId: session.user.id,
        inviteeName: inviteeName.trim(),
        inviteeEmail: inviteeEmail?.trim() || null,
        inviteeWhatsApp: inviteeWhatsApp?.trim() || null,
        title: title.trim(),
        message: message.trim(),
        colorTheme: colorTheme || 'romantic',
        shareText
      }
    });

    // Generate shareable link
    const inviteLink = `${baseUrl}/invite/${invite.id}`;

    return NextResponse.json({
      id: invite.id,
      inviteLink,
      shareText,
      createdAt: invite.createdAt
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating invitation:', error);
    
    // Handle Prisma-specific errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return ErrorResponses.internalError('Database error occurred', {
        code: error.code
      });
    }

    return ErrorResponses.internalError('Failed to create invitation');
  }
}
