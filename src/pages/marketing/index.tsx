import React from "react";
import Marketing from "./marketing";
import { useNavigate } from "react-router-dom";

export interface CampaignData {
  _id?: string;
  campaignName: string;
  location?: string;
  ads?: number;
  performance?: string;
  dateRange?: string;
  status?: 'Active' | 'Scheduled' | 'Completed' | 'Paused';
}


const MarketingDashboard = () => {
  const navigate = useNavigate();
  function CreateCampaign() {
    navigate("/create-campaign");
  }
  const [campaignData, setCampaignData] = React.useState<CampaignData[]>([
        {
            _id: '1',
            campaignName: 'Hotel Lobby Exclusive Campaign',
            location: 'Rooms',
            ads: 3,
            performance: '3320 clicks 65.3% CTR',
            dateRange: '3 Mar 2025 - 1 Mar 2025',
            status: 'Active'
        },
        {
            _id: '2',
            campaignName: 'Hotel Lobby Retail Campaign',
            location: 'Retail Shops',
            ads: 1,
            performance: 'No data',
            dateRange: '3 Feb 2025 - 14 Feb 2025',
            status: 'Scheduled'
        },
        {
            _id: '3',
            campaignName: 'Hotel Lobby Sport Promo',
            location: 'Lobby',
            ads: 2,
            performance: '3320 clicks 56.3% CTR',
            dateRange: '4 Feb 2025 - 10 Feb 2025',
            status: 'Active'
        },
        {
            _id: '4',
            campaignName: 'Hotel Pool Promo Campaign',
            location: 'Pool',
            ads: 3,
            performance: '412 clicks 7.59% CTR',
            dateRange: '21 Jan 2025 - 31 Jan 2025',
            status: 'Completed'
        },
        {
            _id: '5',
            campaignName: 'Hotel Pool Promo Campaign',
            location: 'Pool',
            ads: 3,
            performance: '412 clicks 7.59% CTR',
            dateRange: '21 Jan 2025 - 31 Jan 2025',
            status: 'Completed'
        },
        // Add more dummy data as needed
    ]);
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

      <Marketing data={campaignData}/>
    </div>
  );
};

export default MarketingDashboard;
