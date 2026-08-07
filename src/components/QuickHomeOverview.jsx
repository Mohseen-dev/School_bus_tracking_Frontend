import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

const QuickHomeOverview = ({isBusStarted}) => {
  return (
    <div className="w-full bg-black/20 flex justify-around items-center rounded-md p-2">
      <div className="homeDateDiv bg-ambefr-200 flex flex-col  justify-center items-center">
        <h2 className="homeActualDateValue text-2xl font-semibold ">12</h2>
        <h2 className="homeActualDayName text-xs font-semibold text-[#252525]">Fri</h2>
        <h2 className="homeActualMonthName text-xs text-[#3b3b3b]">Apr</h2>
        {/* <div className="flex flex-col justify-center items-center ">
          <h2 className="homeActualDayName text-base">Fri</h2>
          <h2 className="homeActualMonthName text-xs">Apr</h2>
        </div> */}
      </div>
      <div className="homeVerticleDividerLine w-[.8px] h-12 my-auto bg-gray-500 rounded-full"></div>
      <div className="homeQuickInfoDiv bg-red-5r00">
        <div className="flex justify-start items-center gap-1">
          <h2  className="text-sm ">Bus :</h2>
          <h2 className="text-base">MH 12 DA 1234</h2>
        </div>
        <div className="flex gap-1 justify-start items-center">
          <h2 className="text-sm ">Status :</h2>
          {isBusStarted?<h2 className="text-base text-green-700">Started</h2>:<h2 className="text-base text-red-500">Not Started</h2>}
        </div>
      </div>
      <div className="bg-blue-50r0">
        <MdKeyboardArrowRight size={25} />
      </div>
    </div>
  );
};

export default QuickHomeOverview;
