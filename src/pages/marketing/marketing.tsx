import React from "react";
import Select from "../../components/select";
import { CampaingnsIcon, EyeIcon, RateIcon } from "../../assets/icon";
import MarketingTable from "./marketing-table";

interface MarketingData {
  _id: string;
  contactName: string;
  businessName: string;
  email: string;
  contactNumber: string;
  accountType: string;
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
  isActive: boolean;
}

const Marketing = () => {
    const [marketData, setMarketData] = React.useState<MarketingData[]>([]);
  return (
    <div>
      <div className="flex gap-4 mb-6">
        <Select
          options={[
            { value: "today", label: "Today" },
            { value: "this_week", label: "This Week" },
            { value: "this_month", label: "This Month" },
            { value: "last_month", label: "Last Month" },
            { value: "custom", label: "Custom Range" },
          ]}
          name="date"
          value="today"
          onChange={() => {}}
        />

        <Select
          name="location"
          options={[
            { value: "all", label: "All Locations" },
            { value: "location1", label: "Location 1" },
            { value: "location2", label: "Location 2" },
            { value: "location3", label: "Location 3" },
          ]}
          value="all"
          onChange={() => {}}
        />

        <Select
          name="status"
          options={[
            { value: "active", label: "Active" },
            { value: "paused", label: "Paused" },
            { value: "completed", label: "Completed" },
          ]}
          value="active"
          onChange={() => {}}
        />

        <div className="flex ml-auto items-center gap-3 mt-3 relative w-[50%] bg-white h-[40px] pl-5 border border-[#E2E8F0] rounded-lg text-sm">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.5 16C7.68333 16 6.14583 15.3708 4.8875 14.1125C3.62917 12.8542 3 11.3167 3 9.5C3 7.68333 3.62917 6.14583 4.8875 4.8875C6.14583 3.62917 7.68333 3 9.5 3C11.3167 3 12.8542 3.62917 14.1125 4.8875C15.3708 6.14583 16 7.68333 16 9.5C16 10.2333 15.8833 10.925 15.65 11.575C15.4167 12.225 15.1 12.8 14.7 13.3L20.3 18.9C20.4833 19.0833 20.575 19.3167 20.575 19.6C20.575 19.8833 20.4833 20.1167 20.3 20.3C20.1167 20.4833 19.8833 20.575 19.6 20.575C19.3167 20.575 19.0833 20.4833 18.9 20.3L13.3 14.7C12.8 15.1 12.225 15.4167 11.575 15.65C10.925 15.8833 10.2333 16 9.5 16ZM9.5 14C10.75 14 11.8125 13.5625 12.6875 12.6875C13.5625 11.8125 14 10.75 14 9.5C14 8.25 13.5625 7.1875 12.6875 6.3125C11.8125 5.4375 10.75 5 9.5 5C8.25 5 7.1875 5.4375 6.3125 6.3125C5.4375 7.1875 5 8.25 5 9.5C5 10.75 5.4375 11.8125 6.3125 12.6875C7.1875 13.5625 8.25 14 9.5 14Z"
              fill="#98A2B3"
            />
          </svg>

          <input
            type="text"
            placeholder="Search campaigns"
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total campaigns */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#374151] font-medium">Total campaigns</span>

            <CampaingnsIcon />
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">13,245</span>
          </div>
          <span className="text-sm text-[#4B5563]">200 active</span>
        </div>

        {/* Total impressions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#374151] font-medium">Total impressions</span>
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
              <EyeIcon />
            </div>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">250,553</span>
          </div>
          <span className="text-sm text-[#4B5563]">Across all campaigns</span>
        </div>

        {/* Total locations */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#374151] font-medium">Total locations</span>

            <svg
              width="33"
              height="32"
              viewBox="0 0 33 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="0.5" width="32" height="32" rx="16" fill="#F3E8FF" />
              <path
                d="M16.5001 25C15.8001 25 15.2084 24.7583 14.7251 24.275C14.2418 23.7917 14.0001 23.2 14.0001 22.5C14.0001 21.8 14.2418 21.2083 14.7251 20.725C15.2084 20.2417 15.8001 20 16.5001 20C17.2001 20 17.7918 20.2417 18.2751 20.725C18.7584 21.2083 19.0001 21.8 19.0001 22.5C19.0001 23.2 18.7584 23.7917 18.2751 24.275C17.7918 24.7583 17.2001 25 16.5001 25ZM16.5001 14C17.7501 14 18.9376 14.2 20.0626 14.6C21.1876 15 22.2084 15.55 23.1251 16.25C23.4584 16.5 23.6293 16.8292 23.6376 17.2375C23.6459 17.6458 23.5001 18 23.2001 18.3C22.9168 18.5833 22.5668 18.7292 22.1501 18.7375C21.7334 18.7458 21.3584 18.6333 21.0251 18.4C20.3918 17.9667 19.6918 17.625 18.9251 17.375C18.1584 17.125 17.3501 17 16.5001 17C15.6501 17 14.8418 17.125 14.0751 17.375C13.3084 17.625 12.6084 17.9667 11.9751 18.4C11.6418 18.6333 11.2668 18.7417 10.8501 18.725C10.4334 18.7083 10.0834 18.5583 9.8001 18.275C9.51676 17.975 9.37509 17.6208 9.37509 17.2125C9.37509 16.8042 9.54176 16.475 9.87509 16.225C10.7918 15.525 11.8126 14.9792 12.9376 14.5875C14.0626 14.1958 15.2501 14 16.5001 14ZM16.5001 8C18.5834 8 20.5459 8.34167 22.3876 9.025C24.2293 9.70833 25.8834 10.675 27.3501 11.925C27.6834 12.2083 27.8584 12.5583 27.8751 12.975C27.8918 13.3917 27.7501 13.75 27.4501 14.05C27.1668 14.3333 26.8168 14.4792 26.4001 14.4875C25.9834 14.4958 25.6084 14.3667 25.2751 14.1C24.0751 13.1167 22.7293 12.3542 21.2376 11.8125C19.7459 11.2708 18.1668 11 16.5001 11C14.8334 11 13.2543 11.2708 11.7626 11.8125C10.2709 12.3542 8.9251 13.1167 7.7251 14.1C7.39176 14.3667 7.01676 14.4958 6.6001 14.4875C6.18343 14.4792 5.83343 14.3333 5.5501 14.05C5.2501 13.75 5.10843 13.3917 5.1251 12.975C5.14176 12.5583 5.31676 12.2083 5.6501 11.925C7.11676 10.675 8.77093 9.70833 10.6126 9.025C12.4543 8.34167 14.4168 8 16.5001 8Z"
                fill="#8B5CF6"
              />
            </svg>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">22</span>
          </div>
          <span className="text-sm text-[#4B5563]">With active campaigns</span>
        </div>

        {/* Conversion rate */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#374151] font-medium">Conversion rate</span>

            <RateIcon />
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">6.4%</span>
          </div>
          <span className="text-sm text-[#4B5563]">
            Average across campaigns
          </span>
        </div>
      </div>

      <MarketingTable data={marketData} />
    </div>
  );
};

export default Marketing;
