import { useState } from "react";


export default function Contact() {

  const [submitted, setSubmitted] =
    useState(false);


  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(true);

  }


  return (

    <div className="page-bg">

      <section className="page-hero">

        <div className="container text-center">

          <span>
            💌 GET IN TOUCH
          </span>

          <h1>
            Plan Your Next Journey
          </h1>

          <p>
            Tell us where you want to go.
          </p>

        </div>

      </section>


      <section className="container pb-5">

        <div className="form-card">

          <div className="row g-5">

            <div className="col-lg-5">

              <span className="eyebrow">
                CONTACT US
              </span>

              <h2>
                Let's plan your
                dream trip.
              </h2>

              <p>
                Send your travel requirements
                and we will get back to you.
              </p>

              <div className="contact-list">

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


            <div className="col-lg-7">

              {submitted && (

                <div className="alert alert-success">

                  ✅ Your enquiry has been
                  submitted successfully!

                </div>

              )}


              <form
                onSubmit={handleSubmit}
              >

                <div className="row g-3">

                  <div className="col-md-6">

                    <label>
                      Name
                    </label>

                    <input
                      className="form-control form-control-lg"
                      required
                      placeholder="Your name"
                    />

                  </div>


                  <div className="col-md-6">

                    <label>
                      Email
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      required
                      placeholder="you@example.com"
                    />

                  </div>


                  <div className="col-12">

                    <label>
                      Destination
                    </label>

                    <input
                      className="form-control form-control-lg"
                      placeholder="Where do you want to go?"
                    />

                  </div>


                  <div className="col-12">

                    <label>
                      Message
                    </label>

                    <textarea
                      className="form-control"
                      rows="5"
                      required
                      placeholder="Tell us about your trip..."
                    ></textarea>

                  </div>


                  <div className="col-12">

                    <button
                      className="btn btn-primary btn-lg"
                    >
                      Send Enquiry ✈️
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>

  );

}