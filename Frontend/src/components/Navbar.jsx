import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { UserRound, ChevronDown, Menu, X } from "lucide-react";


const Navbar = () => {
  const { user, loading, isAdmin, logout } = useAuth();

  const [profileOpen, setProfileOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive ? "text-purple-600 font-semibold" : "text-gray-600 hover:text-purple-600";

  const closeMenue = () => setMenu(false);
  const handleLogout = async () => {
    setMenu(false);
    setProfileOpen(false);
    await logout();
  }
  return (
    <header className="bg-white shadow-sm">

      <div className="flex justify-between items-center px-6 py-4">

        <Link to="/" className="text-2xl font-bold text-purple-800">BlogSphere</Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/explore" className={navLinkClass} >Explore</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
        </nav>

        <div className="hidden md:flex justify-end gap-4">
          {!loading && !user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Sign up</Link>
            </>
          )}

          {!loading && user && (
            <div className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border px-3 py-2 hover:bg-gray-100">
                <UserRound size={20} />
                <span>{user.username}</span>
                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-lg bg-white shadow-lg">

                  <Link to={isAdmin ? "/admin" : "/dashboard"}
                    className="block rounded-md px-3 py-2 hover:bg-gray-100"
                    onClick={() => setProfileOpen(false)}>Dashboard</Link>

                  <button
                    className=" w-full text-left rounded-md px-3 py-2 hover:bg-gray-100"
                    onClick={async () => {
                      setProfileOpen(false);
                      await logout();
                    }}>
                    Logout
                  </button>

                </div>
              )}
            </div>
          )}
        </div>

        <button className="md:hidden "
          onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>

      </div>

      {menu && (
        <nav className="md:hidden flex flex-col gap-4 border-t px-6 py-5">
          <NavLink to="/" end onClick={() => setMenu(false)}>Home</NavLink>
          <NavLink to="/explore" onClick={() => setMenu(false)}  >Explore</NavLink>
          <NavLink to="/about" onClick={() => setMenu(false)} >About</NavLink>

          <div className="border-t pt-4 flex flex-col gap-4">
            {!loading && !user && (
              <>
                <Link to="/login" onClick={() => setMenu(false)}>
                  Login
                </Link>

                <Link to="/register" onClick={() => setMenu(false)}>
                  Sign up
                </Link>
              </>
            )}

            {!loading && user && (
              <>
                <Link
                  to={isAdmin ? "/admin" : "/dashboard"}
                  onClick={() => setMenu(false)}
                >
                  Dashboard
                </Link>

                <button
                  onClick={async () => {
                    setMenu(false);
                    await logout();
                  }}
                  className="text-left"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </nav>
      )}




    </header >
  );
};

export default Navbar
