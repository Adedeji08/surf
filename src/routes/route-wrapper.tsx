import React, { useEffect, useState } from "react";
import Routes from "./index";
import { GridLoader	 } from "react-spinners";

const RoutesWrapper: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <GridLoader	 size={50} color="#3b82f6" loading={loading} />
      </div>
    );
  }

  return <Routes />;
};

export default RoutesWrapper;
