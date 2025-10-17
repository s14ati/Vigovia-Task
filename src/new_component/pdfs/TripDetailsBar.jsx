import React from "react";

const TripDetailsBar = ({ data }) => (
  <div className="flex justify-around items-center border rounded-xl p-4 my-6 text-center border-[#541C9C] ">
    <div>
      <p className="text-sm font-bold">Departure From :</p>
      <p className="mt-1 ">{data.departureFrom || "Mumbai"}</p>
    </div>
    <div>
      <p className="text-sm font-bold">Departure :</p>
      <p className="mt-1 ">{data.startDate || "31/10/2025"}</p>
    </div>
    <div>
      <p className="text-sm font-bold">Arrival :</p>
      <p className="mt-1 ">{data.endDate || "01/11/2025"}</p>
    </div>
    <div>
      <p className="text-sm font-bold">Destination :</p>
      <p className="mt-1 ">{data.destination || "Singapore"}</p>
    </div>
    <div>
      <p className="text-sm font-bold">No. Of Travellers :</p>
      <p className="mt-1 ">{data.travelers || "4"}</p>
    </div>
  </div>
);

export default TripDetailsBar;
