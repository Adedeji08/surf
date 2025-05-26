import React, { useState } from "react";
import Metrics from "../../components/dashboard/metrics";
import { Metric } from "../../components/types";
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

const DashboardOverview = () => {
  const [activeTab, setActiveTab] = useState("Last 7 days");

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

  return (
    <div className="mx-6 my-6">
      <div className="flex justify-between items-start mb-8">
        <section className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back Ako! 👋🏾</p>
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
              d="M7.33325 8.66634H3.99992C3.81103 8.66634 3.6527 8.60245 3.52492 8.47467C3.39714 8.3469 3.33325 8.18856 3.33325 7.99967C3.33325 7.81079 3.39714 7.65245 3.52492 7.52467C3.6527 7.3969 3.81103 7.33301 3.99992 7.33301H7.33325V3.99967C7.33325 3.81079 7.39714 3.65245 7.52492 3.52467C7.6527 3.3969 7.81103 3.33301 7.99992 3.33301C8.18881 3.33301 8.34714 3.3969 8.47492 3.52467C8.6027 3.65245 8.66658 3.81079 8.66658 3.99967V7.33301H11.9999C12.1888 7.33301 12.3471 7.3969 12.4749 7.52467C12.6027 7.65245 12.6666 7.81079 12.6666 7.99967C12.6666 8.18856 12.6027 8.3469 12.4749 8.47467C12.3471 8.60245 12.1888 8.66634 11.9999 8.66634H8.66658V11.9997C8.66658 12.1886 8.6027 12.3469 8.47492 12.4747C8.34714 12.6025 8.18881 12.6663 7.99992 12.6663C7.81103 12.6663 7.6527 12.6025 7.52492 12.4747C7.39714 12.3469 7.33325 12.1886 7.33325 11.9997V8.66634Z"
              fill="#4338CA"
            />
          </svg>
          Quick actions
        </button>
      </div>

      {/* Tabs */}
      <div
        className="
    flex gap-1 mb-8
    md:h-[34px] h-[40px]
    w-full md:w-fit          /* desktop stays “fit”, mobile stretches */
    py-[2px] rounded-lg bg-[#E0E7FF]
    overflow-x-auto          /* 👈 enables horizontal scroll */
    scrollbar-hide           /* optional – hides the scrollbar */
  "
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
        px-4 text-sm rounded-lg transition-colors flex-shrink-0
        ${
          activeTab === tab
            ? "bg-[#FFFFFF] text-[#1F2937]"
            : "text-[#4F46E5] hover:text-gray-900 hover:bg-gray-100"
        }
      `}
          >
            {tab}
          </button>
        ))}
      </div>

      <Metrics metrics={metrics} />
    </div>
  );
};

export default DashboardOverview;
