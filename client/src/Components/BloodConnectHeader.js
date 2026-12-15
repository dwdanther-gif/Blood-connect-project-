import { Container, Nav,NavItem, NavLink, Navbar} from "reactstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logoutDonor } from "../Features/DonorSlice";

import logo from "../Images/logo-t.png";

const BloodConnectHeader = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const handlelogout = async () => {
  dispatch(logoutDonor());
  await new Promise((resolve) => setTimeout(resolve, 100));
  navigate("/login"); //redirect to login page route.
};

  return (
    <Container>
      <Navbar className="my-link">
        <Nav>
          <NavItem>
            <Link to="/">
               <img src={logo}></img>
            </Link>
          </NavItem>
          <NavItem>
            <Link to="/" className="my-link">
               Home
            </Link>
          </NavItem> 
          <NavItem>
            <Link to="/bloodtype" className="my-link">
              Donate Blood
            </Link>
          </NavItem>
          <NavItem>
            <Link to="/profile" className="my-link">
              Donor Profile
            </Link>
          </NavItem> 
          <NavItem>
            <Link onClick={handlelogout} className="my-link">Logout</Link>
          </NavItem>  
        </Nav>
      </Navbar>

    </Container>
  );
};

export default BloodConnectHeader;
