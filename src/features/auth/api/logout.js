export async function logout() {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    const error = new Error("Logout request failed.");
    error.status = response.status;
    throw error;
  }
}
