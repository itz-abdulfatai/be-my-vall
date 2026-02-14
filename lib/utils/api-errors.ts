import { NextResponse } from 'next/server';

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  details?: unknown;
}

export class ApiErrorResponse extends Error {
  statusCode: number;
  details?: unknown;

  constructor(message: string, statusCode: number, details?: unknown) {
    super(message);
    this.name = 'ApiErrorResponse';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function createErrorResponse(
  error: string,
  message: string,
  statusCode: number,
  details?: unknown
): NextResponse<ApiError> {
  const response: ApiError = {
    error,
    message,
    statusCode,
  };

  if (details !== undefined) {
    response.details = details;
  }

  return NextResponse.json(response, { status: statusCode });
}

// Common error responses
export const ErrorResponses = {
  unauthorized: (message = 'You must be logged in to access this resource') =>
    createErrorResponse('Unauthorized', message, 401),

  forbidden: (message = 'You do not have permission to access this resource') =>
    createErrorResponse('Forbidden', message, 403),

  notFound: (resource = 'Resource', message?: string) =>
    createErrorResponse(
      'Not Found',
      message || `${resource} not found`,
      404
    ),

  badRequest: (message: string, details?: unknown) =>
    createErrorResponse('Bad Request', message, 400, details),

  conflict: (message: string) =>
    createErrorResponse('Conflict', message, 409),

  internalError: (message = 'An unexpected error occurred', details?: unknown) =>
    createErrorResponse('Internal Server Error', message, 500, details),

  validationError: (message: string, details?: unknown) =>
    createErrorResponse('Validation Error', message, 422, details),
};

// Validation helper
export function validateRequiredFields<T extends Record<string, unknown>>(
  data: T,
  requiredFields: (keyof T)[]
): { isValid: boolean; missing: string[] } {
  const missing = requiredFields.filter(
    (field) => !data[field] || (typeof data[field] === 'string' && !(data[field] as string).trim())
  );

  return {
    isValid: missing.length === 0,
    missing: missing as string[],
  };
}

// Email validation
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation (international format)
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}
