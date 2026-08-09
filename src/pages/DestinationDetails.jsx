import {
  useEffect,
  useState
} from "react";

import {
  Link,
  useParams
} from "react-router-dom";

import {
  getCountryByCode
} from "../services/api";


function InfoBox({
  label,
  value
}) {

  return (

    <div className="col-sm-6">

      <div className="info-box">

        <small>
          {label}
        </small>

        <strong>
          {value}
        </strong>

      </div>

    </div>

  );

}


export default function DestinationDetails() {

  const { code } =
    useParams();

  const [country, setCountry] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    async function load() {

      const result =
        await getCountryByCode(code);

      setCountry(result);

      setLoading(false);

    }

    load();

  }, [code]);


  if (loading) {

    return (

      <div className="loading-box">

        <div className="spinner-border text-primary"></div>

        <p>
          Loading destination...
        </p>

      </div>

    );

  }


  if (!country) {

    return (

      <div className="empty-state">

        <h2>
          Destination not found
        </h2>

        <Link
          to="/destinations"
          className="btn btn-primary"
        >
          Back to Destinations
        </Link>

      </div>

    );

  }


  return (

    <div className="detail-page">

      <div className="container py-5">

        <Link
          to="/destinations"
          className="back-link"
        >
          ← Back to Destinations
        </Link>


        <div className="detail-card mt-4">

          <div className="row g-0">

            <div className="col-lg-5 detail-flag">

              <img
                src={
                  country.flags?.svg ||
                  country.flags?.png
                }
                alt={
                  `${country.name.common} flag`
                }
              />

            </div>


            <div className="col-lg-7 p-4 p-lg-5">

              <span className="region-badge">
                {country.region}
              </span>

              <h1>
                {country.name.common}
              </h1>

              <p className="lead">
                {country.name.official}
              </p>


              <div className="row g-3 mt-3">

                <InfoBox
                  label="Capital"
                  value={
                    country.capital?.[0] ||
                    "N/A"
                  }
                />

                <InfoBox
                  label="Region"
                  value={
                    country.region
                  }
                />

                <InfoBox
                  label="Subregion"
                  value={
                    country.subregion ||
                    "N/A"
                  }
                />

                <InfoBox
                  label="Population"
                  value={
                    Number(
                      country.population || 0
                    ).toLocaleString()
                  }
                />

                <InfoBox
                  label="ISO Code"
                  value={
                    country.cca3 ||
                    "N/A"
                  }
                />

              </div>


              <Link
                to="/contact"
                className="btn btn-primary btn-lg mt-4"
              >
                Plan a Trip →
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}