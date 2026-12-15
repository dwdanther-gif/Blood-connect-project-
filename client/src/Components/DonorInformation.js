
import defaultDonorImage from "../Images/user.png";
import { useSelector } from "react-redux";
import DonorLocation from "./DonorLocation";
const DonorInformation = () => {
  const donor = useSelector((state) => state.donors.donor);

  const picURL = donor?.profilePic
    ? `http://localhost:3001/uploads/${donor.profilePic}`
    : defaultDonorImage;

  return (
    <div>
      <img
        src={picURL}
        className="userImage"
        alt="Donor Profile"
      />
      <p>
        {donor?.name}
        <br />
        {donor?.email}
      </p>
      <DonorLocation/>
    </div>
  );
};

export default DonorInformation;

