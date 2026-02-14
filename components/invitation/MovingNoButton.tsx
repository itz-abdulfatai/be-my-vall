'use client';

import { useRef, useEffect, useState } from 'react';
import { ColorTheme } from '@/lib/themes/colors';

interface MovingNoButtonProps {
  onInteraction: () => void;
  colorTheme: ColorTheme;
}

export default function MovingNoButton({
  onInteraction,
  colorTheme,
}: MovingNoButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hasInitialized, setHasInitialized] = useState(false);

  const calculateDistance = (x1: number, y1: number, x2: number, y2: number) => {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  };

  const moveButton = () => {
    if (!buttonRef.current) return;

    const container = buttonRef.current.parentElement;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = buttonRef.current.getBoundingClientRect();

    // Calculate available space
    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;

    // Generate random position at least 100px away from current position
    let newX, newY, distance;
    let attempts = 0;
    const maxAttempts = 20;

    do {
      newX = Math.random() * maxX;
      newY = Math.random() * maxY;
      distance = calculateDistance(position.x, position.y, newX, newY);
      attempts++;
    } while (distance < 100 && attempts < maxAttempts);

    setPosition({ x: newX, y: newY });
    onInteraction();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current || !hasInitialized) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;

      const distance = calculateDistance(
        e.clientX,
        e.clientY,
        buttonCenterX,
        buttonCenterY
      );

      if (distance < 100) {
        moveButton();
      }
    };

    // Initialize position after mount
    if (!hasInitialized && buttonRef.current) {
      setHasInitialized(true);
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hasInitialized, position, onInteraction]);

  return (
    <button
      ref={buttonRef}
      className="px-6 py-3 sm:px-8 sm:py-4 rounded-full text-lg sm:text-xl font-semibold transition-all duration-300 pointer-events-none absolute touch-none"
      style={{
        backgroundColor: colorTheme.secondary,
        color: colorTheme.accent,
        border: `2px solid ${colorTheme.accent}`,
        transform: `translate(${position.x}px, ${position.y}px)`,
        willChange: 'transform',
      }}
      disabled
    >
      No
    </button>
  );
}
