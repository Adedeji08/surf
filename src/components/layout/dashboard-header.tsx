import React, { useState } from "react";
import { useLocation, matchPath, useNavigate } from "react-router-dom";
import { Bell, Search, ChevronDown } from "lucide-react";
import { routeConfig } from "../../routes/main-routes";
import { signOut } from "../../utils/function";
import { LogoutIcon, ProfileIcon, SettingsIcon } from "../../assets/icon";
import { Profile } from "../types";
interface UserProfile {
  user: Profile | null;
}
const DashBoardsHeader = ({ user }: UserProfile) => {
  console.log("userddl,", user);
  const [notificationModal, setNotificationModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getCurrentTitle = () => {
    const currentPath = location.pathname;
    for (let routeKey in routeConfig) {
      const route = routeConfig[routeKey];
      const match = matchPath(route.path, currentPath);
      if (match) {
        return route.title || "Dashboard";
      }
    }
    return "Dashboard";
  };

  const closeNotificationModal = () => setNotificationModal(false);
  const openNotificationModal = () => setNotificationModal(true);

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-[#E2E8F0] flex flex-col justify-center h-[76px]">
      <div className="flex items-center justify-between mx-14 md:mx-6">
        {/* Center - Search Bar */}
        <div className="md:flex items-center max-w-md bg-[#FAFAFAED] w-full">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side - Actions and Profile */}
        <div className="flex items-center gap-4 relative">
          {/* Notifications */}
          <button
            type="button"
            onClick={openNotificationModal}
            className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Profile + Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-2"
              onClick={() => setProfileDropdownOpen((prev) => !prev)}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.fullname
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </span>
              </div>
              <div className="hidden md:block text-right">
                <div className="text-sm capitalize font-medium text-gray-900">
                  {user?.fullname}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <ul className="py-1 text-sm text-gray-700">
                  <li>
                    <button
                      className="w-full flex gap-2 text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => navigate("/profile")}
                    >
                      <ProfileIcon />
                      Profile
                    </button>
                  </li>
                  <li>
                    <button
                      className="w-full flex gap-2 text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => navigate("/settings")}
                    >
                      <SettingsIcon />
                      Settings
                    </button>
                  </li>
                  <li>
                    <button
                      className="w-full text-left flex gap-2 px-4 py-2 text-red-600 hover:bg-gray-100"
                      onClick={handleSignOut}
                    >
                      <LogoutIcon />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashBoardsHeader;
