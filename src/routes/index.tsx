import { useRoutes } from "react-router-dom";
import SignUp from "../pages/auth/signup";
import Signin from "../pages/auth/signin/signin";
import ForgotPassword from "../pages/auth/forgot-password";
import ResetPassword from "../pages/auth/reset-password";
import MainRoutes from "./main-routes";
import Landing from "./landing";
// ================|| ROUTING RENDER ||================ //

export default function ThemeRoutes() {
  return useRoutes([
     Landing,
    ...MainRoutes,
    { path: "/signup", element: <SignUp /> },
    { path: "/signin", element: <Signin /> },
    { path: "/forgot-password", element: <ForgotPassword /> },
    { path: "/reset-password", element: <ResetPassword /> },
  ]);
}
