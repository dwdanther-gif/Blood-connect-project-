import { Container, Button } from "reactstrap";
import { useLocation, useNavigate } from "react-router-dom";

const NotEligible = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reason = location.state?.reason;

  return (
    <Container className="donation-page">
      <div className="donation-panel not-eligible-panel">
        <div className="not-eligible-icon">!</div>
        <div className="donation-heading">
          <h2>You may not be eligible to donate right now</h2>
          <p>
            {reason ||
              "Based on your answers, please speak with the donation staff before continuing."}
          </p>
        </div>

        <p className="donation-note">
          This questionnaire is only a preliminary check. A qualified healthcare
          professional or donation staff member must make the final eligibility decision.
        </p>

        <Button
          className="donation-primary-button"
          onClick={() => navigate("/")}
        >
          Return to Home
        </Button>
      </div>
    </Container>
  );
};

export default NotEligible;
