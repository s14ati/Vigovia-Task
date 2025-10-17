import React from "react";
import { RiHotelLine } from "react-icons/ri";

const HotelsForm = ({ hotels, setHotels }) => {

  const addHotel = () => {
    const newHotel = {
      day: "",
      checkIn: "",
      checkOut: "",
      nights: "",
      hotelName: "",
      city: "",
    };
    setHotels([...hotels, newHotel]);
  };

  const removeHotel = (index) => {
    const updated = [...hotels];
    updated.splice(index, 1);
    setHotels(updated);
  };

  const handleChange = (index, field, value) => {
    const updated = [...hotels];
    updated[index][field] = value;
    setHotels(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold text-gray-800 flex  gap-2 items-center"><RiHotelLine/> Hotel Details</h2>
        <button
          type="button"
          onClick={addHotel}
          className="bg-[#321E5D] hover:bg-[#680099] text-white px-4 py-2 rounded-lg text-sm"
        >
          + Add Hotel
        </button>
      </div>

      {hotels.length === 0 && (
        <p className="text-gray-500 text-center">No hotels added yet. Click “Add Hotel”.</p>
      )}

      {hotels.map((hotel, index) => (
        <div
          key={index}
          className="border rounded-xl p-4 grid md:grid-cols-3 gap-4 bg-gray-50 shadow-sm"
        >
          <input
            type="text"
            placeholder="Day"
            value={hotel.day}
            onChange={(e) => handleChange(index, "day", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="text"
            placeholder="Hotel Name"
            value={hotel.hotelName}
            onChange={(e) => handleChange(index, "hotelName", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="text"
            placeholder="City"
            value={hotel.city}
            onChange={(e) => handleChange(index, "city", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />

          <input
            type="date"
            placeholder="Check-in"
            value={hotel.checkIn}
            onChange={(e) => handleChange(index, "checkIn", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="date"
            placeholder="Check-out"
            value={hotel.checkOut}
            onChange={(e) => handleChange(index, "checkOut", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />
          <input
            type="number"
            placeholder="Nights"
            value={hotel.nights}
            onChange={(e) => handleChange(index, "nights", e.target.value)}
            className="border border-gray-300 rounded-lg p-2 "
          />

          <button
            type="button"
            onClick={() => removeHotel(index)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm md:col-span-3"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default HotelsForm;