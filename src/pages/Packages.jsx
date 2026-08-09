import { Link } from "react-router-dom";

const packages = [

  {
    title: "Beach Escape",
    place: "Maldives",
    price: "₹49,999",
    icon: "🏝️",
    text: "5 days / 4 nights with resort stay and island experiences."
  },

  {
    title: "European Dream",
    place: "Paris • Switzerland",
    price: "₹89,999",
    icon: "🗼",
    text: "7 days / 6 nights covering iconic European attractions."
  },

  {
    title: "Dubai Adventure",
    place: "Dubai",
    price: "₹59,999",
    icon: "🏙️",
    text: "5 days / 4 nights with city tours and desert safari."
  }

];


export default function Packages() {

  return (

    <div className="page-bg">

      <section className="page-hero">

        <div className="container text-center">

          <span>
            ✈️ TRAVEL PACKAGES
          </span>

          <h1>
            Choose Your Adventure
          </h1>

          <p>
            Sample packages for different
            travel styles.
          </p>

        </div>

      </section>


      <section className="container pb-5">

        <div className="row g-4">

          {packages.map((item) => (

            <div
              className="col-md-6 col-lg-4"
              key={item.title}
            >

              <div className="package-card h-100">

                <div className="package-icon">
                  {item.icon}
                </div>

                <span>
                  {item.place}
                </span>

                <h2>
                  {item.title}
                </h2>

                <p>
                  {item.text}
                </p>

                <div className="price">
                  {item.price}
                </div>

                <Link
                  to="/contact"
                  className="btn btn-primary w-100"
                >
                  Enquire Now
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>

  );

}

