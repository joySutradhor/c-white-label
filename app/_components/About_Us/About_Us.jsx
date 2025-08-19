import React from 'react'
import Crafting_Digital_Excellence from './Crafting_Digital_Excellence/Crafting_Digital_Excellence'
import Our_Legacy from './Our_Legacy/Our_Legacy'
import Our_Recent_Work from './Our_Recent_Work/Our_Recent_Work'
import Lets_Get_Started from './Lets_Get_Started/Lets_Get_Started'
import Navbar from '../Utilities/Navbar/Navbar'

const About_Us = () => {
  return (
    <div>
      <Navbar heading="About" subHeading="Home >> About Us"/>
      <Crafting_Digital_Excellence/>
      <Our_Legacy/>
      <Our_Recent_Work/>
      <Lets_Get_Started/>
    </div>
  )
}

export default About_Us
