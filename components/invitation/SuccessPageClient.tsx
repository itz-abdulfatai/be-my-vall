'use client';

import { useState } from 'react';
import { COLOR_THEMES, ColorThemeName } from '@/lib/themes/colors';
import Link from 'next/link';

interface SuccessPageClientProps {
  inviteLink: string;
  shareText: string;
  colorTheme: string;
  inviteeName: string;
}

export default function SuccessPageClient({
  inviteLink,
  shareText,
  colorTheme,
  inviteeName
}: SuccessPageClientProps) {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const theme = COLOR_THEMES[colorTheme as ColorThemeName] || COLOR_THEMES.romantic;
  
  const fullShareText = `${shareText}\n\n${inviteLink}`;

  const copyToClipboard = async (text: string, type: 'text' | 'link') => {
    setCopyError(null);
    
    try {
      // Check if clipboard API is available
      if (!navigator.clipboard) {
        throw new Error('Clipboard API not available');
      }

      await navigator.clipboard.writeText(text);
      
      if (type === 'text') {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy:', err);
      setCopyError('Failed to copy. Please select and copy manually.');
      setTimeout(() => setCopyError(null), 3000);
    }
  };

  return (
    <div 
      className="min-h-screen py-8 sm:py-12 px-4 sm:px-6"
      style={{
        background: `linear-gradient(to bottom right, ${theme.secondary}, ${theme.primary}20)`
      }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12">
          {/* Success Icon */}
          <div className="text-center mb-6 sm:mb-8">
            <div 
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-4"
              style={{ backgroundColor: `${theme.primary}30` }}
            >
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10"
                style={{ color: theme.accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Invitation Created! 🎉
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Your invitation for {inviteeName} is ready to share
            </p>
          </div>

          {/* Copy Error Message */}
          {copyError && (
            <div className="mb-4 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg text-sm">
              {copyError}
            </div>
          )}

          {/* Invitation Link */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Invitation Link
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={inviteLink}
                readOnly
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 text-xs sm:text-sm"
              />
              <button
                onClick={() => copyToClipboard(inviteLink, 'link')}
                className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all text-sm whitespace-nowrap"
                style={{
                  backgroundColor: copiedLink ? '#10B981' : theme.accent,
                  color: 'white'
                }}
              >
                {copiedLink ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Copied!
                  </span>
                ) : (
                  'Copy'
                )}
              </button>
            </div>
          </div>

          {/* Share Text */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Share Message
            </label>
            <div className="relative">
              <textarea
                value={fullShareText}
                readOnly
                rows={4}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 text-xs sm:text-sm resize-none"
              />
              <button
                onClick={() => copyToClipboard(fullShareText, 'text')}
                className="absolute top-2 sm:top-3 right-2 sm:right-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium text-xs sm:text-sm transition-all"
                style={{
                  backgroundColor: copied ? '#10B981' : theme.accent,
                  color: 'white'
                }}
              >
                {copied ? (
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Copied!
                  </span>
                ) : (
                  'Copy'
                )}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Copy this message and share it via any platform you like!
            </p>
          </div>

          {/* Theme Preview */}
          <div className="mb-6 sm:mb-8 p-4 rounded-lg border-2 border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Your selected theme:
            </p>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <div 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded"
                  style={{ backgroundColor: theme.primary }}
                />
                <div 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded"
                  style={{ backgroundColor: theme.secondary }}
                />
                <div 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded"
                  style={{ backgroundColor: theme.accent }}
                />
              </div>
              <span className="text-sm text-gray-600">{theme.name}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/create"
              className="flex-1 px-4 sm:px-6 py-2 sm:py-3 text-center border-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
              style={{
                borderColor: theme.accent,
                color: theme.accent
              }}
            >
              Create Another
            </Link>
            <Link
              href={`/invites/${inviteLink.split('/').pop()}/report`}
              className="flex-1 px-4 sm:px-6 py-2 sm:py-3 text-center rounded-lg font-medium text-white transition-colors text-sm sm:text-base"
              style={{
                backgroundColor: theme.accent
              }}
            >
              View Report
            </Link>
          </div>

          {/* Info Box */}
          <div 
            className="mt-6 sm:mt-8 p-4 rounded-lg"
            style={{ backgroundColor: `${theme.primary}10` }}
          >
            <div className="flex gap-3">
              <svg
                className="w-5 h-5 flex-shrink-0 mt-0.5"
                style={{ color: theme.accent }}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="text-sm text-gray-700">
                <p className="font-medium mb-1">What happens next?</p>
                <ul className="space-y-1 text-xs sm:text-sm text-gray-600">
                  <li>• Share the link with {inviteeName}</li>
                  <li>• They'll see your playful invitation</li>
                  <li>• Track their response in the report dashboard</li>
                  <li>• Get notified when they accept!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
