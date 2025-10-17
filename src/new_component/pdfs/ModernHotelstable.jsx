import React from "react";

const ModernHotelsTable = ({ hotels }) => {
  const getStayDuration = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return "-";
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const columns = [
    { header: "City", key: "city" },
    { header: "Check In", key: "checkIn" },
    { header: "Check Out", key: "checkOut" },
    { header: "Nights", key: "nights", flex: "w-20" },
    { header: "Hotel Name", key: "hotelName", flex: "flex-grow" },
  ];
  return (
    <div className="p-6 ">
      <h2 className="text-xl font-bold mb-4">
        Hotel <span style={{ color: "#6d28d9" }}>Bookings</span>
      </h2>

      {/* Table Layout */}
      <div className="flex gap-2 ">
        {columns.map((col) => (
          <div
            key={col.header}
            className={`flex flex-col ${col.flex || "w-1/5"}`}
          >
            {/* Header */}
            <div className="p-3 text-white font-bold text-center text-sm rounded-t-xl bg-[#321E5D]">
              {col.header}
            </div>

            {hotels.map((hotel, i) => {
              const value =
                col.key === "nights"
                  ? getStayDuration(hotel.checkIn, hotel.checkOut)
                  : hotel[col.key];

              return (
                <div
                  key={i}
                  className={`p-3 text-center text-sm h-24 flex items-center justify-center ${
                    i + 1 === hotels.length && "rounded-b-xl"
                  } bg-[#F9EEFF]`}
                >
                  {value}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-gray-500 space-y-1 ">
        <p>1. All Hotels Are Tentative And Can Be Replaced With Similar.</p>
        <p>2. Breakfast Included For All Hotel Stays.</p>
        <p>3. All Hotels Will Be 4* And Above Category.</p>
        <p>
          4. A Maximum Occupancy Of 2 People/Room Is Allowed In Most Hotels.
        </p>
      </div>
      <p className="border-b-2 mt-8 px-8 border-gray-400"></p>
    </div>
  );
};

export default ModernHotelsTable;
