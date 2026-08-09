import { Link } from "react-router-dom";


export default function Login() {

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-icon">
          🌍
        </div>

        <h1>
          Welcome Back
        </h1>

        <p>
          Login to continue your
          travel journey.
        </p>


        <form>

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
            placeholder="••••••••"
            required
          />


          <button
            className="btn btn-primary btn-lg w-100 mt-3"
          >
            Login
          </button>

        </form>


        <p className="mt-4">

          Don't have an account?

          {" "}

          <Link to="/signup">
            Sign Up
          </Link>

        </p>

      </div>

    </div>

  );

}