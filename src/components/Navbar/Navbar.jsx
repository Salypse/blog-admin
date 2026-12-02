import { useContext } from "react";
import { AuthContext } from "../Layouts/AuthContext";
import { Link, useNavigate } from "react-router";

function Navbar() {
  const navigate = useNavigate();

  const { user, logoutUser } = useContext(AuthContext);

  return (
    <nav>
      <Link to={"/"}>
        <strong>Blog</strong>
      </Link>

      <div id="user-info">
        <p>{user.username}</p>
        <button
          onClick={async () => {
            (navigate("/login"), await logoutUser());
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
