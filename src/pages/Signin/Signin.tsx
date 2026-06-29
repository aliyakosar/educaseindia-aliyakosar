import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import "./Signin.css";

function Signin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length >= 6;

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!isFormValid) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      alert("Password must be at least 6 characters.");
      return;
    }

    navigate("/account-settings");
  }

  return (
    <div className="signin-page">
      <div className="signin-card">
        <h1 className="signin-title">
          Signin to your
          <br />
          PopX account
        </h1>

        <p className="signin-copy">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <form onSubmit={handleSubmit} className="signin-form">
          <Input
            label="Email Address"
            type="email"
            name="emailAddress"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" className={`signin-button ${isFormValid ? "signin-button-active" : ""}`}>
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Signin;
