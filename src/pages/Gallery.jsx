import { useState } from "react";

import paris from "../assets/paris.jpg";
import bali from "../assets/bali.jpg";
import dubai from "../assets/dubai.jpg";
import goa from "../assets/goa.jpg";
import maldives from "../assets/maldives.jpg";
import switzerland from "../assets/switzerland.jpg";


const gallery = [

  {
    name: "Paris",
    image: paris,
    region: "Europe"
  },

  {
    name: "Bali",
    image: bali,
    region: "Asia"
  },

  {
    name: "Dubai",
    image: dubai,
    region: "Asia"
  },

  {
    name: "Goa",
    image: goa,
    region: "India"
  },

  {
    name: "Maldives",
    image: maldives,
    region: "Asia"
  },

  {
    name: "Switzerland",
    image: switzerland,
    region: "Europe"
  }

];


export default function Gallery() {

  const [selected, setSelected] =
    useState(null);


  return (

    <div className="page-bg">

      <section className="page-hero">

        <div className="container text-center">

          <span>
            📸 TRAVEL MOMENTS
          </span>

          <h1>
            Explore Our Gallery
          </h1>

          <p>
            Click any destination
            to view the image.
          </p>

        </div>

      </section>


      <section className="container pb-5">

        <div className="row g-4">

          {gallery.map((place) => (

            <div
              className="col-sm-6 col-lg-4"
              key={place.name}
            >

              <button
                className="gallery-card"
                onClick={() =>
                  setSelected(place)
                }
              >

                <img
                  src={place.image}
                  alt={place.name}
                />


                <div className="gallery-caption">

                  <span>
                    {place.region}
                  </span>

                  <h3>
                    {place.name}
                  </h3>

                  <small>
                    Click to view ⤢
                  </small>

                </div>

              </button>

            </div>

          ))}

        </div>

      </section>


      {selected && (

        <div
          className="gallery-modal"
          onClick={() =>
            setSelected(null)
          }
        >

          <button
            className="modal-close"
            onClick={() =>
              setSelected(null)
            }
          >
            ×
          </button>


          <div
            className="modal-image-box"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <img
              src={selected.image}
              alt={selected.name}
            />

            <div className="modal-caption">

              <h3>
                {selected.name}
              </h3>

              <p>
                {selected.region}
                {" • "}
                Travel Vista Gallery
              </p>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}