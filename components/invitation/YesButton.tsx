'use client';

import { ColorTheme } from '@/lib/themes/colors';

interface YesButtonProps {
  onAccept: () => void;
  noAttempts: number;
  colorTheme: ColorTheme;
  isLoading?: boolean;
}

export default function YesButton({
  onAccept,
  noAttempts,
  colorTheme,
  isLoading = false,
}: YesButtonProps) {
  // Calculate size based on noAttempts
  // Base size: responsive padding and text
  // Mobile: smaller base, Desktop: larger base
  // Increment: 0.15rem padding and 0.08rem text per attempt (optimized for mobile)
  const basePaddingXMobile = 1.5; // 1.5rem = 24px
  const basePaddingYMobile = 0.75; // 0.75rem = 12px
  const baseTextSizeMobile = 1; // 1rem = 16px
  
  const basePaddingXDesktop = 2; // 2rem = 32px
  const basePaddingYDesktop = 1; // 1rem = 16px
  const baseTextSizeDesktop = 1.25; // 1.25rem = 20px
  
  const paddingIncrement = 0.15;
  const textIncrement = 0.08;
  
  const paddingXMobile = basePaddingXMobile + (noAttempts * paddingIncrement);
  const paddingYMobile = basePaddingYMobile + (noAttempts * paddingIncrement);
  const textSizeMobile = baseTextSizeMobile + (noAttempts * textIncrement);
  
  const paddingXDesktop = basePaddingXDesktop + (noAttempts * paddingIncrement);
  const paddingYDesktop = basePaddingYDesktop + (noAttempts * paddingIncrement);
  const textSizeDesktop = baseTextSizeDesktop + (noAttempts * textIncrement);

  return (
    <button
      onClick={onAccept}
      disabled={isLoading}
      className="rounded-full font-semibold transition-all duration-500 ease-in-out hover:scale-105 active:scale-95 touch-none disabled:opacity-70 disabled:cursor-not-allowed"
      style={{
        backgroundColor: colorTheme.accent,
        color: colorTheme.secondary,
        paddingLeft: `${paddingXMobile}rem`,
        paddingRight: `${paddingXMobile}rem`,
        paddingTop: `${paddingYMobile}rem`,
        paddingBottom: `${paddingYMobile}rem`,
        fontSize: `${textSizeMobile}rem`,
        willChange: 'transform',
      }}
    >
      <style jsx>{`
        @media (min-width: 640px) {
          button {
            padding-left: ${paddingXDesktop}rem !important;
            padding-right: ${paddingXDesktop}rem !important;
            padding-top: ${paddingYDesktop}rem !important;
            padding-bottom: ${paddingYDesktop}rem !important;
            font-size: ${textSizeDesktop}rem !important;
          }
        }
      `}</style>
      {isLoading ? 'Accepting...' : 'Yes! 💕'}
    </button>
  );
}
