import React from "react";


const ActivityTable = ({ activities }) => {
  const dummyActivities = [
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Nature/Sightseeing",
      timeRequired: "2-3 Hours",
    },
    {
      city: "Rio De Janeiro",
      activity: "Blue Mountains Tour",
      type: "Airlines Standard",
      timeRequired: "Full Day",
    },
    {
      city: "Rio De Janeiro",
      activity: "Bondi Beach Visit",
      type: "Leisure",
      timeRequired: "2-3 Hours",
    },
  ];

  const displayData =
    activities && activities.length > 0 ? activities : dummyActivities;

  const columns = [
    { header: "City", key: "city", width: "w-1/5" },
    { header: "Activity", key: "activity", width: "w-2/5" }, 
    { header: "Type", key: "type", width: "w-1/5" },
    { header: "Time Required", key: "timeRequired", width: "w-1/5" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Activity <span className="text-[#541C9C]">Table</span>
      </h2>

      <div className="flex gap-2">
        {columns.map((col) => (
          <div key={col.header} className={`flex flex-col  ${col.width}`}>
            {/* Header Card */}
            <div className="p-3 text-white font-bold text-center text-sm rounded-t-xl bg-[#321E5D]">
              {col.header}
            </div>
            {/* Data Cards */}
            {displayData.map((item, i) => (
              <div
                key={i}
                className={`p-3 text-center text-sm  h-24 flex items-center justify-center ${
                  i == displayData.length - 1 && "rounded-b-xl"
                } bg-[#F9EEFF]`}
              >
                {item[col.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold mb-4 pt-8">
        Terms and <span className="text-[#541C9C]">Conditions</span>
      </h2>
      <a href="#" className="text-[#2F80ED] underline">View all terms and conditions </a>
       
    </div>
  );
};

export default ActivityTable;