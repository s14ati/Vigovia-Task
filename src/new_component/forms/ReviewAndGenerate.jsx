import React, { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import ItineraryPreview from "../pdfs/ItinearyPreview"; 

const ReviewAndGenerate = ({ data }) => {
  const previewRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
const handleGeneratePdf = () => {
  setIsLoading(true);
  const input = previewRef.current;

  html2canvas(input, { scale: 2, useCORS: true })
    .then((canvas) => {
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      const imgWidth = pdfWidth;
      const imgHeight = (canvasHeight * pdfWidth) / canvasWidth;

      let heightLeft = imgHeight;
      let position = 0;

      while (heightLeft > 0) {
        pdf.addImage(canvas, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
        position -= pdfHeight;

        if (heightLeft > 0) pdf.addPage();
      }

      pdf.save(`${data.tourOverview.tripTitle || "itinerary"}.pdf`);
      setIsLoading(false);
    })
    .catch((err) => {
      console.error("Error generating PDF", err);
      setIsLoading(false);
    });
};

  return (
    <div className="space-y-6 ">
      <div className="flex justify-center p-6 rounded-xl">
        <button
          onClick={handleGeneratePdf}
          disabled={isLoading}
          className=" text-white bg-gradient-to-r from-[#4BA1EB] to-[#936FE0] px-6 py-3 rounded-xl font-semi  text-2xl"
        >
          {isLoading ? "Generating..." : "Get Itinerary PDF"}
        </button>
      </div>


      <div className="fixed left-[-9999px] top-0 opacity-1 p-6 bg-white">
        <ItineraryPreview ref={previewRef} data={data} />
      </div>
    </div>
  );
};

export default ReviewAndGenerate;