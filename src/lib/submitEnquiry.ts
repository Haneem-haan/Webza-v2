/** Sends a form's fields to /api/enquiries. Returns an error message, or null on success. */
export async function submitEnquiry(
  form: HTMLFormElement,
  source: "start-project" | "contact-page"
): Promise<string | null> {
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, source, pageUrl: window.location.href }),
    });
    if (response.ok) return null;
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    return body?.error ?? "Something went wrong. Please try again.";
  } catch {
    return "Network error. Please check your connection and try again.";
  }
}
