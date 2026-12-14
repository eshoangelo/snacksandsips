/** Trimmed string from an untrusted JSON field; anything else becomes "". */
export function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

/** Parses a JSON object request body, or returns null if it isn't one. */
export async function readJsonObject(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const parsed: unknown = await req.json();
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}
