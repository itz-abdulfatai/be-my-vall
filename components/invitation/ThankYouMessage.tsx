'use client';

import { ColorTheme } from '@/lib/themes/colors';

interface ThankYouMessageProps {
  inviteeName: string;
  colorTheme: ColorTheme;
  userName: string;
}

export default function ThankYouMessage({
  inviteeName,
  colorTheme,
  userName,
}: ThankYouMessageProps) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8"
      style={{
        background: `linear-gradient(135deg, ${colorTheme.secondary} 0%, ${colorTheme.primary} 100%)`,
      }}
    >
      <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-8">
        {/* Celebration Icon */}
        <div className="text-6xl sm:text-7xl md:text-8xl mb-6 sm:mb-8 animate-bounce">
          🎉💕🎊
        </div>

        {/* Main Message */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 px-2"
          style={{ color: colorTheme.accent }}
        >
          Yay! 🥳
        </h1>

        <div
          className="text-xl sm:text-2xl md:text-3xl leading-relaxed space-y-4 px-4"
          style={{ color: colorTheme.accent }}
        >
          <p>
            Thank you for saying yes, {inviteeName}!
          </p>
          <p className="text-lg sm:text-xl md:text-2xl">
            {userName} will be so happy! 💖
          </p>
        </div>

        {/* Decorative Hearts */}
        <div className="flex justify-center gap-3 sm:gap-4 text-3xl sm:text-4xl mt-6 sm:mt-8">
          <span className="animate-pulse">❤️</span>
          <span className="animate-pulse delay-100">💕</span>
          <span className="animate-pulse delay-200">💖</span>
          <span className="animate-pulse delay-300">💗</span>
          <span className="animate-pulse">💝</span>
        </div>
      </div>
    </div>
  );
}
