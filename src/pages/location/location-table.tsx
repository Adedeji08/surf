import React, { useEffect, useState } from "react";
import Table from "../../components/table";
import { useNavigate } from "react-router-dom";
import Input from "../../components/input";

export interface LocationData {
  id?: string;
  locationName: string;
  page?: string;
  city?: string;
  connection?: string;
  bandwidth?: string;
  status?: "Active" | "Scheduled" | "Completed" | "Paused";
}

interface UserTableProps {
  data: LocationData[];
  selectedStatus?: string;
  handleStatusChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const LocationTable: React.FC<UserTableProps> = ({ data, selectedStatus }) => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState<LocationData[]>([]);

  const columns = [
    { header: "Location name", accessor: "locationName" },
    { header: "Page", accessor: "page" },
    { header: "City", accessor: "city" },
    { header: "Connections", accessor: "connection" },
    { header: "Bandwidth", accessor: "bandwidth" },
    { header: "Status", accessor: "status" },
    { header: "", accessor: "id" },
  ];

  const handleUserClick = (id: string) => {
    navigate(`/location#location/${id}`);
  };

  useEffect(() => {
    const filtered = data?.filter((market) => {});
    setFilteredData(filtered);
  }, [data, selectedStatus]);



  const combinedData = data?.map((location) => ({
    ...location,
    status: (
      <span
        className={`px-2 py-1 rounded-full text-xs ${
          location?.status === "Active"
            ? "bg-green-100 text-green-800"
            : location?.status === "Scheduled"
            ? "bg-blue-100 text-blue-800"
            : location?.status === "Completed"
            ? "bg-gray-100 text-gray-800"
            : "bg-yellow-100 text-yellow-800"
        }`}
      >
        {location?.status}
      </span>
    ),
  
  }));

  return (
    <div className="py-3 bg-white rounded-[6px] border border-[#E2E8F0] mt-10 pt-5">
      <div className="md:flex justify-between px-5">
        <p className="text-base font-semibold">All Locations</p>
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

export default LocationTable;
