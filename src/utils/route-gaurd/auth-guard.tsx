import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");
  const [hasShownToast, setHasShownToast] = useState(false);

  useEffect(() => {
    if (isLoggedIn === null && !hasShownToast) {
      navigate("/", { replace: true });
      setHasShownToast(true);
    }
    if (isLoggedIn && window.location.pathname === "/") {
      navigate("/overview", { replace: true });
    }
  }, [isLoggedIn, navigate, hasShownToast]);

  return <>{children}</>;
};

export default AuthGuard;