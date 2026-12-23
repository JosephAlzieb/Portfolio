export async function sendContactForm(
  endpoint: string | null,
  data: FormData,
  fetcher: typeof fetch = fetch,
): Promise<boolean> {
  if (!endpoint) return false;

  try {
    const response = await fetcher(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    return response.ok;
  } catch {
    return false;
  }
}
