import {Form,FormGroup,Input,Label,Button,Container,Row,Col,} from "reactstrap";
import {donorSchemaValidation} from "../Validations/DonorValidations";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { registerDonor} from "../Features/DonorSlice";
import { useNavigate } from "react-router-dom";

const DonorRegistration = () => {
const [name,setname] = useState("");
const [email,setemail] = useState("");
const [password,setpassword] = useState("");
const [confirmPassword,setconfirmPassword] = useState("");
const dispatch = useDispatch();
const navigate = useNavigate();
const{register,
      handleSubmit,
      formState :{errors},
} = useForm({
  resolver:yupResolver(donorSchemaValidation)
});
const onSubmit = async (data)=>
{
  try
  {
    const donorData= {
      name:data.name,
      email:data.email,
      password:data.password,
    }
    await dispatch(registerDonor(donorData)).unwrap();
    console.log("Donor Form Data",data);
    alert("Donor information inserted successfully!");
    navigate("/login");
  }
  catch(error)
  {
    console.log(error);
    alert(error.message);
  }
  
}

const donorList = useSelector((state)=>state.donors.donor);
  return (
    <Container fluid>
      <Row className="formrow">
        <Col className="columndiv1" >
          <Form className="div-form" onSubmit={handleSubmit(onSubmit)}>
            <section className="form">
              <FormGroup className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter donor name..."
                  {...register("name",
                  {onChange:(e)=>setname(e.target.value)})}
                />
                <p className="error">{errors.name?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="email"
                  placeholder="Enter donor email..."
                  {...register("email",
                  {onChange:(e)=>setemail(e.target.value)})}
                />
                <p className="error">{errors.email?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter your password..."      
                  {...register("password",
                    {onChange:(e)=>setpassword(e.target.value)}
                  )}          
                />
                 <p className="error">{errors.password?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  placeholder="Confirm your password..."     
                  {...register("confirmPassword",
                    {onChange:(e)=>setconfirmPassword(e.target.value)}
                  )}           
                />    
                <p className="error">{errors.confirmPassword?.message}</p>             
              </FormGroup>
              <Button type="submit" color="primary" className="button">
                Create Account
              </Button>
            </section>
          </Form>
        </Col>
      </Row>
      
    </Container>
  );
};
export default DonorRegistration;