import React from 'react'
import Redy_To_Transform from './Redy_To_Transform/Redy_To_Transform'
import Lets_Get_started from './Lets_Get_started/Lets_Get_started'
import Navbar from '../Utilities/Navbar/Navbar'

const Contact_us = () => {
  return (
    <div>
      <Navbar heading="Contact Us" subHeading="Home  >> Contact Us" />
      <Redy_To_Transform/>
      <Lets_Get_started/>
      
    </div>
  )
}

export default Contact_us
