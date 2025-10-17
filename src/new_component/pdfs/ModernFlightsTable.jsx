import React from "react";
const mergeFlightsWithHotelDates = (hotels, flights) => {
  return flights.map((flight, index) => ({
    ...flight,
    date: hotels[index + 1]?.checkIn || hotels[index]?.checkOut || "TBD",
  }));
};

const ModernFlightsTable = ({ flights, hotels }) => {
  const mergedFlights = mergeFlightsWithHotelDates(hotels, flights);

  return (
    <div className="p-6 border-b border-gray-400">
      <h2 className="text-xl font-bold mb-4">
        Flight <span className="text-[#680099]">Summary</span>
      </h2>

      <div className="space-y-3">
        {mergedFlights.map((flight, i) => (
          <div
            key={i}
            className="flex items-stretch border border-[#541C9C] rounded-lg overflow-hidden"
          >
            <div className="relative flex-shrink-0 flex items-center bg-[#F9EEFF] justify-center px-4 pl-7 text-sm font-semibold">
              {flight.date}
              <div
                className="absolute top-0 left-28 bg-[#F9EEFF] w-8 h-full"
                style={{
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                }}
              ></div>
            </div>

            <div className="flex-grow p-4 text-gray-700 bg-white">
              <span className="font-bold pl-16 text-black">
                {flight.airline} ({flight.flightName})
              </span>{" "}
              From {flight.sector} <br />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-3">
        Note: All Flights Include Meals, Seat Choice (Excluding XL), And
        20kg/25Kg Checked Baggage.
      </p>
    </div>
  );
};

export default ModernFlightsTable;