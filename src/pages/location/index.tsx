import React from "react";
import { useNavigate } from "react-router-dom";
import Location from "./location";

export interface LocationData {
  id?: string;
  locationName: string;
  page?: string;
  city?: string;
  connection?: string;
  bandwidth?: string;
  status?: "Active" | "Scheduled" | "Completed" | "Paused";
}

const LocationDashboard = () => {
  const navigate = useNavigate();
  function CreateLocation() {
    navigate("/create-location");
  }
  const [locationDatas, setLocationData] = React.useState<LocationData[]>([
    {
      id: "1",
      locationName: "Airport wifi",
      page: "Airport login",
      city: "Abuja",
      connection: "1,245",
      bandwidth: "128GB",
      status: "Active",
    },
    {
      id: "2",
      locationName: "Mall center",
      page: "Sign up",
      city: "Lagos",
      connection: "3,978",
      bandwidth: "300GB",
      status: "Scheduled",
    },
    {
      id: "3",
      locationName: "Library",
      page: "Sign up",
      city: "Abia",
      connection: "567",
      bandwidth: "200GB",
      status: "Active",
    },
    {
      id: "4",
      locationName: "Cafeteria",
      page: "Login In",
      city: "Rivers", 
      connection: "567",
      bandwidth: "128GB",
      status: "Completed",
    },
    {
      id: "5",
      locationName: "Hotel Lobby",
      page: "Sign up",
      city: "Delta",
      connection: "567",
      bandwidth: "128GB",
      status: "Completed",
    },
    // Add more dummy data as needed
  ]);
  return (
    <div className="mx-6 my-6">
      <div className="flex justify-between items-start mb-8">
        <section className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-900">
            Wi-Fi locations
          </h1>
          <p className="text-gray-600">Manage your WiFi hotspot locations.</p>
        </section>

        <button
          onClick={CreateLocation}
          className="text-sm border flex gap-2 rounded-lg items-center bg-[#3730A3] px-3 h-[40px] text-[#fff] font-semibold hover:bg-[#3B82F6] transition-colors"
        >
          Create location
        </button>
      </div>

      <Location data={locationDatas} />
    </div>
  );
};

export default LocationDashboard;
