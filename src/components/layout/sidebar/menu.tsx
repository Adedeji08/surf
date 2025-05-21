import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useRequest from "../../hook/use-req";


interface MenuItemProps {
  to?: any;
  label: any;
  icon?: any;
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ to, label, icon, onClick }) => {
  const location = useLocation();
  const active = location.pathname === to;
  const isSettings = to === "/account";
  const [backgroundWhite, setBackgroundWhite] = useState(false);

  const handleMouseEnter = () => {
    setBackgroundWhite(true);
  };

  const handleMouseLeave = () => {
    setBackgroundWhite(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <Link to={to || "#"} onClick={handleClick}>
      <div
        className={`flex w-full gap-6 items-center mb-3 p-2 text-[14px] rounded-md font-semibold fill-base cursor-pointer
          ${
            active
              ? "bg-[#F9FAFB] text-[#1D2939]  border border-[#D0D5DD]"
              : "hover:bg-gray-100 text-[#475467]"
          }
          `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* <Icon
          name={icon}
          className={backgroundWhite ? "fill-white" : "fill-white"}
        /> */}
        {label}
      </div>
    </Link>
  );
};

const Menu: React.FC = () => {
  const token = localStorage.getItem("token");
  const location = useLocation();
  const isSettings = location.pathname.includes("account");

  const { makeRequest: getSessionId, loading } = useRequest(
    "/user/mediation-centre",
    "GET",
    {
      Authorization: `Bearer ${token}`,
    }
  );


  const menuItems: MenuItemProps[] = [
    { to: "/overview", icon: "overviewicon", label: "Overview" },
    { to: "/orders", icon: "ordersicon", label: "Orders" },
    { to: "/withdrawals", icon: "withdrawalicon", label: "Withdrawals" },
    // { to: "/analytics", icon: "analyticsicon", label: "Analytics" },
    {
      icon: "mediationicon",
      label: "Mediation Center",
    
    },
  ];

  return (
    <div>
      {menuItems.map((item, index) => (
        <MenuItem
          key={index}
          to={item.to}
          label={
            item.label === "Mediation Center" && loading
              ? "Loading..."
              : item.label
          }
          icon={item.icon}
          onClick={item.onClick}
        />
      ))}
    </div>
  );
};

export default Menu;