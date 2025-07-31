import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Wifi,
  CreditCard,
  Bot,
  BarChart3,
  Layers,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface MenuItemProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ to, label, icon, onClick }) => {
  const location = useLocation();
  const active = location.pathname === to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <Link to={to || "#"} onClick={handleClick} className="block">
      <div
        className={`flex items-center gap-3 px-4 rounded-[8px] mx-4 py-3 text-sm font-medium transition-colors duration-200 ${
          active
            ? "bg-[#E0E7FF] text-[#4338CA] border-r-2 border-[#F1F5F9]"
            : "text-[#4B5563] hover:bg-[#E0E7FF] hover:text-gray-900"
        }`}
      >
        <span
          className={`w-5 h-5 ${active ? "text-blue-600" : "text-gray-400"}`}
        >
          {icon}
        </span>
        <span>{label}</span>
      </div>
    </Link>
  );
};

const Menu: React.FC = () => {
  const [marketingOpen, setMarketingOpen] = useState(false);
  const location = useLocation();

  const isMarketingActive =
    location.pathname.startsWith("/marketing/campaigns") ||
    location.pathname.startsWith("/marketing/logs");

  return (
    <nav className="space-y-1">
      <MenuItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />

      {/* Marketing Dropdown */}
      <div className="block">
        <div
          onClick={() => setMarketingOpen((prev) => !prev)}
          className={`flex items-center justify-between gap-3 px-4 mx-4 py-3 rounded-[8px] text-sm font-medium cursor-pointer transition-colors duration-200 ${
            isMarketingActive || marketingOpen
              ? "bg-[#E0E7FF] text-[#4338CA]"
              : "text-[#4B5563] hover:bg-[#E0E7FF] hover:text-gray-900"
          }`}
        >
          <Link to={"/marketing"} className="flex items-center gap-3">
            <TrendingUp
              size={20}
              className={isMarketingActive ? "text-blue-600" : "text-gray-400"}
            />
            <span>Marketing</span>
          </Link>
          {marketingOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>

        {marketingOpen && (
          <div className="mt-1 space-y-1">
            <MenuItem
              to="/create-campaign"
              icon={<span className="w-2" />}
              label="Campaigns"
            />
          </div>
        )}
      </div>

      {/* Other menu items */}
      <MenuItem to="/#users" icon={<Users size={20} />} label="Users" />
      <MenuItem
        to="/location"
        icon={<Wifi size={20} />}
        label="Wi-Fi locations"
      />
      <MenuItem
        to="/#payments"
        icon={<CreditCard size={20} />}
        label="Payments"
      />
      <MenuItem
        to="/#automations"
        icon={<Bot size={20} />}
        label="AI automations"
      />
      <MenuItem
        to="/#analytics"
        icon={<BarChart3 size={20} />}
        label="Analytics"
      />
      <MenuItem
        to="/#splash"
        icon={<Layers size={20} />}
        label="Splash pages"
      />
    </nav>
  );
};

export default Menu;
