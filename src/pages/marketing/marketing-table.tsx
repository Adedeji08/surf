import React, { useEffect, useState } from "react";
import Table from "../../components/table";
import { useNavigate } from "react-router-dom";
import Input from "../../components/input";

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

interface UserTableProps {
  data: MarketingData[];
  selectedStatus?: string;
  handleStatusChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const MarketingTable: React.FC<UserTableProps> = ({ data, selectedStatus }) => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState<MarketingData[]>([]);


  const columns = [
    { header: "Name", accessor: "contactName" },
    { header: "Contact", accessor: "contact" },
    { header: "Type", accessor: "type" },
    { header: "Total Orders", accessor: "totalOrders" },
    { header: "Total Spent", accessor: "totalSpent" },
    { header: "Last Order Date", accessor: "createdAt" },
    { header: "Actions", accessor: "_id" },
  ];

  const handleUserClick = (_id: string) => {
    navigate(`/market/${_id}`);
  };

  useEffect(() => {
    const filtered = data?.filter((market) => {
    });
    setFilteredData(filtered);
  }, [data, selectedStatus,]);

  const combinedData = filteredData?.map((market) => ({
    ...market,
    contact: (
      <div>
        <div>{market.email}</div>
        <div>{market?.contactNumber || "N/A"}</div>
      </div>
    ),

    contactName: (
      <div className="capitalize">
        {market.accountType === "b2b"
          ? market?.businessName
          : market?.contactName}
      </div>
    ),

    type: (
      <div>
        <span className="font-normal rounded-full p-2">
          {market.accountType === "b2b" ? "B2B" : "B2C"}
        </span>
      </div>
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
