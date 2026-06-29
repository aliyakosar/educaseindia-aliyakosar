import { Camera } from "lucide-react";
import "./AccountSettings.css";

function AccountSettings() {
  return (
    <div className="account-page">
      <div className="account-card">
        <div className="account-header">
          <h1>Account Settings</h1>
        </div>

        <div className="account-profile-row">
          <div className="account-avatar-wrap">
            <img
              src="https://i.pravatar.cc/120"
              alt="profile"
              className="account-avatar"
            />
            <button className="account-avatar-button">
              <Camera size={16} />
            </button>
          </div>

          <div className="account-details">
            <h2 className="account-name">Marry Doe</h2>
            <p className="account-email">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="account-description">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod
          tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.
        </p>

        <div className="account-divider" />
      </div>
    </div>
  );
}

export default AccountSettings;
