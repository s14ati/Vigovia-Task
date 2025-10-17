import React from "react";
import VigoviaFooter from "./VigoviaFooter";

const formatDate = (dateString, dayOffset) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  date.setDate(date.getDate() + dayOffset);
  const options = { day: "numeric", month: "long" };
  return new Intl.DateTimeFormat("en-US", options).format(date);
};

const DailyPlan = ({ days, startDate }) => (
  <div className="p-6 pb-0 space-y-10 ">
    {days.map((day, index) => (
      <div>
        <div
          key={index}
          className="flex gap-6 items-center border-b border-gray-400"
        >
          <div
            className="flex-shrink-0 h-52 text-center text-white font-bold p-2 rounded-full flex items-center justify-center mb-6"
            style={{ backgroundColor: "#321E5D" }}
          >
            <span
              className="block transform -rotate-90"
              style={{ whiteSpace: "nowrap" }}
            >
              Day {index + 1}
            </span>
          </div>

          <div className="flex-shrink-0 text-center">
            <img
              src={day.photo}
              alt={day.title}
              className="w-40 h-40 object-cover rounded-full shadow-lg"
            />
            <p className="mt-2 font-bold text-gray-800">
              {formatDate(startDate, index)}
            </p>
            <p className="text-xs ">{day.title}</p>
          </div>

          <div className="flex-grow flex gap-3">
            <div className="flex flex-col items-center justify-between h-[13rem] py-4">
              <div
                className="w-4 h-4 rounded-full border-2 bg-white"
                style={{ borderColor: "black" }}
              ></div>
              <div className="flex-grow w-[3px] bg-[#2F80ED]"></div>
              <div
                className="w-4 h-4 rounded-full border-2 bg-white"
                style={{ borderColor: "black" }}
              ></div>
              <div className="flex-grow w-[3px]  bg-[#2F80ED]"></div>
              <div
                className="w-4 h-4 rounded-full border-2 bg-white"
                style={{ borderColor: "black" }}
              ></div>
            </div>
            {/* The activities list */}
            <div className="flex-grow pt-2">
              <div className="mb-12 flex flex-row gap-20">
                <h4 className="font-bold">Morning</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                  {day.morning.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-8 flex flex-row gap-17">
                <h4 className="font-bold">Afternoon</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                  {day.afternoon.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-6 flex flex-row gap-22">
                <h4 className="font-bold">Evening</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                  {day.evening.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {days.length - 1 == index + 1 && (
          <div className="mt-5 border-b-2 pb-5 border-gray-400 p-0">
            <VigoviaFooter />
          </div>
        )}
      </div>
    ))}
  </div>
);

export default DailyPlan;
