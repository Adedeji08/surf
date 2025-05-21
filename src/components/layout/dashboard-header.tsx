import React, { useEffect, useState } from "react";
import { useLocation, matchPath } from "react-router-dom";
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
  }, [])

  const getCurrentTitle = () => {
    const currentPath = location.pathname;
    for (let routeKey in routeConfig) {
      const route = routeConfig[routeKey];
      const match = matchPath(route.path, currentPath);
      if (match) {
        return route.title || "Overview";
      }
    }

    return "Overview"; 
  };

  function closeNotificationModal() {
    setNotificationModal(false);
  }

  function OpenNotificationModal() {
    setNotificationModal(true);
  }

  return (
    <div className="relative flex justify-between p-5">
      <h1 className="text-[14px] hidden lg:block md:text-[20px] text-[#1D2939] font-semibold">
        {getCurrentTitle()}
      </h1>
      <h1 className="text-[14px] lg:hidden md:text-[20px]"></h1>
      <div className="flex gap-3">
        <button type="button" onClick={OpenNotificationModal} className="z-20">
          {/* <Icon name="notificationicon" /> */}
          {unreadCount > 0 && (
            <span className="absolute top-3 right-44 translate-x-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full leading-nonel">
              {unreadCount}
            </span>
          )}
        </button>
        {/* <CreateOrderButton /> */}
      </div>
      {/* <Notification
        isVisible={notificationModal}
        onClose={closeNotificationModal}
        fetchUnreadNotificationsCount={fetchUnreadNotificationsCount}
      /> */}
    </div>
  );
};

export default DashBoardsHeader;