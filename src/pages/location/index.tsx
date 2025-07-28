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
      page: "Landing",
      city: "Abuja",
      connection: "21,972",
      bandwidth: "10.42TB",
      status: "Active",
    },
    {
      id: "2",
      locationName: "Mall center",
      page: "Sign up",
      city: "Lagos",
      connection: "13,978",
      bandwidth: "8.04TB",
      status: "Active",
    },
    {
      id: "3",
      locationName: "Library",
      page: "Signup",
      city: "Abia",
      connection: "72",
      bandwidth: "0.91TB",
      status: "Active",
    },
    {
      id: "4",
      locationName: "Cafeteria",
      page: "Login",
      city: "Rivers", 
      connection: "--",
      bandwidth: "--",
      status: "Scheduled",
    },
    {
      id: "5",
      locationName: "Hotel Lobby",
      page: "Login",
      city: "Edo",
      connection: "104",
      bandwidth: "0.87TB",
      status: "Scheduled",
    },

    {
      id: "6",
      locationName: "Hotel Place",
      page: "Login",
      city: "Bayelsa",
      connection: "100",
      bandwidth: "940GB",
      status: "Active",
    },

    {
      id: "7",
      locationName: "Hotel Lobby",
      page: "Landing",
      city: "Warri",
      connection: "94",
      bandwidth: "910GB",
      status: "Active",
    },

    {
      id: "8",
      locationName: "Mall",
      page: "Signup",
      city: "Uyo",
      connection: "120",
      bandwidth: "900GB",
      status: "Scheduled",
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
