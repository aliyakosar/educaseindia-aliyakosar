import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="home-card">
        <h1 className="home-title">Welcome to PopX</h1>

        <p className="home-copy">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <Link to="/signup" className="home-primary-button">
          Create Account
        </Link>

        <Link to="/signin" className="home-secondary-button">
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
}

export default Home;
