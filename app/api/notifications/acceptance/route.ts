import { NextRequest, NextResponse } from 'next/server';
import { sendAcceptanceEmail } from '@/lib/services/email';
import { sendWhatsAppAcceptance } from '@/lib/services/whatsapp';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, whatsapp, inviteeName, senderName } = body;

    // Validate required fields
    if (!inviteeName || !senderName) {
      return NextResponse.json(
        { error: 'Missing required fields: inviteeName or senderName' },
        { status: 400 }
      );
    }

    if (!email && !whatsapp) {
      return NextResponse.json(
        { error: 'At least one contact method (email or whatsapp) is required' },
        { status: 400 }
      );
    }

    const results: {
      email?: { success: boolean; error?: string };
      whatsapp?: { success: boolean; error?: string };
    } = {};

    // Send email notification if email is provided
    if (email) {
      try {
        const emailResult = await sendAcceptanceEmail({
          to: email,
          inviteeName,
          senderName,
        });
        results.email = emailResult;

        if (!emailResult.success) {
          console.error('Acceptance email delivery failed:', emailResult.error);
        }
      } catch (error) {
        console.error('Acceptance email service error:', error);
        results.email = {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }

    // Send WhatsApp notification if whatsapp number is provided
    if (whatsapp) {
      try {
        const whatsappResult = await sendWhatsAppAcceptance({
          to: whatsapp,
          inviteeName,
          senderName,
        });
        results.whatsapp = whatsappResult;

        if (!whatsappResult.success) {
          console.error('Acceptance WhatsApp delivery failed:', whatsappResult.error);
        }
      } catch (error) {
        console.error('Acceptance WhatsApp service error:', error);
        results.whatsapp = {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }

    // Return success even if some notifications failed (non-blocking)
    return NextResponse.json({
      success: true,
      results,
      message: 'Acceptance notification processing completed',
    });
  } catch (error) {
    console.error('Acceptance notification API error:', error);
    
    // Even on error, return success to ensure non-blocking behavior
    return NextResponse.json({
      success: true,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Acceptance notification processing encountered an error',
    });
  }
}
