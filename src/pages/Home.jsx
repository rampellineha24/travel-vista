import { Link } from "react-router-dom";

import hero from "../assets/hero.jpg";
import paris from "../assets/paris.jpg";
import bali from "../assets/bali.jpg";
import dubai from "../assets/dubai.jpg";
import goa from "../assets/goa.jpg";

import "../styles/Home.css";


const places = [

  {
    image: paris,
    name: "Paris",
    text: "Romance, art and iconic streets."
  },

  {
    image: bali,
    name: "Bali",
    text: "Tropical beaches and peaceful escapes."
  },

  {
    image: dubai,
    name: "Dubai",
    text: "Luxury, adventure and futuristic views."
  },

  {
    image: goa,
    name: "Goa",
    text: "Beaches, food and unforgettable vibes."
  }

];


export default function Home() {

  return (

    <>

      <section
        className="hero-section"
        style={{
          backgroundImage:
            `linear-gradient(
              rgba(5,20,55,.48),
              rgba(5,20,55,.60)
            ),
            url(${hero})`
        }}
      >

        <div className="container hero-content text-center">

          <span className="hero-badge">
            ✈️ YOUR NEXT ADVENTURE STARTS HERE
          </span>


          <h1>

            Explore the World.

            <br />

            <span>
              Live the Journey.
            </span>

          </h1>


          <p>

            Discover destinations,
            explore countries and
            plan your dream trip
            with Travel Vista.

          </p>


          <div className="d-flex justify-content-center gap-3 flex-wrap">

            <Link
              to="/destinations"
              className="btn btn-warning btn-lg px-4"
            >
              Explore Destinations
            </Link>


            <Link
              to="/packages"
              className="btn btn-outline-light btn-lg px-4"
            >
              View Packages
            </Link>

          </div>

        </div>

      </section>



      <section className="section-padding">

        <div className="container">

          <div className="section-heading text-center">

            <span>
              TRAVEL INSPIRATION
            </span>

            <h2>
              Popular Escapes
            </h2>

            <p>
              Beautiful places for your next
              unforgettable journey.
            </p>

          </div>


          <div className="row g-4">

            {places.map((place) => (

              <div
                className="col-sm-6 col-lg-3"
                key={place.name}
              >

                <div className="home-place-card">

                  <img
                    src={place.image}
                    alt={place.name}
                  />

                  <div className="place-overlay">

                    <h3>
                      {place.name}
                    </h3>

                    <p>
                      {place.text}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>



      <section className="why-section">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="eyebrow">
                WHY TRAVEL VISTA?
              </span>

              <h2>
                Everything you need
                to discover the world.
              </h2>

              <p>
                Search countries, filter destinations,
                view country information and explore
                our travel gallery.
              </p>

              <Link
                to="/destinations"
                className="btn btn-primary"
              >
                Start Exploring →
              </Link>

            </div>


            <div className="col-lg-6">

              <div className="feature-grid">

                <div>
                  <strong>
                    🌎 195+
                  </strong>
                  <span>
                    Countries to discover
                  </span>
                </div>

                <div>
                  <strong>
                    🔎 Smart Search
                  </strong>
                  <span>
                    Find destinations quickly
                  </span>
                </div>

                <div>
                  <strong>
                    🗺️ Region Filter
                  </strong>
                  <span>
                    Explore by region
                  </span>
                </div>

                <div>
                  <strong>
                    📱 Responsive
                  </strong>
                  <span>
                    Works on mobile and desktop
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>

  );

}