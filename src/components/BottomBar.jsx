import { MdHomeFilled } from "react-icons/md";
import { FaUserAlt } from "react-icons/fa";
import React from "react";

const BottomBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 mx-auto max-w-300 bg-white border-t border-gray-600 flex justify-between">
      <div className="w-15 h-15 text-center flex justify-center items-center">
        <MdHomeFilled size={30} color="gray" />
      </div>
      <div className="w-15 h-15 text-center flex justify-center items-center">
        <FaUserAlt size={28} color="black" />
      </div>
    </div>
  );
};

export default BottomBar;
