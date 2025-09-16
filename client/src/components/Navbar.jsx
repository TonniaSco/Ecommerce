import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        <Link to="/">ShopMate</Link>
      </h1>
      <ul className="flex space-x-4 items-center">
        <li>
          <Link to="/" className="hover:text-yellow-400">Home</Link>
        </li>
        <li>
          <Link to="/cart" className="hover:text-yellow-400">Cart</Link>
        </li>

        {isAuthenticated ? (
          <>
            <li className="text-yellow-400">{user.name}</li>
            <li>
              <button
                onClick={() => logout({ returnTo: window.location.origin })}
                className="hover:text-yellow-400"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <button
              onClick={() => loginWithRedirect()}
              className="hover:text-yellow-400"
            >
              Login
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
