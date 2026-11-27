import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { AuthContext } from "./AuthContext";

function MainLayout() {
  const { loginUser } = useAuth();

  return (
    <AuthContext value={{ loginUser }}>
      <Outlet />
    </AuthContext>
  );
}

export default MainLayout;
