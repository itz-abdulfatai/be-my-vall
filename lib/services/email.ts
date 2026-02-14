import { Resend } from 'resend';

const resend = new Resend(process.env.EMAIL_API_KEY);
const fromEmail = process.env.EMAIL_FROM || 'noreply@yourdomain.com';

interface InvitationEmailParams {
  to: string;
  inviteLink: string;
  message: string;
  senderName: string;
}

interface AcceptanceEmailParams {
  to: string;
  inviteeName: string;
  senderName: string;
}

export async function sendInvitationEmail({
  to,
  inviteLink,
  message,
  senderName,
}: InvitationEmailParams): Promise<{ success: boolean; error?: string }> {
  try {
    await resend.emails.send({
      from: fromEmail,
      to,
      subject: "You've received a Valentine invitation! 💕",
      html: renderInvitationTemplate(inviteLink, message, senderName),
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send invitation email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function sendAcceptanceEmail({
  to,
  inviteeName,
  senderName,
}: AcceptanceEmailParams): Promise<{ success: boolean; error?: string }> {
  try {
    await resend.emails.send({
      from: fromEmail,
      to,
      subject: "Great news! Your Valentine invitation was accepted! 🎉",
      html: renderAcceptanceTemplate(inviteeName, senderName),
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send acceptance email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

function renderInvitationTemplate(
  inviteLink: string,
  message: string,
  senderName: string
): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Valentine Invitation</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #FFB6C1 0%, #FFF0F5 100%); padding: 30px; border-radius: 10px; text-align: center;">
          <h1 style="color: #FF1493; margin-bottom: 20px;">💕 You've Got a Valentine Invitation! 💕</h1>
          <p style="font-size: 18px; margin-bottom: 20px;">${senderName} has sent you a special Valentine's Day invitation!</p>
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="font-size: 16px; font-style: italic; color: #555;">"${message}"</p>
          </div>
          <a href="${inviteLink}" style="display: inline-block; background: #FF1493; color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-size: 18px; font-weight: bold; margin-top: 20px;">View Your Invitation</a>
          <p style="margin-top: 30px; font-size: 14px; color: #666;">Click the button above to respond to this special invitation!</p>
        </div>
        <p style="text-align: center; margin-top: 20px; font-size: 12px; color: #999;">
          This is an automated email from Be My Val. Please do not reply to this email.
        </p>
      </body>
    </html>
  `;
}

function renderAcceptanceTemplate(
  inviteeName: string,
  senderName: string
): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invitation Accepted!</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #FFB6C1 0%, #FFF0F5 100%); padding: 30px; border-radius: 10px; text-align: center;">
          <h1 style="color: #FF1493; margin-bottom: 20px;">🎉 Congratulations ${senderName}! 🎉</h1>
          <p style="font-size: 20px; margin-bottom: 20px; font-weight: bold;">Great news!</p>
          <div style="background: white; padding: 25px; border-radius: 8px; margin: 20px 0;">
            <p style="font-size: 18px; color: #FF1493; font-weight: bold;">${inviteeName} has accepted your Valentine invitation! 💕</p>
          </div>
          <p style="font-size: 16px; margin-top: 20px; color: #555;">Your special someone said YES! Time to celebrate! 🥳</p>
        </div>
        <p style="text-align: center; margin-top: 20px; font-size: 12px; color: #999;">
          This is an automated email from Be My Val. Please do not reply to this email.
        </p>
      </body>
    </html>
  `;
}
