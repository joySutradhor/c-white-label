import React from "react";
import Navbar from "../Utilities/Navbar/Navbar";
import ServicesSection from "./Top_Notch_Service/Top_Notch_Service";
import WorkProcess from "./Our_work_Process/Our_work_Process";
import Engagements from "./Engagements/Engagements";
import Lets_Get_Started from "../Home/Lets_Get_Started/Lets_Get_Started";



const Service = () => {
  return (
    <div>
      <Navbar heading="Our service" subHeading="Home  >> Service" />
      <ServicesSection/>
      <WorkProcess/>
      <Engagements/>
      <Lets_Get_Started/>
      
      
      
    </div>
  );
};

export default Service;
