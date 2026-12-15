import {Form,FormGroup,Input,Label,Button,Container,Row,Col,} from "reactstrap";
import {donorSchemaValidation} from "../Validations/DonorValidations";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateDonorProfile } from "../Features/DonorSlice";
import {useParams} from "react-router-dom";
const UpdateDonorProfile = () => {
  const {donor_email,donor_name,donor_password} =useParams();
  const [name,setname] = useState(donor_name);
  const [email,setemail] = useState(donor_email);
  const [password,setpassword] = useState(donor_password);
  const [confirmPassword,setconfirmPassword] = useState(donor_password);
const{register,
      handleSubmit,
      formState :{errors},
} = useForm({
  resolver:yupResolver(donorSchemaValidation)
});
const dispatch= useDispatch();
const handleUpdate=(data)=>
{
    const donorData= {
      name:data.name,
      email:data.email,
      password:data.password,
    }
    dispatch(updateDonorProfile(donorData));
    alert("Update Sucessfully!")
}
    return (
    <Container>
      <Row className="formrow">
        <Col className="columndiv1" >
          <Form className="div-form" onSubmit={handleSubmit(handleUpdate)}>
            <section className="form">
              <FormGroup className="form-group">
                <h1>Update Donor Profile</h1>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  value = {name}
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
                  value={email} readOnly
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
                  value = {password}      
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
                  value = {password}     
                  {...register("confirmPassword",
                    {onChange:(e)=>setconfirmPassword(e.target.value)}
                  )}           
                />    
                <p className="error">{errors.confirmPassword?.message}</p>             
              </FormGroup>
              <Button color="primary" className="button">
                Update Donor Profile
              </Button>
            </section>
          </Form>
        </Col>
      </Row>
      </Container>
      );
}
export default UpdateDonorProfile;
