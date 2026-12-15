import { Button,Input,Form, Container,Row,Col } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { saveCommunityUpdate } from "../Features/CommunityUpdateSlice";
const ShareCommunityUpdate = () => {
    const [updateMsg, setupdateMsg] = useState("");
    
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const email = useSelector((state) => state.donors.donor.email) 

  const handleCommunityUpdate = async () => {
    if (!updateMsg.trim()) {
      alert("Community update message is required."); // Display an alert or set an error state
      return; 
    }

    const updateData = {
      updateMsg: updateMsg,
      email: email,
    };

    dispatch(saveCommunityUpdate(updateData));
    setupdateMsg(""); 
  };

  return (
    <Container>
      <Row>
        <Col>
          <Input
            id="share"
            name="share"
            placeholder="Share a community update..."
            type="textarea"
            value={updateMsg}
            onChange={(e) => setupdateMsg(e.target.value)}

          /><br></br>
          <Button onClick={()=>handleCommunityUpdate()}> Share Update</Button>
        </Col>
      </Row>
    </Container>
    
  );
};

export default ShareCommunityUpdate;
