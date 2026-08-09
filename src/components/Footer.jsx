import { Link } from "react-router-dom";

import "../styles/Footer.css";

export default function Footer() {

  return (

    <footer className="travel-footer">

      <div className="container py-5">

        <div className="row g-4">

          <div className="col-lg-5">

            <h3>
              🌍 Travel Vista
            </h3>

            <p>
              Discover amazing destinations,
              explore countries and plan
              unforgettable journeys.
            </p>

          </div>


          <div className="col-sm-6 col-lg-3">

            <h5>
              Quick Links
            </h5>

            <Link to="/destinations">
              Destinations
            </Link>

            <Link to="/packages">
              Packages
            </Link>

            <Link to="/gallery">
              Gallery
            </Link>

            <Link to="/about">
              About
            </Link>

          </div>


          <div className="col-sm-6 col-lg-4">

            <h5>
              Contact
            </h5>

            <p>
              📧 hello@travelvista.com
            </p>

            <p>
              📞 +91 90000 12345
            </p>

            <p>
              📍 Hyderabad, India
            </p>

          </div>

        </div>

      </div>


      <div className="footer-bottom text-center py-3">

        © 2026 Travel Vista
        <span className="mx-2">•</span>
        React + Vite + Bootstrap 5

      </div>

    </footer>

  );

}