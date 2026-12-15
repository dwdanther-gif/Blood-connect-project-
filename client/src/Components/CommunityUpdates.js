import { useSelector} from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getCommunityUpdates,deleteCommunityUpdate} from "../Features/CommunityUpdateSlice";
import { Table,Button} from "reactstrap";
import { Link,useNavigate } from "react-router-dom"; 
import moment from "moment";
const CommunityUpdates = () => {
  const communityUpdates = useSelector((state) => state.communityUpdates.communityUpdates);
  const email = useSelector((state) => state.donors.donor.email);
  const donorId = useSelector((state) => state.donors.donor._id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleDelete=(updateId)=>
  {
    dispatch(deleteCommunityUpdate(updateId));
  }
  useEffect(() => {
  dispatch(getCommunityUpdates());
}, [dispatch]);

  return (
    <div className="postsContainer">
      <Table className="table table-striped">
        <tbody>
          {communityUpdates.map((update)=>(
          <tr key = {update._id}>
            <td>
              {update.email}
            </td>
            <td>
              {update.updateMsg}
            </td>
            <td>
              {moment(update.createdAt).fromNow()}
            </td>
            <td>
              {email === update.email && (
              <Button color = "danger" 
              onClick={() => handleDelete(update._id)}> Delete</Button>
              )}
              </td>
          </tr>
          ))}
          
        </tbody>
      </Table>
    </div> 
  );
};

export default CommunityUpdates;
