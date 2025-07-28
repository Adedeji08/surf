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
  hotspots?: number;
  locations?: number;
  splashPages?: number;
  campaignAds?: number;
}

const DashboardOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Last 7 days");
  const [isLoading, setIsLoading] = useState(false);
  const userToken = localStorage.getItem("token");
  const [user, setUser] = useState<Profile | null>(null);
  const { makeRequest: getProfile } = useRequest("/auth/user", "GET", {
    Authorization: `Bearer ${userToken}`,
  });

  const tabs = ["Today", "Last 7 days", "Last 30 days", "Custom range"];

  // Generate metrics based on active tab
  const generateMetrics = (tab: string): Metric[] => {
    const chartData = generateChartData(tab); // <-- dynamically get chart data

    // Example: sum users
    const sum = (arr: number[]) => arr.reduce((acc, val) => acc + val, 0);
    const format = (num: number) => num.toLocaleString();

    const usersTotal = sum(chartData.map((d) => d.users));
    const sessionsTotal = sum(chartData.map((d) => d.sessions));
    const bandwidthTotal = sum(chartData.map((d) => d.bandwidth));
    const impressionsTotal = sum(chartData.map((d) => d.impressions));
    const hotspots = sum(chartData.map((d) => Number(d.hotspots) || 0));
    const location = sum(chartData.map((d) => Number(d.locations) || 0));
    const SplashPages = sum(chartData.map((d) => d.splashPages ?? 0));
    const CampaignAds = sum(chartData.map((d) => d.campaignAds ?? 0));

    return [
      {
        title: "Users",
        value: format(usersTotal),
        change: "+8.2% vs previous", // Optional: compute real change if needed
        changeType: "positive",
        icon: <User />,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
      },
      {
        title: "Total logins",
        value: format(sessionsTotal),
        change: "+12.1% vs previous",
        changeType: "positive",
        icon: <Total />,
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
      },
      {
        title: "Bandwidth",
        value: `${bandwidthTotal.toFixed(2)} TB`,
        change: "+5.3% vs previous",
        changeType: "positive",
        icon: <Bandwidth />,
        iconBg: "bg-purple-100",
        iconColor: "text-purple-600",
      },
      {
        title: "Avg. Session",
        value: format(impressionsTotal),
        change: "-2.1% vs previous",
        changeType: "negative",
        icon: <AVG />,
        iconBg: "bg-yellow-100",
        iconColor: "text-yellow-600",
      },
      {
        title: "Hotspots",
        value: format(hotspots),
        change: "+3% vs previous",
        changeType: "positive",
        icon: <Hotspot />,
        iconBg: "bg-indigo-100",
        iconColor: "text-indigo-600",
      },
      {
        title: "Locations",
        value: format(location),
        change: "+2% vs previous",
        changeType: "positive",
        icon: <Locations />,
        iconBg: "bg-red-100",
        iconColor: "text-red-600",
      },
      {
        title: "Splash pages",
        value: format(SplashPages),
        change: "+1% vs previous",
        changeType: "positive",
        icon: <Splashes />,
        iconBg: "bg-teal-100",
        iconColor: "text-teal-600",
      },
      {
        title: "Campaign stats",
        value: format(CampaignAds),
        change: "+3% vs previous",
        changeType: "positive",
        icon: <ADs />,
        iconBg: "bg-orange-100",
        iconColor: "text-orange-600",
      },
      // ...others can remain hardcoded or adapt as needed
    ];
  };

  // Generate chart data with more realistic patterns based on time range
const generateChartData = (timeRange: string): ChartDataPoint[] => {
  const now = new Date();
  let days = 7;
  let baseUsers = 2000; // Base daily users
  let baseMultiplier = 1;

  // Define target totals for each time range
  const targetTotals = {
    "Today": { users: 12543, sessions: 18392, bandwidth: 1.2 * 1000 }, // 1.2TB in GB
    "Last 7 days": { users: 81925, sessions: 139270, bandwidth: 14443.03 * 1000 },
    "Last 30 days": { users: 350562, sessions: 595939, bandwidth: 62019.77 * 1000 },
    "Custom range": { users: 89234, sessions: 156743, bandwidth: 8.3 * 1000 }
  };

  switch (timeRange) {
    case "Today":
      days = 24; // 24 hours for today
      baseMultiplier = targetTotals["Today"].users / (baseUsers * 0.2);
      break;
    case "Last 7 days":
      days = 7;
      baseMultiplier = targetTotals["Last 7 days"].users / (baseUsers * days);
      break;
    case "Last 30 days":
      days = 30;
      baseMultiplier = targetTotals["Last 30 days"].users / (baseUsers * days);
      break;
    case "Custom range":
      days = 14;
      baseMultiplier = targetTotals["Custom range"].users / (baseUsers * days);
      break;
    default:
      days = 7;
      baseMultiplier = 1;
  }

  return Array.from({ length: days }, (_, i) => {
    let date: Date;
    let dateStr: string;

    if (timeRange === "Today") {
      date = new Date(now.getTime() - (days - 1 - i) * 60 * 60 * 1000);
      dateStr = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    } else {
      date = new Date(now.getTime() - (days - 1 - i) * 24 * 60 * 60 * 1000);
      dateStr = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }

    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const weekendMultiplier = isWeekend ? 0.7 : 1;
    const dailyVariation = 0.8 + Math.random() * 0.4; // Random variation between 0.8 and 1.2

    // Calculate values that will sum to the target totals
    const dailyUsers = Math.floor(baseUsers * baseMultiplier * dailyVariation * weekendMultiplier);
    const dailySessions = Math.floor(dailyUsers * 1.7); // ~1.7 sessions per user
    const dailyBandwidth = Math.floor(dailyUsers * 0.2); // ~0.2GB per user
    const dailyImpressions = Math.floor(dailyUsers * 1.2); // ~1.2 impressions per user

    return {
      date: dateStr,
      users: dailyUsers,
      sessions: dailySessions,
      bandwidth: dailyBandwidth,
      impressions: dailyImpressions,
      hotspots: Math.floor((Math.random() * 5 + 1) * baseMultiplier),
      locations: Math.floor((Math.random() * 3 + 1) * baseMultiplier),
      splashPages: Math.floor((Math.random() * 10 + 5) * baseMultiplier),
      campaignAds: Math.floor((Math.random() * 8 + 2) * baseMultiplier),
    };
  });
};

  // Handle tab change with loading state
  const handleTabChange = async (tab: string) => {
    setIsLoading(true);
    setActiveTab(tab);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsLoading(false);
  };

  const metrics = generateMetrics(activeTab);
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
            onClick={() => handleTabChange(tab)}
            disabled={isLoading}
            className={`px-4 text-sm rounded-lg transition-colors flex-shrink-0 relative ${
              activeTab === tab
                ? "bg-[#FFFFFF] text-[#1F2937]"
                : "text-[#4F46E5] hover:text-gray-900 hover:bg-gray-100"
            } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {tab}
            {isLoading && activeTab === tab && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Loading overlay for metrics */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-gray-600">Updating data...</span>
            </div>
          </div>
        )}

        <Metrics metrics={metrics} />

        <DashboardChart
          data={chartData}
          title={`Summary statistics - ${activeTab}`}
          height={400}
        />
      </div>
    </div>
  );
};

export default DashboardOverview;
