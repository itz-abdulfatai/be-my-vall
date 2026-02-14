import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';

// Initialize Twilio client only if credentials are available
const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

interface WhatsAppInvitationParams {
  to: string;
  inviteLink: string;
  message: string;
  senderName: string;
}

interface WhatsAppAcceptanceParams {
  to: string;
  inviteeName: string;
  senderName: string;
}

export async function sendWhatsAppInvitation({
  to,
  inviteLink,
  message,
  senderName,
}: WhatsAppInvitationParams): Promise<{ success: boolean; error?: string }> {
  if (!client) {
    console.error('Twilio client not initialized. Check environment variables.');
    return {
      success: false,
      error: 'WhatsApp service not configured',
    };
  }

  try {
    // Format phone number to include whatsapp: prefix if not already present
    const formattedTo = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`;

    const messageBody = formatInvitationMessage(inviteLink, message, senderName);

    await client.messages.create({
      from: whatsappNumber,
      to: formattedTo,
      body: messageBody,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send WhatsApp invitation:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function sendWhatsAppAcceptance({
  to,
  inviteeName,
  senderName,
}: WhatsAppAcceptanceParams): Promise<{ success: boolean; error?: string }> {
  if (!client) {
    console.error('Twilio client not initialized. Check environment variables.');
    return {
      success: false,
      error: 'WhatsApp service not configured',
    };
  }

  try {
    // Format phone number to include whatsapp: prefix if not already present
    const formattedTo = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`;

    const messageBody = formatAcceptanceMessage(inviteeName, senderName);

    await client.messages.create({
      from: whatsappNumber,
      to: formattedTo,
      body: messageBody,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send WhatsApp acceptance notification:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

function formatInvitationMessage(
  inviteLink: string,
  message: string,
  senderName: string
): string {
  return `💕 *You've Got a Valentine Invitation!* 💕

${senderName} has sent you a special Valentine's Day invitation!

"${message}"

Click here to respond:
${inviteLink}

Don't keep them waiting! 😊`;
}

function formatAcceptanceMessage(
  inviteeName: string,
  senderName: string
): string {
  return `🎉 *Congratulations ${senderName}!* 🎉

Great news! ${inviteeName} has accepted your Valentine invitation! 💕

Your special someone said YES! Time to celebrate! 🥳`;
}
