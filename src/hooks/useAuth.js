import { useState } from "react";
import { login } from "../features/auth/api/login";
import { getUserData } from "../features/auth/api/getUserData";
import { logout } from "../features/auth/api/logout";

export function useAuth() {
  const [user, setUser] = useState(null);

  const loginUser = async (credentials) => {
    const accessToken = await login(credentials);

    // Get user data with access token
    const userData = await getUserData(accessToken);

    setUser(userData);
    return userData;
  };

  const logoutUser = async () => {
    await logout();
    setUser(null);
  };

  return { user, setUser, loginUser, logoutUser };
}
