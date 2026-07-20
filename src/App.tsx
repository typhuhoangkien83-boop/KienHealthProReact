import { useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./components/Dashboard";
import Glucose from "./components/Glucose";
import HbA1c from "./components/HbA1c";
import BloodPressure from "./components/BloodPressure";
import Weight from "./components/Weight";
import Liver from "./components/Liver";
import Kidney from "./components/Kidney";
import Urine from "./components/Urine";
import Charts from "./components/Charts";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div>

      <Header />

      <div
        style={{
          display: "flex",
          gap: 20,
          padding: 20,
          alignItems: "flex-start",
        }}
      >

        <Sidebar page={page} setPage={setPage} />

        <div
          style={{
            flex: 1,
            background: "#fff",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 0 10px #ddd",
          }}
        >

          {page === "dashboard" && <Dashboard />}

          {page === "glucose" && <Glucose />}

          {page === "hba1c" && <HbA1c />}

          {page === "bloodpressure" && <BloodPressure />}

          {page === "weight" && <Weight />}

          {page === "liver" && <Liver />}

          {page === "kidney" && <Kidney />}

          {page === "urine" && <Urine />}
      {page === "charts" && <Charts />}

        </div>

      </div>

    </div>
  );
}

export default App;