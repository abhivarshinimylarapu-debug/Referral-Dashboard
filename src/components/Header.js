import { FaBell } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";

function Header() {
  return (
    <div className="header">

      <div>
        <h2 className="header-title">
          Dashboard
        </h2>

        <p className="header-subtitle">
          Welcome back! Here's your referral overview.
        </p>
      </div>

      <div className="header-right">

        <button className="notification-btn">
          <FaBell />
        </button>

        <div className="profile">

          <div className="avatar">
            A
          </div>

          <div>
            <h4>Abhi</h4>
            <p>Admin</p>
          </div>

          <FiChevronDown />

        </div>

      </div>

    </div>
  );
}

export default Header;