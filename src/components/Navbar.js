import {useNavigate} from "react-router-dom";
import Cookies from "js-cookie";

import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2 className="logo">
        Go Business
      </h2>

      <div className="nav-right">

        <button className="trial-btn">
          Try for free
        </button>

        <button
          className="logout-btn"
          onClick={onLogout}
        >
          Log out
        </button>

      </div>

    </nav>
  );
}

export default Navbar;