import React from "react";
import Marketing from "./marketing";
import { useNavigate } from "react-router-dom";

const MarketingDashboard = () => {
  const navigate = useNavigate();
  function CreateCampaign() {
    navigate("/create-campaign");
  }
  return (
    <div className="mx-6 my-6">
      <div className="flex justify-between items-start mb-8">
        <section className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          <p className="text-gray-600">
            Manage your advertising campaigns across all WiFi locations.
          </p>
        </section>

        <button
          onClick={CreateCampaign}
          className="text-sm border flex gap-2 rounded-lg items-center bg-[#3730A3] px-3 h-[40px] text-[#fff] font-semibold hover:bg-[#3B82F6] transition-colors"
        >
          Create campaign
        </button>
      </div>

      <Marketing />
    </div>
  );
};

export default MarketingDashboard;
