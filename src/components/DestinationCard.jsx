import { Link } from "react-router-dom";

import "../styles/Cards.css";


export default function DestinationCard({
  country
}) {

  const flag =
    country.flags?.png ||
    country.flags?.svg;

  const code =
    country.cca3 || "IND";


  return (

    <div className="col-sm-6 col-lg-4 col-xl-3">

      <div className="destination-card h-100">

        <div className="flag-container">

          <img
            src={flag}
            alt={`${country.name.common} flag`}
          />

        </div>


        <div className="p-4">

          <span className="region-badge">
            {country.region}
          </span>


          <h3>
            {country.name.common}
          </h3>


          <p className="country-info">
            📍{" "}
            {country.capital?.[0] ||
              "Capital unavailable"}
          </p>


          <p className="country-info">
            👥{" "}
            {Number(
              country.population || 0
            ).toLocaleString()}
          </p>


          <Link
            to={`/destinations/${code}`}
            className="btn btn-primary w-100"
          >
            View Details →
          </Link>

        </div>

      </div>

    </div>

  );

}