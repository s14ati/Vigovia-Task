import React from "react";
import { PiAirplaneInFlightBold } from "react-icons/pi";

const FlightsForm = ({ flights, setFlights }) => {
  const addFlight = () => {
    const newFlight = {
      flightName: "",
      sector: "",
      airline: "",
      time: "",
    };
    setFlights([...flights, newFlight]);
  };

  const removeFlight = (index) => {
    const updatedFlights = [...flights];
    updatedFlights.splice(index, 1);
    setFlights(updatedFlights);
  };

  const handleChange = (index, field, value) => {
    const updatedFlights = [...flights];
    updatedFlights[index][field] = value;
    setFlights(updatedFlights);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold text-gray-800 flex gap-2 items-center">
          <PiAirplaneInFlightBold /> Flight Details
        </h2>
        <button
          type="button"
          onClick={addFlight}
          className="bg-[#321E5D] hover:bg-[#680099] text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Add Flight
        </button>
      </div>

      {flights.length === 0 && (
        <p className="text-gray-500 text-center py-4">
          No flights added yet. Click “Add Flight” to add one.
        </p>
      )}

      {flights.map((flight, index) => (
        <div
          key={index}
          className="border rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 shadow-sm relative"
        >
          
          <button
            type="button"
            onClick={() => removeFlight(index)}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-xl"
            aria-label="Remove Flight"
          >
            &times;
          </button>

        
          <input
            type="text"
            placeholder="Flight Name / Number"
            value={flight.flightName}
            onChange={(e) => handleChange(index, "flightName", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="text"
            placeholder="Sector (e.g., DEL → SIN)"
            value={flight.sector}
            onChange={(e) => handleChange(index, "sector", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="text"
            placeholder="Airline"
            value={flight.airline}
            onChange={(e) => handleChange(index, "airline", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="text"
            placeholder="Time (e.g., 10:00 AM - 04:00 PM)"
            value={flight.time}
            onChange={(e) => handleChange(index, "time", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
        </div>
      ))}
    </div>
  );
};

export default FlightsForm;
