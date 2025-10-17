import React from "react";

const ModernPaymentPlan = ({ plan }) => {
  const summaryItems = [
    {
      label: "Total Amount",
      value: `${plan.currency} ${plan.totalAmount}`,
      note: "For 3 Pax (Inclusive of GST)",
    },
    { label: "TCS", value: plan.tcs || "Not Collected", note: "" },
  ];

  const columns = [
    {
      header: "Installment",
      key: "installmentNo",
      format: (val) => `Installment ${val}`,
    },
    {
      header: "Amount",
      key: "amount",
      format: (val) => `${plan.currency} ${val}`,
    },
    { header: "Due Date", key: "dueDate" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Payment <span className="text-[#541C9C]">Plan</span>
      </h2>

      {/* Summary Rows */}
      <div className="space-y-3 mb-6">
        {summaryItems.map((item, i) => (
          <div
            key={i}
            className="flex items-stretch rounded-lg overflow-hidden border border-[#541C9C] "
          >
            <div className="relative flex-shrink-0 min-w-29 flex items-center justify-center px-4 text-sm font-semibold bg-[#F9EEFF] ">
              {item.label}
              <div
                className="absolute top-0 left-29 bg-[#F9EEFF]  w-8 h-full"
                style={{
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                }}
              ></div>
            </div>
            <div className="flex-grow flex justify-center items-center p-3 text-gray-700 bg-white">
              <span className="font-bold text-black mr-2">{item.value}</span>{" "}
              <span className="text-sm">{item.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Installment Columns */}
      <div className="flex gap-2">
        {columns.map((col) => (
          <div key={col.header} className="flex flex-col  w-1/3">
            <div className="p-3 text-white font-bold text-center text-sm rounded-t-xl bg-[#321E5D]">
              {col.header}
            </div>
            {plan.installments.map((item, i) => (
              <div
                key={i}
                className={`p-3 text-center text-sm  h-20 flex items-center justify-center ${
                  i == plan.installments.length - 1 && "rounded-b-xl"
                } bg-[#F9EEFF]`}
              >
                {col.format ? col.format(item[col.key]) : item[col.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModernPaymentPlan;
