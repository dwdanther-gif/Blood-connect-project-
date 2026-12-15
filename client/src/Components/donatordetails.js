import { useState } from "react";
import { Container, Button, Input, Label } from "reactstrap";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const DonorDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const donor = useSelector((state) => state.donors.donor);
  const screeningData = location.state;

  const [civilId, setCivilId] = useState("");
  const [gender, setGender] = useState("");
  const [goodHealth, setGoodHealth] = useState("");
  const [agree, setAgree] = useState(false);

  if (!screeningData?.bloodType || !screeningData?.healthAnswers) {
    return <Navigate to="/bloodtype" replace />;
  }

  const handleContinue = () => {
    if (!civilId || !gender || !goodHealth || !agree) {
      alert("Please complete all details and agree to the rules and privacy policy.");
      return;
    }

    if (goodHealth === "No") {
      navigate("/noteligible", {
        state: {
          ...screeningData,
          reason: "You answered that you are not in good health today. Please speak with donation staff.",
        },
      });
      return;
    }

    navigate("/selectdate", {
      state: {
        ...screeningData,
        donorDetails: {
          name: donor?.name || "Donor",
          email: donor?.email || "",
          civilId: civilId,
          gender: gender,
          goodHealth: goodHealth,
        },
      },
    });
  };

  return (
    <Container className="donation-page">
      <div className="donation-panel donor-details-panel">
        <div className="donation-heading donation-heading-left">
          <h2>Donor details</h2>
        </div>

        <div className="donor-detail-field">
          <Label for="civilId">Civil ID number</Label>
          <Input
            id="civilId"
            type="text"
            value={civilId}
            onChange={(e) => setCivilId(e.target.value)}
          />
        </div>

        <div className="donor-detail-field">
          <Label>Gender</Label>
          <div className="donor-radio-group">
            <Label>
              <Input
                type="radio"
                name="gender"
                value="Male"
                checked={gender === "Male"}
                onChange={(e) => setGender(e.target.value)}
              />
              Male
            </Label>
            <Label>
              <Input
                type="radio"
                name="gender"
                value="Female"
                checked={gender === "Female"}
                onChange={(e) => setGender(e.target.value)}
              />
              Female
            </Label>
          </div>
        </div>

        <div className="donor-detail-field">
          <Label>Are you in good health today?</Label>
          <div className="donor-radio-group">
            <Label>
              <Input
                type="radio"
                name="goodHealth"
                value="Yes"
                checked={goodHealth === "Yes"}
                onChange={(e) => setGoodHealth(e.target.value)}
              />
              Yes
            </Label>
            <Label>
              <Input
                type="radio"
                name="goodHealth"
                value="No"
                checked={goodHealth === "No"}
                onChange={(e) => setGoodHealth(e.target.value)}
              />
              No
            </Label>
          </div>
        </div>

        <div className="donor-policy-row">
          <Input
            type="checkbox"
            id="agree"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <Label for="agree">
            I agree to the <a href="/rules" onClick={(e) => e.preventDefault()}>rules and privacy policy</a>.
          </Label>
        </div>

        <Button className="donation-primary-button" onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </Container>
  );
};

export default DonorDetails;
