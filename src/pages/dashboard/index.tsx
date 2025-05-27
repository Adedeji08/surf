import React, { useEffect, useState } from "react";
import Metrics from "../../components/dashboard/metrics";
import { Metric, Profile } from "../../components/types";
import {
  AVG,
  Bandwidth,
  Hotspot,
  Total,
  User,
  Locations,
  Splashes,
  ADs,
} from "../../assets/icon";
import DashboardChart from "../../components/charts/dynamic-chart";
import useRequest from "../../components/hook/use-req";


// Define the chart data interface
interface ChartDataPoint {
  date: string;
  users: number;
  sessions: number;
  bandwidth: number;
  impressions: number;
}

const DashboardOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Last 7 days");
   const userToken = localStorage.getItem("token");
     const [user, setUser] = useState<Profile | null>(null);
    const { makeRequest: getProfile } = useRequest("/auth/user", "GET", {
      Authorization: `Bearer ${userToken}`,
    });
  const tabs = ["Today", "Last 7 days", "Last 30 days", "Custom range"];

  const metrics: Metric[] = [
    {
      title: "Users",
      value: "51,345",
      change: "+12.5% vs last period",
      changeType: "positive",
      icon: <User />,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Total logins",
      value: "83,392",
      change: "+15.3% vs last period",
      changeType: "positive",
      icon: <Total />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Bandwidth",
      value: "5TB",
      change: "+18.3% vs last period",
      changeType: "positive",
      icon: <Bandwidth />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Avg. Session",
      value: "12m 45s",
      change: "-1.1% vs last period",
      changeType: "negative",
      icon: <AVG />,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
    {
      title: "Hotspots",
      value: "124",
      change: "+2% vs last period",
      changeType: "positive",
      icon: <Hotspot />,
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
    },
    {
      title: "Locations",
      value: "45",
      change: "-4% vs last period",
      changeType: "negative",
      icon: <Locations />,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Splash pages",
      value: "35",
      change: "+6% vs last period",
      changeType: "positive",
      icon: <Splashes />,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
    },
    {
      title: "Campaign stats",
      value: "215",
      change: "+2% vs last period",
      changeType: "positive",
      icon: <ADs />,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  // Generate sample chart data based on active tab
  const generateChartData = (timeRange: string): ChartDataPoint[] => {
    const now = new Date();
    let days = 7;
    
    switch (timeRange) {
      case "Today":
        days = 1;
        break;
      case "Last 7 days":
        days = 7;
        break;
      case "Last 30 days":
        days = 30;
        break;
      default:
        days = 7;
    }

    return Array.from({ length: days }, (_, i) => {
      const date = new Date(now.getTime() - (days - 1 - i) * 24 * 60 * 60 * 1000);
      const dateStr = timeRange === "Today" 
        ? date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
          })
        : date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
          });
      
      return {
        date: dateStr,
        users: Math.floor(Math.random() * 500) + 100, // Bar chart data (lower values)
        sessions: Math.floor(Math.random() * 40) + 20, // Orange line
        bandwidth: Math.floor(Math.random() * 30) + 15, // Green line  
        impressions: Math.floor(Math.random() * 25) + 10, // Blue line
      };
    });
  };

  const chartData = generateChartData(activeTab);

    useEffect(() => {
      const fetchData = async () => {
        const [response] = await getProfile();
        setUser(response?.data);
      };
      fetchData();
    }, []);

  return (
    <div className="mx-6 my-6">
      <div className="flex justify-between items-start mb-8">
        <section className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back {user?.fullname} 👋🏾</p>
        </section>

        <button className="text-sm border flex gap-2 rounded-lg items-center border-[#A5B4FC] px-3 h-[40px] text-[#4338CA] font-semibold hover:bg-indigo-50 transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.33325 8.66634H3.99992C3.81103 8.66634 3.6527 8.60245 3.52492 8.47467C3.39714 8.3469 3.81103 8.18856 3.99992 7.99967C3.99992 7.81079 4.06381 7.65245 4.19159 7.52467C4.31937 7.3969 4.4777 7.33301 4.66659 7.33301H7.99992V3.99967C7.99992 3.81079 8.06381 3.65245 8.19159 3.52467C8.31937 3.3969 8.4777 3.33301 8.66659 3.33301C8.85548 3.33301 9.01381 3.3969 9.14159 3.52467C9.26937 3.65245 9.33325 3.81079 9.33325 3.99967V7.33301H12.6666C12.8555 7.33301 13.0138 7.3969 13.1416 7.52467C13.2694 7.65245 13.3333 7.81079 13.3333 7.99967C13.3333 8.18856 13.2694 8.3469 13.1416 8.47467C13.0138 8.60245 12.8555 8.66634 12.6666 8.66634H9.33325V11.9997C9.33325 12.1886 9.26937 12.3469 9.14159 12.4747C9.01381 12.6025 8.85548 12.6663 8.66659 12.6663C8.4777 12.6663 8.31937 12.6025 8.19159 12.4747C8.06381 12.3469 7.99992 12.1886 7.99992 11.9997V8.66634Z"
              fill="#4338CA"
            />
          </svg>
          Quick actions
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 md:h-[34px] h-[40px] w-full md:w-fit py-[2px] rounded-lg bg-[#E0E7FF] overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 text-sm rounded-lg transition-colors flex-shrink-0 ${
              activeTab === tab
                ? "bg-[#FFFFFF] text-[#1F2937]"
                : "text-[#4F46E5] hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Metrics metrics={metrics} />
      
      <DashboardChart 
        data={chartData}
        title="Summary statistics"
        height={400}
      />
    </div>
  );
};

export default DashboardOverview;