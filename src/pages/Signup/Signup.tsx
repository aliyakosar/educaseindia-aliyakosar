import { useNavigate } from "react-router-dom";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const fullName = formData.get("fullName")?.toString().trim();
    const phoneNumber = formData.get("phoneNumber")?.toString().trim();
    const emailAddress = formData.get("emailAddress")?.toString().trim();
    const password = formData.get("password")?.toString();
    const agency = formData.get("agency")?.toString();

    if (!fullName || !phoneNumber || !emailAddress || !password || !agency) {
      alert("Please fill in all required fields.");
      return;
    }

    if (fullName.length < 2) {
      alert("Full name must be at least 2 characters.");
      return;
    }

    if (!/^\d{10}$/.test(phoneNumber)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    navigate("/account-settings");
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1 className="signup-title">
          Create your
          <br />
          PopX account
        </h1>

        <form onSubmit={handleSubmit} className="signup-form">
          <Input label="Full Name*" type="text" name="fullName" placeholder="Marry Doe" />
          <Input label="Phone number*" type="tel" name="phoneNumber" placeholder="9876543210" />
          <Input label="Email address*" type="email" name="emailAddress" placeholder="marry@gmail.com" />
          <Input label="Password*" type="password" name="password" placeholder="********" />
          <Input label="Company name" type="text" name="companyName" placeholder="Company" />

          <div className="signup-radio-group">
            <p className="signup-radio-label">
              Are you an Agency?<span className="signup-required">*</span>
            </p>
            <div className="signup-radio-row">
              <label className="signup-radio-option">
                <input type="radio" name="agency" value="yes" className="signup-radio" />
                Yes
              </label>
              <label className="signup-radio-option">
                <input type="radio" name="agency" value="no" className="signup-radio" />
                No
              </label>
            </div>
          </div>

          <Button type="submit" className="signup-button">
            Create account
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
