
import Mainlayout from "../components/layout";
import DashboardOverview from "../pages/dashboard";
import MarketingDashboard from "../pages/marketing";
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
       { path: "/", element: <DashboardOverview /> },
        { path: "/marketing", element: <MarketingDashboard /> },
    //   { path: "create-link", element: <CreateLink /> },

    //   {
    //     path: routeConfig.overview.path,
    //     element: <DashboardOverview />,
    //     handle: { title: routeConfig.overview?.title },
    //   },
    //   {
    //     path: routeConfig.orders.path,
    //     element: <OrderDashboard />,
    //     handle: { title: routeConfig.orders?.title },
    //   },
    //   {
    //     path: routeConfig.withdrawals.path,
    //     element: <Withdrawals />,
    //     handle: { title: routeConfig.withdrawals?.title },
    //   },
    //   {
    //     path: routeConfig.withdrawalDetails.path,
    //     element: <Details />,
    //   },
    //   {
    //     path: routeConfig.analytics.path,
    //     element: <Analytics />,
    //     handle: { title: routeConfig.analytics?.title },
    //   },
    //   {
    //     path: "account",
    //     element: <Settings />,
    //     handle: { title: "Account Settings" },
    //   },
    ],
  },
];

export default MainRoutes;