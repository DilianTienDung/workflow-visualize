import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./frontend/pages/Login";
import Dashboard from "./frontend/pages/Dashboard";
import MainLayout from "./frontend/layout/MainLayout";
import WorkflowPage from "./frontend/pages/WorkflowPage";

const App: React.FC = () => {
  return (
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/workflow" element={<WorkflowPage />} />
          </Route>
        </Routes>
      </Router>
  );
};

export default App;
