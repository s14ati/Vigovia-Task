import React from "react";
import { FaRegCreditCard } from "react-icons/fa6";

const PaymentPlanForm = ({ data, setData }) => {
  const handleMainChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const addInstallment = () => {
    const newInstallment = {
      installmentNo: data.installments.length + 1,
      amount: "",
      dueDate: "",
    };
    setData({ ...data, installments: [...data.installments, newInstallment] });
  };

  const removeInstallment = (index) => {
    const updatedInstallments = [...data.installments];
    updatedInstallments.splice(index, 1);
    const renumberedInstallments = updatedInstallments.map((inst, i) => ({
      ...inst,
      installmentNo: i + 1,
    }));
    setData({ ...data, installments: renumberedInstallments });
  };

  const handleInstallmentChange = (index, field, value) => {
    const updatedInstallments = [...data.installments];
    updatedInstallments[index][field] = value;
    setData({ ...data, installments: updatedInstallments });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl flex gap-2 items-center font-semibold text-gray-800 border-b pb-2">
        <FaRegCreditCard/> Payment Plan
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="number"
          name="totalAmount"
          placeholder="Total Amount"
          value={data.totalAmount}
          onChange={handleMainChange}
          className="border border-gray-300 rounded-lg p-2 "
        />
        <input
          type="text"
          name="currency"
          placeholder="Currency (e.g., INR)"
          value={data.currency}
          onChange={handleMainChange}
          className="border border-gray-300 rounded-lg p-2 "
        />
      </div>

      {/* Installments Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-700">Installments</h3>
          <button
            type="button"
            onClick={addInstallment}
            className="bg-[#321E5D] hover:bg-[#680099] text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            + Add Installment
          </button>
        </div>

        {data.installments.length === 0 && (
           <p className="text-gray-500 text-center py-4">
             No installments added.
           </p>
        )}

        {data.installments.map((installment, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 shadow-sm items-center"
          >
            <span className="font-semibold text-gray-600">
              Installment #{installment.installmentNo}
            </span>
            <input
              type="number"
              placeholder="Amount"
              value={installment.amount}
              onChange={(e) =>
                handleInstallmentChange(index, "amount", e.target.value)
              }
              className="border border-gray-300 rounded-lg p-2 "
            />
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={installment.dueDate}
                onChange={(e) =>
                  handleInstallmentChange(index, "dueDate", e.target.value)
                }
                className="flex-1 border border-gray-300 rounded-lg p-2 "
              />
              <button
                type="button"
                onClick={() => removeInstallment(index)}
                className="text-red-500 hover:text-red-700 font-bold p-2"
                aria-label="Remove Installment"
              >
                &times;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentPlanForm;