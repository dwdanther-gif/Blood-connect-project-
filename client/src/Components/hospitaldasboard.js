import { Container, Button } from "reactstrap";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const HospitalDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appointmentData = location.state;

  if (!appointmentData?.hospital || !appointmentData?.appointment) {
    return <Navigate to="/bloodtype" replace />;
  }

  const donorName = appointmentData.donorDetails?.name || "Donor";
  const displayDate = new Date(
    `${appointmentData.appointment.date}T00:00:00`
  ).toLocaleDateString();

  return (
    <Container className="donation-page">
      <div className="donation-panel hospital-dashboard-panel">
        <div className="hospital-dashboard-title">
          <span className="hospital-title-icon">▦</span>
          <h2>Hospital Dashboard</h2>
        </div>

        <div className="hospital-appointment-card">
          <h3>Donation appointment</h3>
          <div className="hospital-appointment-details">
            <p><strong>Hospital:</strong> {appointmentData.hospital}</p>
            <p><strong>Date:</strong> {displayDate}</p>
            <p><strong>Time:</strong> {appointmentData.appointment.time}</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="hospital-donor-table">
            <thead>
              <tr>
                <th>Donor</th>
                <th>Blood type</th>
                <th>Hospital</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{donorName}</td>
                <td>{appointmentData.bloodType}</td>
                <td>{appointmentData.hospital}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Button
          className="donation-secondary-button"
          onClick={() => navigate("/")}
        >
          Back to Home
        </Button>
      </div>
    </Container>
  );
};

export default HospitalDashboard;
