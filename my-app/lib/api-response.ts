import { NextResponse } from 'next/server';

type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

/**
 * Success response
 */
export function successResponse<T>(
  data: T,
  message?: string,
  status: number = 200
) {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    } as ApiResponse<T>,
    { status }
  );
}

/**
 * Error response
 */
export function errorResponse(
  error: string,
  status: number = 500,
  details?: any
) {
  return NextResponse.json(
    {
      success: false,
      error,
      ...(details && { details }),
    } as ApiResponse,
    { status }
  );
}

/**
 * Validation error response
 */
export function validationErrorResponse(errors: Record<string, string[]>) {
  return NextResponse.json(
    {
      success: false,
      error: 'Validation failed',
      details: errors,
    } as ApiResponse,
    { status: 400 }
  );
}

/**
 * Unauthorized response
 */
export function unauthorizedResponse(message: string = 'Unauthorized') {
  return NextResponse.json(
    {
      success: false,
      error: message,
    } as ApiResponse,
    { status: 401 }
  );
}

/**
 * Forbidden response
 */
export function forbiddenResponse(message: string = 'Forbidden') {
  return NextResponse.json(
    {
      success: false,
      error: message,
    } as ApiResponse,
    { status: 403 }
  );
}

/**
 * Not found response
 */
export function notFoundResponse(resource: string = 'Resource') {
  return NextResponse.json(
    {
      success: false,
      error: `${resource} not found`,
    } as ApiResponse,
    { status: 404 }
  );
}