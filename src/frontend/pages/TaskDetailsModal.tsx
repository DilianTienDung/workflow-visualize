import React from "react";

interface Task {
  id: string;
  name: string;
  type: string;
  requires?: string[];
}

interface TaskDetailsModalProps {
  task: Task | null;
  onClose: () => void;
}

export default function TaskDetailsModal({ task, onClose }: TaskDetailsModalProps) {
  if (!task) return null;

  return (
      <div style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          minWidth: "300px"
        }}>
          <h2>{task.name}</h2>
          <p><b>ID:</b> {task.id}</p>
          <p><b>Type:</b> {task.type}</p>
          {task.requires && <p><b>Requires:</b> {task.requires.join(", ")}</p>}
          <button onClick={onClose}>Close</button>
        </div>
      </div>
  );
}
