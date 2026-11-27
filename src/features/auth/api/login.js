export async function login(credentials) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (!response.ok) {
    let error = new Error();

    if (data.error) {
      error.errors = data.error.errors || [data.error];
    }

    if (response.status === 400) {
      error.message = "Validation error";
    } else if (response.status === 401) {
      error.message = "Credentials error";
    } else {
      error.message = "Something went wrong";
    }

    throw error;
  } else {
    // Return user accessToken
    return data.data.accessToken;
  }
}
