import React from 'react';
import OurWork from '../../Home/Our_Work/Our_Work';
import { workItems,} from '../../Home/Our_Work/Our_Work_Data';

const Our_Recent_Work = () => {
  return (
    <div className="mt-[50px] xl:mt-[150px] 2xl:mt-[180px]">
      <div className="">
        
        <OurWork
  workItems={workItems}
  
  showHeading={true}
  headingText="Our Recent Work"
/>

      </div>
    </div>
  );
};

export default Our_Recent_Work;
