import {
  useEffect,
  useMemo,
  useState
} from "react";

import DestinationCard from "../components/DestinationCard";
import SearchBar from "../components/SearchBar";

import { getCountries } from "../services/api";


export default function Destinations() {

  const [countries, setCountries] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [region, setRegion] =
    useState("All");

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    async function load() {

      const data =
        await getCountries();

      setCountries(data);

      setLoading(false);

    }

    load();

  }, []);


  const filteredCountries =
    useMemo(() => {

      return countries

        .filter((country) => {

          if (region === "All") {
            return true;
          }

          return (
            country.region === region
          );

        })

        .filter((country) => {

          return country.name.common
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        })

        .sort((a, b) =>
          a.name.common.localeCompare(
            b.name.common
          )
        );

    }, [
      countries,
      search,
      region
    ]);


  return (

    <div className="page-bg">

      <section className="page-hero">

        <div className="container text-center">

          <span>
            🌎 DISCOVER THE WORLD
          </span>

          <h1>
            Explore Destinations
          </h1>

          <p>
            Search countries and discover
            useful travel information.
          </p>

        </div>

      </section>


      <section className="container pb-5">

        <SearchBar
          search={search}
          setSearch={setSearch}
          region={region}
          setRegion={setRegion}
        />


        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mt-5 mb-4">

          <div>

            <span className="eyebrow">
              COUNTRY EXPLORER
            </span>

            <h2>
              Countries
            </h2>

          </div>


          <span className="result-count">

            {filteredCountries.length}
            {" "}
            destinations

          </span>

        </div>


        {loading ? (

          <div className="loading-box">

            <div
              className="spinner-border text-primary"
              role="status"
            ></div>

            <p>
              Loading destinations...
            </p>

          </div>

        ) : filteredCountries.length > 0 ? (

          <div className="row g-4">

            {filteredCountries.map(
              (country) => (

                <DestinationCard
                  key={
                    country.cca3 ||
                    country.name.common
                  }
                  country={country}
                />

              )
            )}

          </div>

        ) : (

          <div className="empty-state">

            <div>
              🔎
            </div>

            <h3>
              No destinations found
            </h3>

            <p>
              Try another country or region.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => {
                setSearch("");
                setRegion("All");
              }}
            >
              Reset Filters
            </button>

          </div>

        )}

      </section>

    </div>

  );

}