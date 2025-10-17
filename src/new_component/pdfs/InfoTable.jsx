import React from "react";

const InfoTable = ({ title, headers, items, dataKeys }) => {
  const words = title.split(" ");
  const lastWord = words.pop();
  const rest = words.join(" ");
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        {rest} <span className="text-[#541C9C]">{lastWord}</span>
      </h2>
      <div className="flex gap-2">
        {/* Column 1 */}
        <div className="flex flex-col  w-1/3">
          <div className="p-3 text-white font-bold text-center text-sm rounded-t-xl bg-[#321E5D]">
            {headers[0]}
          </div>
          {items.map((item, i) => (
            <div
              key={i}
              className={`p-3  text-sm  h-20 flex justify-center items-center bg-[#F9EEFF] ${
                i == items.length - 1 && "rounded-b-xl"
              }`}
            >
              {item[dataKeys[0]]}
            </div>
          ))}
        </div>
        {/* Column 2 */}
        <div className="flex flex-col  flex-grow">
          <div className="p-3 text-white font-bold text-center text-sm rounded-t-xl bg-[#321E5D]">
            {headers[1]}
          </div>
          {items.map((item, i) => (
            <div
              key={i}
              className={`p-3 text-left text-sm items-center h-20 flex justify-center bg-[#F9EEFF] ${
                i == items.length - 1 && "rounded-b-xl"
              }`}
            >
              {item[dataKeys[1]]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export default InfoTable;