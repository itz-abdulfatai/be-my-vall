'use client';

import { useState } from 'react';
import { ColorTheme } from '@/lib/themes/colors';
import ThankYouMessage from './ThankYouMessage';
import MovingNoButton from './MovingNoButton';
import MobileNoButton from './MobileNoButton';
import YesButton from './YesButton';

interface InvitePageClientProps {
  invite: {
    id: string;
    title: string;
    message: string;
    inviteeName: string;
    accepted: boolean;
    noAttempts: number;
  };
  colorTheme: ColorTheme;
  userName: string;
}

export default function InvitePageClient({
  invite,
  colorTheme,
  userName,
}: InvitePageClientProps) {
  const [accepted, setAccepted] = useState(invite.accepted);
  const [noAttempts, setNoAttempts] = useState(invite.noAttempts);
  const [isMobile, setIsMobile] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Detect mobile on mount
  useState(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  });

  const handleInteraction = async () => {
    const newCount = noAttempts + 1;
    setNoAttempts(newCount);

    // Track interaction in database (non-blocking, errors are logged but don't affect UX)
    try {
      const response = await fetch(`/api/invites/${invite.id}/interact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: isMobile ? 'no_tap' : 'no_hover' }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Failed to track interaction:', errorData.message || 'Unknown error');
      }
    } catch (error) {
      console.error('Failed to track interaction:', error);
      // Don't show error to user - this is a background operation
    }
  };

  const handleAccept = async () => {
    if (isAccepting) return; // Prevent double-clicks
    
    setIsAccepting(true);
    setError(null);

    try {
      const response = await fetch(`/api/invites/${invite.id}/accept`, {
        method: 'POST',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to accept invitation');
      }

      setAccepted(true);
    } catch (error) {
      console.error('Failed to accept invitation:', error);
      setError(error instanceof Error ? error.message : 'Failed to accept invitation. Please try again.');
      setIsAccepting(false);
    }
  };

  if (accepted) {
    return (
      <ThankYouMessage
        inviteeName={invite.inviteeName}
        colorTheme={colorTheme}
        userName={userName}
      />
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8"
      style={{
        background: `linear-gradient(135deg, ${colorTheme.secondary} 0%, ${colorTheme.primary} 100%)`,
      }}
    >
      <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-8">
        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-2"
          style={{ color: colorTheme.accent }}
        >
          {invite.title}
        </h1>

        {/* Message */}
        <div
          className="text-lg sm:text-xl md:text-2xl leading-relaxed whitespace-pre-wrap px-4"
          style={{ color: colorTheme.accent }}
        >
          {invite.message}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Buttons Container */}
        <div className="relative min-h-[250px] sm:min-h-[300px] md:min-h-[350px] flex items-center justify-center pt-4">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center">
            <YesButton
              onAccept={handleAccept}
              noAttempts={noAttempts}
              colorTheme={colorTheme}
              isLoading={isAccepting}
            />

            {isMobile ? (
              <MobileNoButton
                onInteraction={handleInteraction}
                colorTheme={colorTheme}
              />
            ) : (
              <MovingNoButton
                onInteraction={handleInteraction}
                colorTheme={colorTheme}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
