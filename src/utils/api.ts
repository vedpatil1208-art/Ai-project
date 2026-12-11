export async function parseApiResponse<T>(res: Response): Promise<T> {
  const raw = await res.text();
  const trimmed = raw.trim();

  let parsed: unknown = null;
  if (trimmed.length > 0) {
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      if (trimmed.startsWith('<')) {
        throw new Error(
          `Server returned an unexpected HTML response (HTTP ${res.status}). Please verify the backend service and try again.`
        );
      }
      throw new Error(
        `Unexpected non-JSON response (HTTP ${res.status}): ${trimmed.slice(0, 140)}`
      );
    }
  }

  if (!res.ok) {
    const errMsg =
      typeof parsed === 'object' &&
      parsed !== null &&
      'error' in parsed &&
      typeof (parsed as { error: unknown }).error === 'string'
        ? (parsed as { error: string }).error
        : `Request failed with HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  return parsed as T;
}
