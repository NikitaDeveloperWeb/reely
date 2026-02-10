// Извлекает fileKey из URL вида https://utfs.io/f/A1B2C3...
export function extractFileKey(url: string): string | null {
  try {
    const parsed = new URL(url);
    const pathParts = parsed.pathname.split('/');
    if (pathParts[1] === 'f' && pathParts[2]) {
      return pathParts[2];
    }
    return null;
  } catch {
    return null;
  }
}
