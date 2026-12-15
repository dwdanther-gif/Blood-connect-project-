
import { useState,useEffect } from "react";
import axios from "axios";

const DonorLocation=()=>{
const [ip, setIp] = useState(null); 
const [geoData, setGeoData] = useState(null); 

  const fetchIpAddress = async () => {
    try {
      const response = await axios.get("https://api.ipify.org?format=json");
      setIp(response.data.ip); 
    } catch (error) {
      console.error("Error fetching IP address:", error.message);
    }
  };

    const getGeoLocationData = async () => {
    if (!ip) return; 
    try {
      const response = await axios.get(
        `https://geo.ipify.org/api/v2/country,city?apiKey=at_IaPJupJYemXXk8SoZvjeq72FUaNca&ipAddress=${ip}`
      );
      setGeoData(response.data);
      console.log("GeoLocation Data:", response.data);
    } catch (error) {
      console.error("Error fetching geolocation data:", error.message);
    }
  };

    useEffect(() => {
    fetchIpAddress();
  }, []);

  useEffect(() => {
    if (ip) {
      getGeoLocationData();
    }
  }, [ip]);

    return(
    <div>
      <br></br>
      {ip ? <p>IP Address: {ip}</p> : <p>Loading IP address...</p>}
      {geoData ? (
        <div>
          Country: {geoData.location.country}
          <br></br>
          Region: {geoData.location.region}
        </div>
      ) : (
        <p>Loading Geolocation Data...</p>
      )}
    </div>
    );
}

export default DonorLocation;
