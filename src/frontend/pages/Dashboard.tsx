import React from "react";
import { Metric } from "../types/Metrics";

const Dashboard: React.FC = () => {
  const metrics: Metric[] = [
    { id: "1", label: "Workflows", value: 4 },
    { id: "2", label: "Ongoing Tasks", value: 5 },
    { id: "3", label: "Completed Tasks", value: 10 },
    { id: "4", label: "Pending Reviews", value: 2 },
  ];

  return (
      <div>
        <h1>Dashboard</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
          {metrics.map((metric) => (
              <div
                  key={metric.id}
                  style={{
                    padding: "1rem",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    textAlign: "center"
                  }}
              >
                <h2>{metric.value}</h2>
                <p>{metric.label}</p>
              </div>
          ))}
        </div>
      </div>
  );
};

export default Dashboard;
