import { useState } from "react";
import { Container, Button, Input, Label } from "reactstrap";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const hospitals = [
  "Ibra Hospital",
  "Sultan Qaboos Hospital",
  "Nizwa Hospital",
  "Sohar Hospital",
  "Dhofar Hospital",
];

const AppointmentConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appointmentData = location.state;
  const [hospital, setHospital] = useState("");

  if (!appointmentData?.appointment || !appointmentData?.donorDetails) {
    return <Navigate to="/bloodtype" replace />;
  }

  const handleViewAppointment = () => {
    if (!hospital) {
      alert("Please select a hospital.");
      return;
    }

    navigate("/hospitaldashboard", {
      state: {
        ...appointmentData,
        hospital: hospital,
      },
    });
  };

  const displayDate = new Date(
    `${appointmentData.appointment.date}T00:00:00`
  ).toLocaleDateString();

  return (
    <Container className="donation-page">
      <div className="donation-panel appointment-confirm-panel">
        <div className="appointment-success-icon">✓</div>
        <div className="donation-heading">
          <h2>Appointment Confirmed!</h2>
          <p>Your blood donation appointment has been booked.</p>
        </div>

        <div className="appointment-summary">
          <div className="appointment-summary-row">
            <span className="appointment-summary-icon">🏥</span>
            <Label for="hospital">Select hospital</Label>
            <Input
              id="hospital"
              type="select"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
            >
              <option value="">Select a hospital</option>
              {hospitals.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </Input>
          </div>

          <div className="appointment-summary-row">
            <span className="appointment-summary-icon">▦</span>
            <span>Date</span>
            <strong>{displayDate}</strong>
          </div>

          <div className="appointment-summary-row">
            <span className="appointment-summary-icon">◷</span>
            <span>Time</span>
            <strong>{appointmentData.appointment.time}</strong>
          </div>

          <div className="appointment-summary-row">
            <span className="appointment-summary-icon">🩸</span>
            <span>Blood type</span>
            <strong>{appointmentData.bloodType}</strong>
          </div>
        </div>

        <Button className="donation-primary-button" onClick={handleViewAppointment}>
          View appointment
        </Button>
        <p className="donation-note">
          Final donation eligibility is confirmed by hospital staff.
        </p>
      </div>
    </Container>
  );
};

export default AppointmentConfirm;
