import React from "react";

interface WorkflowInputPanelProps {
  jsonValue: string;
  onChange: (value: string) => void;
}

export default function WorkflowInputPanel({ jsonValue, onChange }: WorkflowInputPanelProps) {
  return (
      <div style={{ marginBottom: "10px" }}>
      <textarea
          style={{ width: "100%", height: "150px" }}
          value={jsonValue}
          onChange={(e) => onChange(e.target.value)}
      />
      </div>
  );
}
