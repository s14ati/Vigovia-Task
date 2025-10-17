import React from "react";
import { FaTruckPlane } from "react-icons/fa6";

const TourOverviewForm = ({ data, setData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 flex gap-2 items-center border-b pb-2">
        <FaTruckPlane /> Tour Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Column 1 */}
        <input
          type="text"
          name="travelerName"
          value={data.travelerName}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Traveler Name (e.g., Sneha Singh)"
        />
        <input
          type="text"
          name="tripTitle"
          value={data.tripTitle}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Trip Title (e.g., Singapore, Europe, London)"
        />
        <input
          type="text"
          name="departureFrom"
          value={data.departureFrom}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Departure From (e.g., Pune)"
        />
        <input
          type="text"
          name="destination"
          value={data.destination}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Destination (e.g., Singapore)"
        />
        <input
          type="date"
          name="startDate"
          value={data.startDate}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
        />
        <input
          type="date"
          name="endDate"
          value={data.endDate}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
        />

        {/* Column 2 */}
        <input
          type="text"
          name="duration"
          value={data.duration}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Duration (e.g., 5 Days / 4 Nights)"
        />
        <input
          type="text"
          name="travelers"
          value={data.travelers}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Number of Travelers (e.g., 2 Adults)"
        />
        <input
          type="text"
          name="tripId"
          value={data.tripId}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Trip ID (e.g., TRIP1234)"
        />
        <input
          type="text"
          name="referenceNo"
          value={data.referenceNo}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 mt-1  "
          placeholder="Reference No. (e.g., VIG2025)"
        />
      </div>
    </div>
  );
};

export default TourOverviewForm;
