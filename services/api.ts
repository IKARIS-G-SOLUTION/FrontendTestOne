const API_URL = process.env.API_URL;

export async function apiGet<T>(endpoint: string): Promise<T> {
  if (!API_URL) {
    throw new Error("Configura API_URL en el entorno del servidor");
  }

  const baseUrl = API_URL.replace(/\/+$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${normalizedEndpoint}`;

  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(`API ${response.status}: ${errorBody}`);
  }

  return (await response.json()) as T;
}