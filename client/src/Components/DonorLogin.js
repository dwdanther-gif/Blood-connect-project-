import { Container,Form,FormGroup,Input,Label,Button, Row,Col} from "reactstrap";
import logo from "../Images/logo-t.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { loginDonor } from "../Features/DonorSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const DonorLogin = () => {
const [email,setemail] = useState("");
const [password,setpassword] = useState("");
const dispatch = useDispatch();
const navigate = useNavigate();
const donor = useSelector((state) => state.donors.donor);
const isSuccess = useSelector((state) => state.donors.isSuccess);
const isError = useSelector((state) => state.donors.isError);


const handleLogin = async () => {
    const donorData = {
        email: email,
        password: password,
    };

    try {
        await dispatch(loginDonor(donorData)).unwrap();
    }
    catch (error) {
        console.log(error);
    }
};

useEffect(() => {
    if (isSuccess && donor && donor.email) {
        navigate("/");
    }
    
}, [donor, isSuccess, navigate]);


  return (
    <div className="login">
      <Container>
      <Form>
        <Row>
          <Col md={3}>
            <img src={logo}/>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
          <FormGroup>
          <Label for="email">
        Email Address
      </Label>
        <Input
          id="email"
          name="email"
          placeholder="Enter email..."
          type="email"
          onChange={(e)=>setemail(e.target.value)}
        />
          </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
          <FormGroup>
          <Label for="password">
        Password
      </Label>
        <Input
          id="password"
          name="password"
          placeholder="Enter password..."
          type="password"
          onChange={(e)=>setpassword(e.target.value)}
        />
          </FormGroup>          
          </Col>
        </Row>
        <Row>
          <Col md={3}>
          <Button color="primary" onClick={()=>handleLogin()}> Login </Button>
          </Col>
        </Row>
        </Form>
        <p className="smalltext">
              No donor account? <Link to="/register">Create an account.</Link>
            </p>

      </Container>   
    </div>
  );
};

export default DonorLogin;
