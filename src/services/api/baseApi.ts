export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export function simulateDelay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export function createSuccessResponse<T>(data: T): ApiResponse<T> {
  return { data, success: true };
}

export function createErrorResponse<T>(error: string, fallback: T): ApiResponse<T> {
  return { data: fallback, success: false, error };
}
