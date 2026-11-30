import { Outlet } from "react-router";
import Navbar from "../Navbar/Navbar";

function AuthenticatedLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

export default AuthenticatedLayout;
