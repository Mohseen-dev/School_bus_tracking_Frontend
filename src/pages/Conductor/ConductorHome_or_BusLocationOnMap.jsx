import React, { useState } from 'react'
import QuickHomeOverview from '../../components/QuickHomeOverview'

const ConductorHome_or_BusLocationOnMap = () => {
    const[busStarted,setBusStarted] = useState(false);
  return (
    <div className='bg-red-e500 relative '>
    <div className="BusLocationOnMapDiv bg-green-r400 text-center flex justify-center items-center h-[calc(100vh-6.5rem)] ">
        {busStarted?<p className='text-5xl font-semibold'>Bus location show on Map </p>:<p className='text-5xl font-semibold'>Bus Started at 6 AM</p>}
    </div>
    <div className="HomeQuickOverviewWrap absolute bottom-1/15 w-full ">
        <QuickHomeOverview isBusStarted={busStarted}/>
    </div>
      
    </div>
  )
}

export default ConductorHome_or_BusLocationOnMap;
