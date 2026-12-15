import React from "react"; 
import donorImage from "../Images/user.png"; 

const BloodConnectAbout = () => {
  return (
    <div>
      <h1 align="center">About BloodConnect</h1>
      <p>BloodConnect project developer: Dawood.</p>
      <p>Email: dwd@utas.edu.om</p>
      <img src={donorImage} alt="devimage" className="userImage"/>
      <button>Contact developer</button>
    </div>
  );
};

export default BloodConnectAbout;
