import "./App.css";
import BloodConnectFooter from "./Components/BloodConnectFooter";
import BloodConnectHeader from "./Components/BloodConnectHeader";
import DonorCommunityHome from "./Components/DonorCommunityHome";
import DonorLogin from "./Components/DonorLogin";
import DonorRegistration from "./Components/DonorRegistration";
import DonorProfile from "./Components/DonorProfile";
import BloodType from "./Components/bloodtype";
import HealthQuestion from "./Components/healthquestion";
import DonorDetails from "./Components/donatordetails";
import SelectDate from "./Components/selectdate";
import AppointmentConfirm from "./Components/appointmentcomfirm";
import HospitalDashboard from "./Components/hospitaldasboard";
import NotEligible from "./Components/noteligable";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container,Row,Col } from "reactstrap";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const BloodConnectApp = () => {
  const email = useSelector((state) => state.donors.donor?.email);
  return (
    <>
    <Container>
      <Router>
              <Row>
          {email ? (
            <>
              <BloodConnectHeader />
            </>
          ) : null}
        </Row>

      <Row className="main">
        <Routes>
          <Route
          path="/"
          element={email ? <DonorCommunityHome /> : <Navigate to="/login" />}
          />
          <Route path="/login" element={<DonorLogin/>}></Route>
          <Route path= "/profile" element={<DonorProfile/>}></Route>
          <Route path = "/register" element={<DonorRegistration/>}></Route>
          <Route path="/bloodtype" element={email ? <BloodType /> : <Navigate to="/login" />} />
          <Route path="/healthquestion" element={email ? <HealthQuestion /> : <Navigate to="/login" />} />
          <Route path="/donatordetails" element={email ? <DonorDetails /> : <Navigate to="/login" />} />
          <Route path="/selectdate" element={email ? <SelectDate /> : <Navigate to="/login" />} />
          <Route path="/appointmentconfirm" element={email ? <AppointmentConfirm /> : <Navigate to="/login" />} />
          <Route path="/hospitaldashboard" element={email ? <HospitalDashboard /> : <Navigate to="/login" />} />
          <Route path="/noteligible" element={email ? <NotEligible /> : <Navigate to="/login" />} />
        </Routes>
      </Row>
      <Row>
          {email ? (
            <>
              <BloodConnectFooter />
            </>
          ) : null}
      </Row>

      </Router>
    </Container>
      
    </>
  );
};

export default BloodConnectApp;
