import Login from "../pages/Login";
import Register from "../pages/Register";
import Logo from "../assets/logo.png";
import userStore from "../stores/userStore";
import { Link, useNavigate } from "react-router";

const MainNav = () => {
  const navigate = useNavigate();
  const actionLogout = userStore((state) => state.actionLogout);
  const user = userStore((state) => state.user);
  const logout = () => {
    actionLogout();
    navigate("/");
  };
  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-100">
      <div className="navbar-start">
        <Link to="/">
          <img src={Logo} className=" flex w-16 ml-8 " />
        </Link>
      </div>
      <div className="navbar-center">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/">
              <div className="text-xl cursor-pointer">Home</div>
            </Link>
          </li>
          <li>
            <Link to="rooms">
              <div className="text-xl cursor-pointer">Rooms</div>
            </Link>
          </li>
          <li>
            <Link to="booking">
              <div className="text-xl cursor-pointer">Booking</div>
            </Link>
          </li>
          <li>
            <Link to="service">
              <div className="text-xl cursor-pointer">Service</div>
            </Link>
          </li>
        </ul>
      </div>
      {!user ? (
        <div className="navbar-end gap-4 mr-8 ">
          <button type="button" className="btn bg-white rounded-xl">
            <Link to="/login">Login</Link>
          </button>
          <button
            type="button"
            className="btn bg-[#57453F] text-white rounded-xl "
          >
            <Link to="/register">Register</Link>
          </button>
        </div>
      ) : (
        <div className="navbar-end mr-10">
          <div className="dropdown dropdown-end">
            <button className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-5 w-5 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                ></path>
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <Link to="/history">History</Link>
              </li>
              <li>
                <Link to="/mypets">MyPet</Link>
              </li>
              <li>
                <div className="" onClick={logout}>
                  Logout
                </div>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
export default MainNav;
