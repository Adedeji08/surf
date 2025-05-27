import React from "react";
import "./App.css";
import RoutesWrapper from "./routes/route-wrapper";
import Toast from "./components/toast";

function App() {
  return (
    <>
      <RoutesWrapper />
      <Toast />
    </>
  );
}

export default App;
