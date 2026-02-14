import { NextRequest, NextResponse } from 'next/server';
import { sendInvitationEmail } from '@/lib/services/email';
import { sendWhatsAppInvitation } from '@/lib/services/whatsapp';
import { ErrorResponses, validateRequiredFields, isValidEmail, isValidPhone } from '@/lib/utils/api-errors';

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return ErrorResponses.badRequest('Invalid JSON in request body');
    }

    const { email, whatsapp, inviteLink, message, senderName } = body;

    // Validate required fields
    const validation = validateRequiredFields(
      { inviteLink, message, senderName },
      ['inviteLink', 'message', 'senderName']
    );

    if (!validation.isValid) {
      return ErrorResponses.validationError(
        'Missing required fields',
        { missing: validation.missing }
      );
    }

    // Validate at least one contact method is provided
    if (!email && !whatsapp) {
      return ErrorResponses.validationError(
        'At least one contact method (email or whatsapp) is required'
      );
    }

    // Validate email format if provided
    if (email && !isValidEmail(email)) {
      return ErrorResponses.validationError('Invalid email address format');
    }

    // Validate phone format if provided
    if (whatsapp && !isValidPhone(whatsapp)) {
      return ErrorResponses.validationError('Invalid phone number format');
    }

    const results: {
      email?: { success: boolean; error?: string };
      whatsapp?: { success: boolean; error?: string };
    } = {};

    // Send email notification if email is provided
    if (email) {
      try {
        const emailResult = await sendInvitationEmail({
          to: email,
          inviteLink,
          message,
          senderName,
        });
        results.email = emailResult;

        if (!emailResult.success) {
          console.error('Email delivery failed:', emailResult.error);
        }
      } catch (error) {
        console.error('Email service error:', error);
        results.email = {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }

    // Send WhatsApp notification if whatsapp number is provided
    if (whatsapp) {
      try {
        const whatsappResult = await sendWhatsAppInvitation({
          to: whatsapp,
          inviteLink,
          message,
          senderName,
        });
        results.whatsapp = whatsappResult;

        if (!whatsappResult.success) {
          console.error('WhatsApp delivery failed:', whatsappResult.error);
        }
      } catch (error) {
        console.error('WhatsApp service error:', error);
        results.whatsapp = {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }

    // Return success even if some notifications failed (non-blocking)
    // The invitation was created successfully, notification failures shouldn't block the flow
    return NextResponse.json({
      success: true,
      results,
      message: 'Notification processing completed',
    });
  } catch (error) {
    console.error('Notification API error:', error);
    
    // Even on error, return success to ensure non-blocking behavior
    return NextResponse.json({
      success: true,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Notification processing encountered an error but invitation was created',
    });
  }
}
