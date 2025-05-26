import React from "react";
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
        className={`flex  items-center gap-3 px-4 rounded-[8px] mx-4 py-3 text-sm font-medium transition-colors duration-200 ${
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
  const menuItems: MenuItemProps[] = [
    {
      to: "/",
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
    },
    {
      to: "/#marketing",
      icon: <TrendingUp size={20} />,
      label: "Marketing",
    },
    {
      to: "/#users",
      icon: <Users size={20} />,
      label: "Users",
    },
    {
      to: "/#locations",
      icon: <Wifi size={20} />,
      label: "Wi-Fi locations",
    },
    {
      to: "/#payments",
      icon: <CreditCard size={20} />,
      label: "Payments",
    },
    {
      to: "/#automations",
      icon: <Bot size={20} />,
      label: "AI automations",
    },
    {
      to: "/#analytics",
      icon: <BarChart3 size={20} />,
      label: "Analytics",
    },
    {
      to: "/#splash",
      icon: <Layers size={20} />,
      label: "Splash pages",
    },
  ];

  return (
    <nav className="space-y-1">
      {menuItems.map((item, index) => (
        <MenuItem
          key={index}
          to={item.to}
          label={item.label}
          icon={item.icon}
          onClick={item.onClick}
        />
      ))}
    </nav>
  );
};

export default Menu;
