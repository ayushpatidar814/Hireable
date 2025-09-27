import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

function Navbar() {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 text-white px-4 py-3 flex justify-between">
      <div>
        <Link to="/" className="mr-4 font-bold">Recruitment</Link>
        <Link to="/" className="mr-4">Home</Link>
        <Link to="/applications/my" className="mr-4 hover:underline">My Applications</Link>
        {token && (
          <Link to="/profile" className="mr-4 hover:underline">Profile</Link>
        )}
      </div>
      <div>
        {token ? (
          <>
            <span className="mr-4">{user?.fullName}</span>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
