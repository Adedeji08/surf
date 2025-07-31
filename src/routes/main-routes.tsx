import Mainlayout from "../components/layout";
import DashboardOverview from "../pages/dashboard";
import LocationDashboard from "../pages/location";
import CreateWifiLocation from "../pages/location/create-location";
import MarketingDashboard from "../pages/marketing";
import CreateCampaign from "../pages/marketing/campaigns";
import EditCampaign from "../pages/marketing/edit-campaign";
import AuthGuard from "../utils/route-gaurd/auth-guard";

interface RouteConfig {
  path: string;
  title?: string;
}

export interface RouteConfigMap {
  overview: RouteConfig;
  orders: RouteConfig;
  withdrawals: RouteConfig;
  createOrder: RouteConfig;
  withdrawalDetails: RouteConfig;
  [key: string]: RouteConfig;
}

export const routeConfig: RouteConfigMap = {
  overview: {
    path: "overview",
    title: "Overview",
  },
  orders: {
    path: "orders",
    title: "Orders",
  },
  withdrawals: {
    path: "withdrawals",
    title: "Withdrawals",
  },
  createOrder: {
    path: "create-order",
    title: "Create Order",
  },
  analytics: {
    path: "analytics",
    title: "Analytics",
  },
  withdrawalDetails: {
    path: "withdrawal/details/:id",
  },
};

// =======|| MAIN ROUTING ||========= //
const MainRoutes = [
  {
    path: "/",
    element: (
      <AuthGuard>
        <Mainlayout />
      </AuthGuard>
    ),
    children: [
      { path: "/dashboard", element: <DashboardOverview /> },
      { path: "/marketing", element: <MarketingDashboard /> },
      { path: "/create-campaign", element: <CreateCampaign /> },
       { path: "/create-location", element: <CreateWifiLocation /> },
      { path: "/campaign/:id", element: <EditCampaign /> },
      { path: "/location", element: <LocationDashboard /> },
    ],
  },
];

export default MainRoutes;
