import React from "react";

const LicenseInfo = () => {
  return (
    <div className="ProfileBasicInfo -violet-500">
      <h1 className="text-2xl font-semibold py-3">Basic Info</h1>
      <div className=" bg-black/20 px-2 rounded-md">
        <div className="infoWrapper flex flex-col gap-2 my-2 -green-500 py-5">
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Email</h3>
            <h3 className="text-base font-semibold text-black">
              Example@google.com
            </h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Contact</h3>
            <h3 className="text-base font-semibold text-black">
              +91 2897569778
            </h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Address</h3>
            <h3 className="text-base font-semibold text-black">
              123 street , City Noida
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LicenseInfo;
