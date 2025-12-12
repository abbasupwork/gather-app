import React from "react";
import Plan from "./pages/plan.jsx";
import Record from "./pages/record.jsx";
import Report from "./pages/report.jsx";
import Qsai from "./pages/qs-ai.jsx";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      {" "}
      <Router>
        <Routes>
          <Route path="/plan" element={<Plan />} />
          <Route path="/record" element={<Record />} />
          <Route path="/report" element={<Report />} />
          <Route path="/qsai" element={<Qsai />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
