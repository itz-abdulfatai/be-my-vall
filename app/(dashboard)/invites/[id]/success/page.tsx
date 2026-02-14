import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import SuccessPageClient from '@/components/invitation/SuccessPageClient';

interface SuccessPageProps {
  params: {
    id: string;
  };
}

export default async function SuccessPage({ params }: SuccessPageProps) {
  const session = await auth();
  
  if (!session?.user) {
    redirect('/login');
  }

  // Fetch invitation data
  const invite = await prisma.invite.findUnique({
    where: { id: params.id },
    include: {
      user: {
        select: {
          name: true,
          gender: true
        }
      }
    }
  });

  if (!invite) {
    redirect('/create');
  }

  // Verify ownership
  if (invite.userId !== session.user.id) {
    redirect('/create');
  }

  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  const inviteLink = `${baseUrl}/invite/${invite.id}`;

  return (
    <SuccessPageClient
      inviteLink={inviteLink}
      shareText={invite.shareText}
      colorTheme={invite.colorTheme}
      inviteeName={invite.inviteeName}
    />
  );
}
