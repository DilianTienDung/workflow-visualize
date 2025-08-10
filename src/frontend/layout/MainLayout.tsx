import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./MainLayout.css";

const MainLayout: React.FC = () => {
  return (
      <div className="layout">
        <aside className="sidebar">
          <h2>Menu</h2>
          <nav>
            <ul>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/workflow">Workflow</Link></li>
              {/* Add more menu items later */}
            </ul>
          </nav>
        </aside>
        <main className="content">
          <Outlet />
        </main>
      </div>
  );
};

export default MainLayout;
