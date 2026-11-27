import { useState } from "react";
import { login } from "../features/auth/api/login";

export function useAuth() {
  const [user, setUser] = useState(null);

  const loginUser = async (credentials) => {
    await login(credentials);

    // Get user data with access token
  };

  return { user, setUser, loginUser };
}
