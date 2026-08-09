import { Link } from "react-router-dom";


export default function Signup() {

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-icon">
          ✈️
        </div>

        <h1>
          Create Account
        </h1>

        <p>
          Join Travel Vista
          and start exploring.
        </p>


        <form>

          <label>
            Full Name
          </label>

          <input
            type="text"
            placeholder="Your name"
            required
          />


          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            required
          />


          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Create a password"
            required
          />


          <label>
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Repeat password"
            required
          />


          <button
            className="btn btn-warning btn-lg w-100 mt-3"
          >
            Create Account
          </button>

        </form>


        <p className="mt-4">

          Already registered?

          {" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}