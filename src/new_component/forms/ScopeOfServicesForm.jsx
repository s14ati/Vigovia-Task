import React, { useState } from "react";
import { RiServiceLine } from "react-icons/ri";

const ScopeOfServicesForm = ({ data, setData }) => {
  const [newInclusion, setNewInclusion] = useState("");
  const [newExclusion, setNewExclusion] = useState("");

  const addInclusion = () => {
    if (newInclusion.trim()) {
      setData({
        ...data,
        inclusions: [...data.inclusions, newInclusion.trim()],
      });
      setNewInclusion("");
    }
  };

  const removeInclusion = (indexToRemove) => {
    setData({
      ...data,
      inclusions: data.inclusions.filter((_, index) => index !== indexToRemove),
    });
  };

  const addExclusion = () => {
    if (newExclusion.trim()) {
      setData({
        ...data,
        exclusions: [...data.exclusions, newExclusion.trim()],
      });
      setNewExclusion("");
    }
  };

  const removeExclusion = (indexToRemove) => {
    setData({
      ...data,
      exclusions: data.exclusions.filter((_, index) => index !== indexToRemove),
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl flex gap-2 items-center font-semibold text-gray-800 border-b pb-2">
        <RiServiceLine/> Scope of Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inclusions Column */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-green-700">Inclusions</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add an inclusion"
              value={newInclusion}
              onChange={(e) => setNewInclusion(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg p-2"
            />
            <button
              type="button"
              onClick={addInclusion}
              className="bg-blue-900 hover:bg-blue-950 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Add
            </button>
          </div>
          <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
            {data.inclusions?.map((item, index) => (
              <li key={index} className="flex items-center justify-between">
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => removeInclusion(index)}
                  className="text-red-500 hover:text-red-700 font-semibold text-sm"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Exclusions Column */}
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-red-700">Exclusions</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add an exclusion"
              value={newExclusion}
              onChange={(e) => setNewExclusion(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg p-2      "     />
            <button
              type="button"
              onClick={addExclusion}
              className="bg-blue-900 hover:bg-blue-950 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Add
            </button>
          </div>
          <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
            {data.exclusions?.map((item, index) => (
              <li key={index} className="flex items-center justify-between">
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => removeExclusion(index)}
                  className="text-red-500 hover:text-red-700 font-semibold text-sm"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ScopeOfServicesForm;