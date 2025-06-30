import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const navigate = useNavigate();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin", { replace: true });
      setHasAccess(false);
    } else {
      setHasAccess(true);
    }

    // Always stop loading after auth check
    setIsCheckingAuth(false);
  }, [navigate]);

  if (isCheckingAuth) {
    return (
      <div className="h-screen flex justify-center items-center">
        <ClipLoader size={50} color="#3b82f6" />
      </div>
    );
  }

  return hasAccess ? <>{children}</> : null;
};

export default AuthGuard;
