import React, { useState } from "react";
import TourOverviewForm from "../forms/TourOverviewForm.jsx";
import DaysForm from "../forms/DaysForm.jsx";
import HotelsForm from "../forms/HotelsForm.jsx";
import FlightsForm from "../forms/FlightsForm.jsx";
import PaymentPlanForm from "../forms/PaymentPlanForm.jsx";
import ScopeOfServicesForm from "../forms/ScopeOfServicesForm.jsx";
import NotesForm from "../forms/NotesForm.jsx";
import VisaForm from "../forms/VisaForm.jsx";
import ReviewAndGenerate from "../forms/ReviewAndGenerate.jsx";

const ItineraryBuilder = () => {
  const [itineraryData, setItineraryData] = useState({
    tourOverview: {
      travelerName: "",
      tripTitle: "",
      duration: "",
      startDate: "",
      endDate: "",
      travelers: "",
      departureFrom: "",
      destination: "",
      tripId: "",
      referenceNo: "",
    },
    days: [],
    hotels: [],
    flights: [],
    paymentPlan: {
      totalAmount: "",
      currency: "INR",
      installments: [],
    },
    scopeOfServices: {
      inclusions: [],
      exclusions: [],
    },
    notes: [],
    activities: [],
    visa: {
      type: "",
      cost: "",
      processingTime: "",
      validity: "",
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-10">
        <h1
          className="text-3xl md:text-4xl font-bold text-center"
          style={{ color: "#312e81" }}
        >
          Build your trip with TripWeaver
        </h1>

        <TourOverviewForm
          data={itineraryData.tourOverview}
          setData={(tourOverview) =>
            setItineraryData({ ...itineraryData, tourOverview })
          }
        />

        <DaysForm
          days={itineraryData.days}
          setDays={(days) => setItineraryData({ ...itineraryData, days })}
        />

        <HotelsForm
          hotels={itineraryData.hotels}
          setHotels={(hotels) => setItineraryData({ ...itineraryData, hotels })}
        />

        <FlightsForm
          flights={itineraryData.flights}
          setFlights={(flights) =>
            setItineraryData({ ...itineraryData, flights })
          }
        />

        <PaymentPlanForm
          data={itineraryData.paymentPlan}
          setData={(paymentPlan) =>
            setItineraryData({ ...itineraryData, paymentPlan })
          }
        />

        <ScopeOfServicesForm
          data={itineraryData.scopeOfServices}
          setData={(scopeOfServices) =>
            setItineraryData({ ...itineraryData, scopeOfServices })
          }
        />

        <NotesForm
          notes={itineraryData.notes}
          setNotes={(notes) => setItineraryData({ ...itineraryData, notes })}
        />

        <VisaForm
          data={itineraryData.visa}
          setData={(visa) => setItineraryData({ ...itineraryData, visa })}
        />

        <ReviewAndGenerate data={itineraryData} />
      </div>
    </div>
  );
};

export default ItineraryBuilder;
