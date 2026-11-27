import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { AuthContext } from "./AuthContext";

function MainLayout() {
  const { user, setUser, loginUser } = useAuth();

  return (
    <AuthContext value={{ user, setUser, loginUser }}>
      <Outlet />
    </AuthContext>
  );
}

export default MainLayout;
