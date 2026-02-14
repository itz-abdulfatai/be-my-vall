'use client';

import { useRef, useState } from 'react';
import { ColorTheme } from '@/lib/themes/colors';

interface MobileNoButtonProps {
  onInteraction: () => void;
  colorTheme: ColorTheme;
}

export default function MobileNoButton({
  onInteraction,
  colorTheme,
}: MobileNoButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const moveButton = () => {
    if (!buttonRef.current) return;

    const container = buttonRef.current.parentElement;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = buttonRef.current.getBoundingClientRect();

    // Calculate available space
    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;

    // Generate random position
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setPosition({ x: newX, y: newY });
  };

  const handleTap = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    moveButton();
    onInteraction();
  };

  return (
    <button
      ref={buttonRef}
      onTouchStart={handleTap}
      onClick={handleTap}
      className="px-6 py-3 sm:px-8 sm:py-4 rounded-full text-lg sm:text-xl font-semibold transition-all duration-300 absolute touch-none active:scale-95"
      style={{
        backgroundColor: colorTheme.secondary,
        color: colorTheme.accent,
        border: `2px solid ${colorTheme.accent}`,
        transform: `translate(${position.x}px, ${position.y}px)`,
        willChange: 'transform',
      }}
    >
      No
    </button>
  );
}
