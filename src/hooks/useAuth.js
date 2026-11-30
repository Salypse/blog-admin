import { useEffect, useState, useCallback } from "react";
import { login } from "../features/auth/api/login";
import { getUserData } from "../features/auth/api/getUserData";
import { logout } from "../features/auth/api/logout";
import { refreshAccessToken } from "../features/auth/api/refreshAccessToken";
import { useNavigate } from "react-router";

export function useAuth() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [authStatus, setAuthStatus] = useState("loading");

  const initializeAuth = useCallback(async () => {
    setAuthStatus("loading");

    try {
      const accessToken = await refreshAccessToken();
      const user = await getUserData(accessToken);

      // Validate user is an admin
      if (user.isAdmin) {
        setUser(user);
        setAccessToken(accessToken);
        setAuthStatus("authenticated");
      } else {
        setAuthStatus("unauthenticated");
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error(
        `User Authentication Failed: ${error.status || "Network Error"}: ${error.message}`,
      );

      if (error.status === 401) {
        setUser(null);
        setAccessToken(null);
        setAuthStatus("unauthenticated");

        navigate("/login");
      } else {
        setAuthStatus("error");
      }
    }
  }, [navigate]);

  useEffect(() => {
    async function initialize() {
      await initializeAuth();
    }

    initialize();
  }, [initializeAuth]);

  const loginUser = async (credentials) => {
    const accessToken = await login(credentials);

    // Get user data with access token
    const userData = await getUserData(accessToken);

    setAccessToken(accessToken);
    setUser(userData);
    return userData;
  };

  const logoutUser = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
  };

  return {
    user,
    setUser,
    authStatus,
    setAuthStatus,
    accessToken,
    setAccessToken,
    loginUser,
    logoutUser,
    initializeAuth,
  };
}
