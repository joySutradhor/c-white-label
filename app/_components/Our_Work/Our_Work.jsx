import React from 'react'
import Our_Recent_work from './Our_Recent_work/Our_Recent_work'
import Lets_Get_Started from '../Home/Lets_Get_Started/Lets_Get_Started'
import Navbar from '../Utilities/Navbar/Navbar'

const Our_Work = () => {
  return (
    <div>
      <Navbar heading="Our Work" subHeading="Home  >> Our Work" />
        <Our_Recent_work/>
        <Lets_Get_Started/>
      
    </div>
  )
}

export default Our_Work
