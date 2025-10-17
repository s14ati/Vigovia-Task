import React from "react";
import { RiVisaFill } from "react-icons/ri";

const VisaForm = ({ data, setData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl flex items-center gap-2 font-semibold text-gray-800 border-b pb-2">
        <RiVisaFill/> Visa Details
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl border shadow-sm">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Visa Type
          </label>
          <input
            type="text"
            name="type"
            value={data.type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 "
            placeholder="e.g., Tourist Visa"
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Cost
          </label>
          <input
            type="text"
            name="cost"
            value={data.cost}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 "
            placeholder="e.g., 5,000 INR"
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Processing Time
          </label>
          <input
            type="text"
            name="processingTime"
            value={data.processingTime}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 "
            placeholder="e.g., 5-7 Business Days"
          />
        </div>
      </div>
    </div>
  );
};

export default VisaForm;