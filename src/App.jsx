import Dashboard from "./pages/admin/Dashboard";
import Sidebar from "./components/admin/Sidebar";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FleetManagement from "./pages/admin/Management/Fleet/Fleet";
import AssetManagement from "./pages/admin/Management/Asset/Asset";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Sidebar />}>
          <Route index element={<Dashboard />} />
          <Route path="fleet-management" element={<FleetManagement />} />
          <Route path="asset-management" element={<AssetManagement />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
