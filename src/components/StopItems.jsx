import React from "react";
import IconsInsideCircle from "./IconsInsideCircle";
import { FaBus } from "react-icons/fa6";

const StopItems = ({label,time}) => {
  return (
    <div className="flex justify-between gap-2 items-center bg-blue-50c0 py-2 z-20 ">
      {/* circle */}
      <div className="flex gap-4 items-center sm:gap-10">
        <div className="circleDiv w-5 h-5 border p-1 bg-white rounded-full">
            {/* <IconsInsideCircle iconSize="25px" icon={<FaBus />} /> */}
        </div>
      {/* stop name */}
      <div className="stopName text-lg">{label}</div>
      </div>


      {/* stop time  */}

      <div className="stopTime text-lg">{time}</div>
    </div>
  );
};

export default StopItems;
