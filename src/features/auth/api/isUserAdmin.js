export async function isUserAdmin(accessToken) {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
      method: "GET",
      credentials: "include",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const data = await response.json();

    if (data.data.user.isAdmin) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.error(error);
  }
}
