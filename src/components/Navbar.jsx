import { Link, NavLink } from "react-router-dom";

import "../styles/Navbar.css";

const links = [

  {
    path: "/",
    name: "Home"
  },

  {
    path: "/destinations",
    name: "Destinations"
  },

  {
    path: "/packages",
    name: "Packages"
  },

  {
    path: "/gallery",
    name: "Gallery"
  },

  {
    path: "/about",
    name: "About"
  },

  {
    path: "/contact",
    name: "Contact"
  }

];


export default function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark travel-navbar sticky-top">

      <div className="container">

        <Link
          className="navbar-brand"
          to="/"
        >

          <span className="brand-icon">
            🌍
          </span>

          Travel Vista

        </Link>


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#travelNavbar"
          aria-controls="travelNavbar"
          aria-expanded="false"
        >

          <span className="navbar-toggler-icon"></span>

        </button>


        <div
          className="collapse navbar-collapse"
          id="travelNavbar"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center">

            {links.map((link) => (

              <li
                className="nav-item"
                key={link.path}
              >

                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "active"
                        : ""
                    }`
                  }
                >

                  {link.name}

                </NavLink>

              </li>

            ))}


            <li className="nav-item ms-lg-3">

              <Link
                to="/login"
                className="btn btn-light nav-login"
              >
                Login
              </Link>

            </li>


            <li className="nav-item ms-lg-2">

              <Link
                to="/signup"
                className="btn btn-warning nav-signup"
              >
                Sign Up
              </Link>

            </li>

          </ul>

        </div>

      </div>

    </nav>

  );

}