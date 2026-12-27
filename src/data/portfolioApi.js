export const API_BASE_URL = "https://api-portfolio-back-end.onrender.com";
export const PROJECTS_PATH = "/api/auth/projects";
export const CATEGORIES_PATH = "/api/auth/categories";

// The gallery uses the records, while the Engineering view displays the response.
export async function fetchCollection(path, signal) {
  const response = await fetch(API_BASE_URL + path, { cache: "no-store", signal });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const payload = await response.json();
  if (!payload?.result || !Array.isArray(payload.data)) {
    throw new Error("Invalid API response.");
  }

  return { payload, status: response.status, statusText: response.statusText };
}
