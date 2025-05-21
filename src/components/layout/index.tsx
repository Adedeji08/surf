import React, { useState, useEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import classNames from "classnames";
import Sidebar1 from "./sidebar/index";
import useRequest from "../hook/use-req";
import DashBoardsHeader from "./dashboard-header";


interface User {
  fullname: string;
  userType: string;
  profilePhoto: string;
}

const DashboardLayout = () => {
  const { pathname } = useLocation();
  const [user, setUser] = useState<User>();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const sidebarBackgroundCheck = pathname.split("/")[1];
  const [showSidebar, setShowSidebar] = useState(true);
  const isSettings =
    pathname.includes("account") || pathname.includes("create-link");
  // const showSidebar = !pathname.startsWith("/notification");

  const { makeRequest: getUser } = useRequest("/user/profile", "GET");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isSignoutModalVisible, setIsSignoutModalVisible] = useState(false);
  const navigate = useNavigate();

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      const [response] = await getUser();
      setUser(response?.data);
    };
    fetchData();

    // This is for mobile screen menu drawer
    const handleScroll = () => {
      setIsScrolling(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const routesWithoutSidebar = ["/notification", "/create-link"];

  useEffect(() => {
    if (routesWithoutSidebar.includes(pathname)) {
      setShowSidebar(false);
    } else {
      setShowSidebar(true);
    }
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        handleCloseSidebar();
      }
    };

    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarOpen, handleCloseSidebar]);

  useEffect(() => {
    if (
      [
        "",
        "Overview",
        "dashboard",
        "Withdrawals",
        "Analytics",
        "Mediation Center",
        // "account",
      ].includes(sidebarBackgroundCheck)
    ) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, [sidebarBackgroundCheck]);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

//   const handleSignOut = () => {
//     signOut();
//     toggleSignoutModal();
//     navigate("/");
//   };

  const toggleSignoutModal = () => {
    setIsSignoutModalVisible(!isSignoutModalVisible);
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="max-w-1500 mx-auto flex min-h-screen md:h-screen overflow-hidden">
      {/* Sidebar Toggle Button for Mobile */}
      {!sidebarOpen && (
        <div
          className={classNames(
            "flex gap-x-8 items-center w-full fixed py-4 md:bg-transparent z-10",
            {
              "bg-white opacity-95 z-30": isScrolling,
            }
          )}
        >
          <button
            className={classNames(
              "md:hidden relative left-4 p-2 rounded-full shadow-lg z-50"
            )}
            onClick={toggleSidebar}
          >
            {/* <Icon name="menuIconOpen" /> */}
          </button>
          {isSettings && (
            <button className="md:hidden left-4">
              {/* <SettingsBack /> */}
            </button>
          )}
        </div>
      )}

      {/* Sidebar */}
      {showSidebar && (
        <aside
          ref={sidebarRef}
          className={classNames(
            "transition-all duration-300  fixed md:static z-40 md:shadow-none shadow-lg",
            {
              "w-[286px]": sidebarOpen,
              "w-0 md:w-[286px]": !sidebarOpen,
            }
          )}
          style={{ height: "100vh" }}
        >
          <div className="p-4" ref={dropdownRef}>
            {/* Vendicon for closing the sidebar on mobile */}
            {sidebarOpen && (
              <button className="md:hidden" onClick={toggleSidebar}>
                {/* <Icon name="vendicon" /> */}
              </button>
            )}

            <Link to="/overview" className="hidden md:block mt-4">
              {/* <Icon name="vendicon" /> */}
            </Link>

            <button
              className="md:flex hidden py-2 mt-8 justify-between items-center px-5 h-[48px] rounded-lg bg-white border border-[#F9FAFB] shadow shadow-[#0307120A] w-full"
              onClick={toggleDropdown}
            >
              <span className="flex items-center gap-3">
                {user?.profilePhoto ? (
                  <img
                    src={user?.profilePhoto}
                    alt="profilePhoto"
                    className="rounded-full border w-[32px] h-[32px] md:w-[32px] md:h-[32px]"
                  />
                ) : (
                //   <Avatar size="large" />
                <></>
                )}
                <span className="text-[14px] text-transform: capitalize; font-semibold text-center">
                  {user?.fullname ?? ""}
                </span>
              </span>
              <span className="mt-0.5">
                {/* <Icon name="dropdownicon" /> */}
              </span>
            </button>

            {sidebarOpen && (
              <button
                className="flex md:hidden py-2 mt-4 justify-between items-center px-5 h-[48px] rounded-lg bg-white border border-[#F9FAFB] shadow shadow-[#0307120A] w-full"
                onClick={toggleDropdown}
              >
                <span className="flex items-center gap-3">
                  {user?.profilePhoto ? (
                    <img
                      src={user?.profilePhoto}
                      alt="profilePhoto"
                      className="rounded-full border w-[32px] h-[32px] md:w-[32px] md:h-[32px]"
                    />
                  ) : (
                    // <Avatar size="large" />
                    <></>
                  )}
                  <span className="text-[14px] text-transform: capitalize font-semibold text-center md:mt-2">
                    {user?.fullname ?? ""}
                  </span>
                </span>
                <span className="mt-0.5">
                  {/* <Icon name="dropdownicon" /> */}
                  <></>
                </span>
              </button>
            )}

            {dropdownOpen && (
              <div className="absolute mt-2 w-[250px] bg-white border border-gray-200 shadow-lg rounded-lg z-10">
                <ul className="space-y-2 text-[#032945] text-[14px]">
                  <Link
                    to="/account"
                    onClick={() => {
                      toggleDropdown();
                      // toggleSidebar();
                      handleCloseSidebar();
                    }}
                  >
                    <li className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100">
                      {/* <Icon name="settingsicon" /> */}
                      <span>Settings</span>
                    </li>
                  </Link>
                  <Link to="/contact">
                    <li className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100">
                      {/* <Icon name="helpicon" /> */}
                      <span>Help</span>
                    </li>
                  </Link>
                  <li className="flex items-center border gap-2 p-2 cursor-pointer hover:bg-gray-100">
                    {/* <Icon name="downloadicon" /> */}
                    <span>Download app</span>
                  </li>
                  <li  onClick={toggleSignoutModal} className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100">
                    {/* <Icon name="logouticon" /> */}
                    <button >Log Out</button>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <Sidebar1 open={sidebarOpen} />
        </aside>
      )}

      {/* Main Content */}
      <main
        className={classNames("flex-grow overflow-y-auto md:py-6 md:px-0", {
          "ml-[286px]": sidebarOpen,
          "ml-0": !sidebarOpen,
          "md:py-0 px-3": !showSidebar,
        })}
        style={{ paddingLeft: sidebarOpen ? "286px" : "0" }}
      >
        <div
          className={classNames("bg-white border rounded-lg", {
            "rounded-none border-none": !showSidebar,
          })}
        >
          {!isSettings && <DashBoardsHeader />}
          <Outlet />
        </div>
      </main>
      {/* <Modal
        width={400}
        open={isSignoutModalVisible}
        onCancel={toggleSignoutModal}
        footer={null}
      >
        <Signout onYes={handleSignOut} onNo={toggleSignoutModal} />
      </Modal> */}
    </div>
  );
};

export default DashboardLayout;