import "server-only";

import { getAuthHeader } from "./auth";

const DDF_API_URL =
  process.env.DDF_API_URL;

export async function ddfFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const authHeader = await getAuthHeader();

  const response = await fetch(
    `${DDF_API_URL}${endpoint}`,
    {
      ...options,
      headers: {
        Accept: "application/json",
        Authorization: authHeader,
        ...options?.headers,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      `DDF request failed: ${response.status} ${errorText}`
    );
  }

  return response.json();
}