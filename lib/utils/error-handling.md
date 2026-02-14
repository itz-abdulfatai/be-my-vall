# Error Handling Guide

This document describes the error handling implementation across the Be My Val application.

## Overview

The application implements comprehensive error handling at multiple levels:
- API routes with standardized error responses
- Client-side form validation
- React Error Boundaries for runtime errors
- Loading states for async operations
- Database error handling with Prisma

## API Error Handling

### Standardized Error Responses

All API routes use the `api-errors.ts` utility for consistent error responses:

```typescript
import { ErrorResponses } from '@/lib/utils/api-errors';

// Example usage
return ErrorResponses.unauthorized('You must be logged in');
return ErrorResponses.notFound('Invitation', 'This invitation does not exist');
return ErrorResponses.validationError('Invalid email format');
```

### Error Response Format

```typescript
{
  error: string;        // Error type (e.g., "Unauthorized", "Not Found")
  message: string;      // Human-readable error message
  statusCode: number;   // HTTP status code
  details?: unknown;    // Optional additional details
}
```

### Common Error Types

- `400 Bad Request` - Invalid input or malformed requests
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource doesn't exist
- `409 Conflict` - Resource already exists or state conflict
- `422 Validation Error` - Input validation failed
- `500 Internal Server Error` - Unexpected server errors

### Database Error Handling

All database operations are wrapped in try-catch blocks with Prisma-specific error handling:

```typescript
try {
  // Database operation
} catch (error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      return ErrorResponses.notFound('Resource');
    }
    return ErrorResponses.internalError('Database error', { code: error.code });
  }
  return ErrorResponses.internalError('Operation failed');
}
```

## Client-Side Error Handling

### Form Validation

Forms implement multi-level validation:

1. **Field-level validation** - Real-time validation as user types
2. **Step validation** - Validation before proceeding to next step
3. **Submit validation** - Final validation before API call

Example from InviteForm:
```typescript
const validateStep = (currentStep: number): boolean => {
  const newErrors: Partial<Record<keyof InviteFormData, string>> = {};

  if (currentStep === 1) {
    if (!formData.inviteeName.trim()) {
      newErrors.inviteeName = 'Invitee name is required';
    }
    
    if (formData.inviteeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.inviteeEmail)) {
      newErrors.inviteeEmail = 'Please enter a valid email address';
    }
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### Loading States

All async operations display loading states:

```typescript
const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async () => {
  setIsSubmitting(true);
  try {
    // API call
  } finally {
    setIsSubmitting(false);
  }
};
```

### Error Display

Errors are displayed inline near the relevant field or action:

```typescript
{error && (
  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
    {error}
  </div>
)}
```

## React Error Boundaries

The application uses Error Boundaries to catch and handle React runtime errors:

```typescript
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

Error boundaries catch:
- Component rendering errors
- Lifecycle method errors
- Constructor errors in child components

They do NOT catch:
- Event handler errors (use try-catch)
- Async code errors (use try-catch)
- Server-side rendering errors
- Errors in the error boundary itself

## Validation Utilities

### Email Validation
```typescript
import { isValidEmail } from '@/lib/utils/api-errors';

if (email && !isValidEmail(email)) {
  return ErrorResponses.validationError('Invalid email address format');
}
```

### Phone Validation
```typescript
import { isValidPhone } from '@/lib/utils/api-errors';

if (phone && !isValidPhone(phone)) {
  return ErrorResponses.validationError('Invalid phone number format');
}
```

### Required Fields Validation
```typescript
import { validateRequiredFields } from '@/lib/utils/api-errors';

const validation = validateRequiredFields(
  { email, password, name },
  ['email', 'password', 'name']
);

if (!validation.isValid) {
  return ErrorResponses.validationError(
    'Missing required fields',
    { missing: validation.missing }
  );
}
```

## Non-Blocking Operations

Some operations are designed to be non-blocking (e.g., notification delivery):

```typescript
// Send notification but don't block on failure
sendNotification().catch((error) => {
  console.error('Notification failed:', error);
  // Continue with main flow
});
```

## Best Practices

1. **Always validate input** - Both client-side and server-side
2. **Use try-catch blocks** - Wrap all database and external API calls
3. **Provide helpful error messages** - Tell users what went wrong and how to fix it
4. **Log errors** - Use console.error for debugging
5. **Handle edge cases** - Check for null, undefined, and empty values
6. **Show loading states** - Indicate when operations are in progress
7. **Graceful degradation** - Continue operation when non-critical features fail
8. **Consistent error format** - Use standardized error responses across all APIs

## Testing Error Handling

When testing, verify:
- Invalid input is rejected with appropriate error messages
- Network failures are handled gracefully
- Database errors don't expose sensitive information
- Loading states appear and disappear correctly
- Error messages are user-friendly
- Forms can recover from errors (not stuck in error state)
