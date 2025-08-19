import React from 'react'
import OurWork from '../../Home/Our_Work/Our_Work'
import { workItems, leftArrow, rightArrow } from   '../../Home/Our_Work/Our_Work_Data'

const Our_Recent_Work = () => {
  return (
    <div className="px-4 py-12">
         <h2 className="text-3xl md:text-4xl font-bold mb-14 text-center">
           Our Recent Work
         </h2>
         <OurWork
           workItems={workItems}
           leftArrow={leftArrow}
           rightArrow={rightArrow}
         />
       </div>
  )
}

export default Our_Recent_Work
