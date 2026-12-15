import { useState } from "react";
import { Container, Button } from "reactstrap";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const HealthQuestion = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bloodType = location.state?.bloodType;

  const [answers, setAnswers] = useState({
    feelingWell: "",
    recentDonation: "",
    recentIllness: "",
  });

  if (!bloodType) {
    return <Navigate to="/bloodtype" replace />;
  }

  const handleAnswer = (question, answer) => {
    setAnswers({ ...answers, [question]: answer });
  };

  const handleContinue = () => {
    if (!answers.feelingWell || !answers.recentDonation || !answers.recentIllness) {
      alert("Please answer all health questions.");
      return;
    }

    const screeningData = {
      bloodType: bloodType,
      healthAnswers: answers,
    };

    if (
      answers.feelingWell === "Yes" &&
      answers.recentDonation === "No" &&
      answers.recentIllness === "No"
    ) {
      navigate("/donatordetails", { state: screeningData });
    } else {
      navigate("/noteligible", {
        state: {
          ...screeningData,
          reason: "Your answers indicate that you should speak with donation staff before donating.",
        },
      });
    }
  };

  return (
    <Container className="donation-page">
      <div className="donation-panel">
        <div className="donation-heading">
          <h2>A few health questions</h2>
          <p>Help us keep donors and recipients safe.</p>
        </div>

        <div className="health-question-list">
          <div className="health-question-row">
            <span className="health-question-icon">♥</span>
            <span className="health-question-text">Feeling well today?</span>
            <div className="health-answer-buttons">
              <Button
                outline={answers.feelingWell !== "Yes"}
                className={answers.feelingWell === "Yes" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("feelingWell", "Yes")}
              >
                Yes
              </Button>
              <Button
                outline={answers.feelingWell !== "No"}
                className={answers.feelingWell === "No" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("feelingWell", "No")}
              >
                No
              </Button>
            </div>
          </div>

          <div className="health-question-row">
            <span className="health-question-icon">▦</span>
            <span className="health-question-text">
              Recent donation in the last 3 months?
            </span>
            <div className="health-answer-buttons">
              <Button
                outline={answers.recentDonation !== "Yes"}
                className={answers.recentDonation === "Yes" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("recentDonation", "Yes")}
              >
                Yes
              </Button>
              <Button
                outline={answers.recentDonation !== "No"}
                className={answers.recentDonation === "No" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("recentDonation", "No")}
              >
                No
              </Button>
            </div>
          </div>

          <div className="health-question-row">
            <span className="health-question-icon">✚</span>
            <span className="health-question-text">
              Recent illness or treatment?
            </span>
            <div className="health-answer-buttons">
              <Button
                outline={answers.recentIllness !== "Yes"}
                className={answers.recentIllness === "Yes" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("recentIllness", "Yes")}
              >
                Yes
              </Button>
              <Button
                outline={answers.recentIllness !== "No"}
                className={answers.recentIllness === "No" ? "answer-selected" : "answer-button"}
                onClick={() => handleAnswer("recentIllness", "No")}
              >
                No
              </Button>
            </div>
          </div>
        </div>

        <p className="donation-note">
          This is a preliminary questionnaire. Donation staff will confirm your eligibility.
        </p>

        <Button className="donation-primary-button" onClick={handleContinue}>
          Check answers
        </Button>
      </div>
    </Container>
  );
};

export default HealthQuestion;
