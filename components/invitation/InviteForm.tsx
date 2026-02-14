'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ColorThemeSelector from './ColorThemeSelector';
import { ColorThemeName, DEFAULT_THEME } from '@/lib/themes/colors';

interface InviteFormData {
  inviteeName: string;
  inviteeEmail: string;
  inviteeWhatsApp: string;
  title: string;
  message: string;
  colorTheme: ColorThemeName;
}

const PREDEFINED_MESSAGES = [
  "Will you be my Valentine? 💕",
  "I've been thinking about you... Be my Valentine? 💖",
  "You make my heart skip a beat. Will you be mine? 💗",
  "Life is better with you. Be my Valentine? 💝",
  "I can't imagine this day without you. Be my Valentine? 💘"
];

export default function InviteForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof InviteFormData, string>>>({});
  
  const [formData, setFormData] = useState<InviteFormData>({
    inviteeName: '',
    inviteeEmail: '',
    inviteeWhatsApp: '',
    title: "Will you be my Valentine?",
    message: PREDEFINED_MESSAGES[0],
    colorTheme: DEFAULT_THEME
  });

  const [useCustomMessage, setUseCustomMessage] = useState(false);

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Partial<Record<keyof InviteFormData, string>> = {};

    if (currentStep === 1) {
      if (!formData.inviteeName.trim()) {
        newErrors.inviteeName = 'Invitee name is required';
      }
      
      if (formData.inviteeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.inviteeEmail)) {
        newErrors.inviteeEmail = 'Please enter a valid email address';
      }
      
      if (formData.inviteeWhatsApp && !/^\+?[1-9]\d{1,14}$/.test(formData.inviteeWhatsApp.replace(/[\s-]/g, ''))) {
        newErrors.inviteeWhatsApp = 'Please enter a valid phone number';
      }
    }

    if (currentStep === 2) {
      if (!formData.title.trim()) {
        newErrors.title = 'Title is required';
      }
      if (!formData.message.trim()) {
        newErrors.message = 'Message is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/invites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create invitation');
      }

      const data = await response.json();
      router.push(`/invites/${data.id}/success`);
    } catch (error) {
      console.error('Error creating invitation:', error);
      setErrors({ 
        inviteeName: error instanceof Error ? error.message : 'Failed to create invitation. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6 px-4 sm:px-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-center space-x-1 sm:space-x-2 mb-8">
        {[1, 2, 3].map((num) => (
          <div key={num} className="flex items-center">
            <div
              className={`
                w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium
                ${step >= num 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-gray-200 text-gray-600'
                }
              `}
            >
              {num}
            </div>
            {num < 3 && (
              <div
                className={`
                  w-8 sm:w-12 h-1 mx-0.5 sm:mx-1
                  ${step > num ? 'bg-pink-500' : 'bg-gray-200'}
                `}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Invitee Details */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            Who are you inviting?
          </h2>
          
          <div>
            <label htmlFor="inviteeName" className="block text-sm font-medium text-gray-700 mb-1">
              Invitee Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="inviteeName"
              value={formData.inviteeName}
              onChange={(e) => setFormData({ ...formData, inviteeName: e.target.value })}
              className={`
                w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent
                ${errors.inviteeName ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Enter their name"
            />
            {errors.inviteeName && (
              <p className="mt-1 text-sm text-red-500">{errors.inviteeName}</p>
            )}
          </div>

          <div>
            <label htmlFor="inviteeEmail" className="block text-sm font-medium text-gray-700 mb-1">
              Email (Optional)
            </label>
            <input
              type="email"
              id="inviteeEmail"
              value={formData.inviteeEmail}
              onChange={(e) => setFormData({ ...formData, inviteeEmail: e.target.value })}
              className={`
                w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent
                ${errors.inviteeEmail ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="their.email@example.com"
            />
            {errors.inviteeEmail && (
              <p className="mt-1 text-sm text-red-500">{errors.inviteeEmail}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              We'll send the invitation directly to their email
            </p>
          </div>

          <div>
            <label htmlFor="inviteeWhatsApp" className="block text-sm font-medium text-gray-700 mb-1">
              WhatsApp Number (Optional)
            </label>
            <input
              type="tel"
              id="inviteeWhatsApp"
              value={formData.inviteeWhatsApp}
              onChange={(e) => setFormData({ ...formData, inviteeWhatsApp: e.target.value })}
              className={`
                w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent
                ${errors.inviteeWhatsApp ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="+1234567890"
            />
            {errors.inviteeWhatsApp && (
              <p className="mt-1 text-sm text-red-500">{errors.inviteeWhatsApp}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              We'll send the invitation via WhatsApp
            </p>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm sm:text-base font-medium"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Message Selection */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            Craft your message
          </h2>
          
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`
                w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent
                ${errors.title ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Enter a title"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message <span className="text-red-500">*</span>
            </label>
            
            <div className="flex items-center space-x-4 mb-3">
              <button
                type="button"
                onClick={() => setUseCustomMessage(false)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${!useCustomMessage 
                    ? 'bg-pink-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }
                `}
              >
                Predefined
              </button>
              <button
                type="button"
                onClick={() => setUseCustomMessage(true)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${useCustomMessage 
                    ? 'bg-pink-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }
                `}
              >
                Custom
              </button>
            </div>

            {!useCustomMessage ? (
              <div className="space-y-2">
                {PREDEFINED_MESSAGES.map((msg, index) => (
                  <label
                    key={index}
                    className={`
                      block p-3 border-2 rounded-lg cursor-pointer transition-all
                      ${formData.message === msg 
                        ? 'border-pink-500 bg-pink-50' 
                        : 'border-gray-200 hover:border-pink-300'
                      }
                    `}
                  >
                    <input
                      type="radio"
                      name="message"
                      value={msg}
                      checked={formData.message === msg}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="sr-only"
                    />
                    <span className="text-gray-800">{msg}</span>
                  </label>
                ))}
              </div>
            ) : (
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`
                  w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent
                  ${errors.message ? 'border-red-500' : 'border-gray-300'}
                `}
                rows={4}
                placeholder="Write your custom message..."
              />
            )}
            {errors.message && (
              <p className="mt-1 text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm sm:text-base font-medium order-2 sm:order-1"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm sm:text-base font-medium order-1 sm:order-2"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Color Theme Selection */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            Choose your theme
          </h2>
          
          <ColorThemeSelector
            selectedTheme={formData.colorTheme}
            onThemeChange={(theme) => setFormData({ ...formData, colorTheme: theme })}
          />

          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm sm:text-base font-medium disabled:opacity-50 order-2 sm:order-1"
              disabled={isSubmitting}
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm sm:text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2"
            >
              {isSubmitting ? 'Creating...' : 'Create Invitation'}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
