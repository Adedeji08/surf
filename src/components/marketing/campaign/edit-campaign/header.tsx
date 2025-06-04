import React from "react";
import { ArrowLeft, Pause, Edit } from "lucide-react";
import { Link } from "react-router-dom";

export const CampaignHeader: React.FC<{ campaignName: string }> = ({
  campaignName,
}) => (
  <div className="lg:flex items-center justify-between mb-8">
    <div className="flex items-center gap-4">
      <Link to="/marketing" className="p-2 hover:bg-gray-100 rounded-lg">
        <ArrowLeft className="w-5 h-5 text-gray-600" />
      </Link>
      <h1 className="text-2xl font-semibold text-gray-900">{campaignName}</h1>
    </div>
    <div className="flex gap-2 lg:mt-0 mt-3">
      <button className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
        <Pause className="w-4 h-4" />
        Pause
      </button>
      <button className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
        <Edit className="w-4 h-4" />
        Edit
      </button>
    </div>
  </div>
);
