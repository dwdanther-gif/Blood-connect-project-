import logo from "../Images/logo-t.png";
import { Link } from "react-router-dom";
import CommunityUpdates from "./CommunityUpdates";
import ShareCommunityUpdate from "./ShareCommunityUpdate";
import DonorInformation from "./DonorInformation";
import { Container, Row, Col } from "reactstrap"; 
const DonorCommunityHome = () => {
  return (
    <>
    <Container>
      <Row className="donation-home-banner">
        <Col md={12}>
          <div className="donation-home-callout">
            <div>
              <h2>Ready to help save lives?</h2>
              <p>Start your BloodConnect donation journey.</p>
            </div>
            <Link to="/bloodtype" className="donation-primary-link">
              Donate Blood
            </Link>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={3}>
          <DonorInformation/>
        </Col>
        <Col md={9}>
          <ShareCommunityUpdate/>
        </Col>
      </Row>
      <Row>
        <Col md={3}>
        </Col>
        <Col md={9}>
        <CommunityUpdates/>
        </Col>
      </Row>
    </Container>
      
    </>
  );
};

export default DonorCommunityHome;
