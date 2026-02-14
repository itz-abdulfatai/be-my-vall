import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { COLOR_THEMES, ColorThemeName } from '@/lib/themes/colors';
import InvitePageClient from '@/components/invitation/InvitePageClient';

interface InvitePageProps {
  params: {
    id: string;
  };
}

export default async function InvitePage({ params }: InvitePageProps) {
  const invite = await prisma.invite.findUnique({
    where: { id: params.id },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!invite) {
    notFound();
  }

  const colorTheme = COLOR_THEMES[invite.colorTheme as ColorThemeName] || COLOR_THEMES.romantic;

  return (
    <InvitePageClient
      invite={{
        id: invite.id,
        title: invite.title,
        message: invite.message,
        inviteeName: invite.inviteeName,
        accepted: invite.accepted,
        noAttempts: invite.noAttempts,
      }}
      colorTheme={colorTheme}
      userName={invite.user.name}
    />
  );
}
