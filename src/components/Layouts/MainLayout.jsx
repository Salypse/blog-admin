import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { AuthContext } from "./AuthContext";

function MainLayout() {
  const { user, setUser, loginUser, logoutUser } = useAuth();

  return (
    <AuthContext value={{ user, setUser, loginUser, logoutUser }}>
      <Outlet />
    </AuthContext>
  );
}

export default MainLayout;
