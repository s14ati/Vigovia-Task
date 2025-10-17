import React from "react";
import { LuCalendarHeart } from "react-icons/lu";
import { FiSunrise } from "react-icons/fi";

const DaysForm = ({ days, setDays }) => {
  const addDay = () => {
    const newDay = {
      title: "",
      photo: "",
      morning: [""],
      afternoon: [""],
      evening: [""],
    };
    setDays([...days, newDay]);
  };

  const removeDay = (index) => {
    const updated = [...days];
    updated.splice(index, 1);
    setDays(updated);
  };

  const handleDayChange = (index, field, value) => {
    const updated = [...days];
    updated[index][field] = value;
    setDays(updated);
  };

  const addActivity = (dayIndex, timeOfDay) => {
    const updated = [...days];
    updated[dayIndex][timeOfDay].push("");
    setDays(updated);
  };

  const removeActivity = (dayIndex, timeOfDay, actIndex) => {
    const updated = [...days];
    updated[dayIndex][timeOfDay].splice(actIndex, 1);
    setDays(updated);
  };

  const handleActivityChange = (dayIndex, timeOfDay, actIndex, value) => {
    const updated = [...days];
    updated[dayIndex][timeOfDay][actIndex] = value;
    setDays(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold flex gap-2 items-center text-gray-800">
          <LuCalendarHeart /> Itinerary Days
        </h2>
        <button
          type="button"
          onClick={addDay}
          className="bg-[#321E5D] hover:bg-[#680099] text-white px-4 py-2 rounded-lg text-sm"
        >
          + Add Day
        </button>
      </div>

      {days.length === 0 && (
        <p className="text-gray-500 text-center">
          No days added yet. Click “Add Day”.
        </p>
      )}

      {days.map((day, index) => (
        <div
          key={index}
          className="border rounded-xl p-4 space-y-4 shadow-sm bg-gray-50"
        >
          {/* Day Header */}
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <input
              type="text"
              placeholder={`Day ${index + 1} Title`}
              value={day.title}
              onChange={(e) => handleDayChange(index, "title", e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg p-2 "
            />
            <input
              type="text"
              placeholder="Photo URL"
              value={day.photo}
              onChange={(e) => handleDayChange(index, "photo", e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg p-2 "
            />
            <button
              type="button"
              onClick={() => removeDay(index)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm self-start"
            >
              Remove
            </button>
          </div>

          {["morning", "afternoon", "evening"].map((timeOfDay) => (
            <div key={timeOfDay}>
              <h3 className="text-md font-semibold text-gray-700 flex gap-2 items-center capitalize mb-2">
                <FiSunrise /> {timeOfDay}
              </h3>
              <div className="space-y-2">
                {day[timeOfDay].map((activity, actIndex) => (
                  <div key={actIndex} className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Enter ${timeOfDay} activity`}
                      value={activity}
                      onChange={(e) =>
                        handleActivityChange(
                          index,
                          timeOfDay,
                          actIndex,
                          e.target.value
                        )
                      }
                      className="flex-1 border border-gray-300 rounded-lg p-2 "
                    />
                    <button
                      type="button"
                      onClick={() => removeActivity(index, timeOfDay, actIndex)}
                      className="text-red-500 hover:text-red-700 font-semibold"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addActivity(index, timeOfDay)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Activity
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DaysForm;
