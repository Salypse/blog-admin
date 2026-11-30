import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { AuthContext } from "./AuthContext";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import ErrorMessage from "../Errors/ErrorMessage/ErrorMessage";

function MainLayout() {
  const {
    user,
    setUser,
    authStatus,
    setAuthStatus,
    accessToken,
    setAccessToken,
    loginUser,
    logoutUser,
    initializeAuth,
  } = useAuth();

  return (
    <AuthContext
      value={{
        user,
        setUser,
        authStatus,
        setAuthStatus,
        accessToken,
        setAccessToken,
        loginUser,
        logoutUser,
        initializeAuth,
      }}
    >
      <main>
        {authStatus === "loading" ? (
          <LoadingSpinner />
        ) : authStatus === "error" ? (
          <ErrorMessage onClick={initializeAuth} />
        ) : (
          <Outlet />
        )}
      </main>
    </AuthContext>
  );
}

export default MainLayout;
