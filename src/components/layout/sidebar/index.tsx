import React from "react";
import classNames from "classnames";
import Menu from "./menu";
import { Link } from "react-router-dom";
import { LogoIcon } from "../../../assets/icon";

interface SidebarProps {
  open: boolean;
}

const Sidebar1: React.FC<SidebarProps> = ({ open }) => {
  return (
    <div
      className={classNames(
        "bg-white border-r border-gray-200 h-full flex flex-col",
        { "w-[258px]": open, "w-0 md:w-[258px]": !open },
        "transition-all duration-300"
      )}
    >
      {/* Logo Section */}
      <div className="hidden md:block border-b h-[76px] border-gray-100">
        <Link to="/" className="flex items-center gap-2">
          <LogoIcon />
        </Link>
      </div>

      {/* Menu Section */}
      <div className="flex-1 py-4">
        <Menu />
      </div>
    </div>
  );
};

export default Sidebar1;
