export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppError";
  }
}

export function handleError(error: unknown): string {
  if (error instanceof Error) {
    console.error(error);
    return error.message;
  }

  console.error("Unknown application error:", error);
  return "An unexpected error occurred.";
}

export function safeExecute<T>(
  action: () => T,
  fallback: T
): T {
  try {
    return action();
  } catch (error) {
    handleError(error);
    return fallback;
  }
}
