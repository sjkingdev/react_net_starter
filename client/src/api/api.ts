const API_URL = "http://localhost:5152";

export async function getStatus() {
  const response = await fetch(`${API_URL}/`);
  return response.json();
}