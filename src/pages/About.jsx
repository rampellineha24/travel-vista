export default function About() {

  return (

    <div className="page-bg">

      <section className="page-hero">

        <div className="container text-center">

          <span>
            💙 ABOUT TRAVEL VISTA
          </span>

          <h1>
            Travel Starts With Curiosity
          </h1>

          <p>
            Discover the world through
            Travel Vista.
          </p>

        </div>

      </section>


      <section className="container py-5">

        <div className="about-card">

          <div className="row g-5 align-items-center">

            <div className="col-lg-6">

              <span className="eyebrow">
                OUR STORY
              </span>

              <h2>
                One place to discover
                the world.
              </h2>

              <p>
                Travel Vista is a modern
                travel and tourism website
                built using React and Vite.
              </p>

              <p>
                The project demonstrates
                reusable components,
                React Router, Bootstrap 5,
                API integration,
                search and filtering.
              </p>

              <p>
                Country information is
                retrieved from the
                REST Countries API.
              </p>

            </div>


            <div className="col-lg-6">

              <div className="about-stats">

                <div>
                  <strong>
                    React
                  </strong>
                  <span>
                    Component-based UI
                  </span>
                </div>

                <div>
                  <strong>
                    Vite
                  </strong>
                  <span>
                    Fast development
                  </span>
                </div>

                <div>
                  <strong>
                    Bootstrap 5
                  </strong>
                  <span>
                    Responsive design
                  </span>
                </div>

                <div>
                  <strong>
                    REST API
                  </strong>
                  <span>
                    Country information
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>

  );

}