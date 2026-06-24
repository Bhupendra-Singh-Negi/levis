import { Link } from "react-router-dom";

const Navbar = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <nav className="bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-red-700"
        >
          MERN Auth
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-gray-700 hover:text-red-700 font-medium transition"
          >
            Home
          </Link>

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-red-700 font-medium transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <Link
              to="/dashboard"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;