import React, { useEffect, useState } from "react";
import { useLocation, matchPath } from "react-router-dom";
import { Bell, Search, ChevronDown } from "lucide-react";
import { routeConfig } from "../../routes/main-routes";
import useRequest from "../hook/use-req";

const DashBoardsHeader = () => {
  const [notificationModal, setNotificationModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const userToken = localStorage.getItem("token");
  const location = useLocation();

  const { makeRequest: getUnreadNotificationsCount } = useRequest(
    `/notifications/unread-count`,
    "GET",
    {
      Authorization: `Bearer ${userToken}`,
    }
  );

  const fetchUnreadNotificationsCount = async () => {
    const [response] = await getUnreadNotificationsCount();
    setUnreadCount(response.data);
  };

  useEffect(() => {
    fetchUnreadNotificationsCount();
  }, []);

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

  function closeNotificationModal() {
    setNotificationModal(false);
  }

  function OpenNotificationModal() {
    setNotificationModal(true);
  }

  return (
    <header className="bg-white border-b border-[#E2E8F0] flex flex-col justify-center h-[76px]">
      <div className="flex items-center justify-between mx-14 md:mx-6">
        {/* Center - Search Bar */}
        <div className=" md:flex items-center max-w-md bg-[#FAFAFAED] w-full ">
          <div className="relative w-full ">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side - Actions and Profile */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button
            type="button"
            onClick={OpenNotificationModal}
            className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="flex w-full items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">AA</span>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-sm font-medium text-gray-900">
                Akol Agement...
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {/* <div className="md:hidden mt-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div> */}
    </header>
  );
};

export default DashBoardsHeader;
