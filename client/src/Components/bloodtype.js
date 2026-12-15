import { useState } from "react";
import { Container, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";

const bloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const BloodType = () => {
  const [bloodType, setBloodType] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (bloodType) {
      navigate("/healthquestion", { state: { bloodType: bloodType } });
    }
  };

  return (
    <Container className="donation-page">
      <div className="donation-panel">
        <div className="donation-heading">
          <h2>What is your blood type?</h2>
          <p>Select your blood type to continue</p>
        </div>

        <div className="blood-type-grid">
          {bloodTypes.map((type) => (
            <button
              type="button"
              key={type}
              className={
                bloodType === type
                  ? "blood-type-card blood-type-selected"
                  : "blood-type-card"
              }
              onClick={() => setBloodType(type)}
            >
              <span className="blood-drop-icon"></span>
              <span>{type}</span>
            </button>
          ))}
        </div>

        <Button
          className="donation-primary-button"
          onClick={handleContinue}
          disabled={!bloodType}
        >
          Continue
        </Button>
      </div>
    </Container>
  );
};

export default BloodType;
