import React from "react";

const ModernVisaDetails = ({ visa }) => (
  <div className="flex flex-col">
    <div className="p-6  ">
      <h2 className="text-xl font-bold mb-4">
        Visa <span className="text-[#541C9C]">Details</span>
      </h2>
      <div className="flex justify-around items-center border rounded-xl p-4 text-center shadow-sm">
        <div>
          <p className="text-sm font-bold">Visa Type :</p>
          <p className="mt-1 text-gray-700">{visa.type || "123456"}</p>
        </div>
        <div>
          <p className="text-sm font-bold">Validity :</p>
          <p className="mt-1 text-gray-700">{visa.validity || "123456"}</p>
        </div>
        <div>
          <p className="text-sm font-bold">Processing Date :</p>
          <p className="mt-1 text-gray-700">
            {visa.processingTime || "123456"}
          </p>
        </div>
      </div>
    </div>
    <div className="border-b-2 border-gray-400 px-16"></div>
  </div>
);

export default ModernVisaDetails;
