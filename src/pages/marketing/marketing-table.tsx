import React, { useEffect, useState } from "react";
import Table from "../../components/table";
import { useNavigate } from "react-router-dom";
import Input from "../../components/input";

export interface CampaignData {
  _id?: string;
  campaignName: string;
  location?: string;
  ads?: number;
  performance?: string;
  dateRange?: string;
  status?: "Active" | "Scheduled" | "Completed" | "Paused";
}

interface UserTableProps {
  data: CampaignData[];
  selectedStatus?: string;
  handleStatusChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const MarketingTable: React.FC<UserTableProps> = ({ data, selectedStatus }) => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState<CampaignData[]>([]);

  const columns = [
    { header: "Name", accessor: "campaignName" },
    { header: "Location", accessor: "location" },
    { header: "Ads", accessor: "ads" },
    { header: "Performance", accessor: "performance" },
    { header: "Date Range", accessor: "dateRange" },
    { header: "Status", accessor: "status" },
    { header: "", accessor: "_id" },
  ];

  const handleUserClick = (_id: string) => {
    navigate(`/market/${_id}`);
  };

  useEffect(() => {
    const filtered = data?.filter((market) => {});
    setFilteredData(filtered);
  }, [data, selectedStatus]);



  const combinedData = data?.map((campaign) => ({
    ...campaign,
    status: (
      <span
        className={`px-2 py-1 rounded-full text-xs ${
          campaign?.status === "Active"
            ? "bg-green-100 text-green-800"
            : campaign?.status === "Scheduled"
            ? "bg-blue-100 text-blue-800"
            : campaign?.status === "Completed"
            ? "bg-gray-100 text-gray-800"
            : "bg-yellow-100 text-yellow-800"
        }`}
      >
        {campaign?.status}
      </span>
    ),
  
  }));

  return (
    <div className="py-3 bg-white rounded-[6px] border border-[#E2E8F0] mt-10 pt-5">
      <div className="md:flex justify-between px-5">
        <p className="text-base font-semibold">All campaigns</p>
      </div>

      {combinedData?.length > 0 ? (
        <Table
          columns={columns}
          data={combinedData}
          selectedUserId={null}
          onUserClick={handleUserClick}
        />
      ) : (
        <div className="opacity-80 mt-10 font-bold  text-center mx-auto">
          No Data found
        </div>
      )}
    </div>
  );
};

export default MarketingTable;
