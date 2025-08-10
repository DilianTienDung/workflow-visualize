import React, { useState, useCallback, useEffect, useMemo } from "react";
import ReactFlow, {
  Controls,
  MiniMap,
  Background,
  Node,
  Edge,
  Position,
  applyNodeChanges,
  applyEdgeChanges,
  OnNodesChange,
  OnEdgesChange,
  NodeMouseHandler
} from "reactflow";
import "reactflow/dist/style.css";

import { Workflow, Task } from "../types/Workflow";

const defaultWorkflow: Workflow = {
  workflowName: "Example Workflow",
  tasks: [
    { id: "1", name: "Start" },
    { id: "2", name: "Step A", requires: "1", description: "First step" },
    { id: "3", name: "Step B", requires: "2", description: "Second step" },
    { id: "4", name: "End", requires: "3" }
  ]
};

const WorkflowPage: React.FC = () => {
  const [jsonInput, setJsonInput] = useState(
      JSON.stringify(defaultWorkflow, null, 2)
  );
  const [workflow, setWorkflow] = useState<Workflow>(defaultWorkflow);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  // Calculate vertical layout when workflow changes
  useEffect(() => {
    const nodePositions: Record<string, { x: number; y: number }> = {};
    const visited = new Set<string>();
    const verticalSpacing = 150;
    let currentY = 0;
    const x = 0;

    function placeNode(task: Task) {
      if (visited.has(task.id)) return;
      visited.add(task.id);

      if (task.requires) {
        const parentTask = workflow.tasks.find((t) => t.id === task.requires);
        if (parentTask) {
          placeNode(parentTask);
          nodePositions[task.id] = {
            x,
            y: nodePositions[parentTask.id].y + verticalSpacing
          };
        }
      } else {
        nodePositions[task.id] = { x, y: currentY };
        currentY += verticalSpacing;
      }
    }

    workflow.tasks.forEach(placeNode);

    const newNodes: Node[] = workflow.tasks.map((task) => ({
      id: task.id,
      data: { label: task.name },
      position: nodePositions[task.id],
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top
    }));

    const newEdges: Edge[] = workflow.tasks
    .filter((task) => task.requires)
    .map((task) => ({
      id: `${task.requires}-${task.id}`,
      source: task.requires!,
      target: task.id
    }));

    setNodes(newNodes);
    setEdges(newEdges);
  }, [workflow]);

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJsonInput(e.target.value);
    try {
      const parsed: Workflow = JSON.parse(e.target.value);
      setWorkflow(parsed);
    } catch {
      // Ignore invalid JSON
    }
  };

  const onNodeClick: NodeMouseHandler = useCallback(
      (_event, node: Node) => {
        const task = workflow.tasks.find((t) => t.id === node.id);
        setSelectedTask(task || null);
      },
      [workflow]
  );

  const onNodesChange: OnNodesChange = useCallback(
      (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
      []
  );

  const onEdgesChange: OnEdgesChange = useCallback(
      (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
      []
  );

  return (
      <div
          className="workflow-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "300px 1fr 300px",
            height: "100vh"
          }}
      >
        {/* JSON Input */}
        <div style={{ padding: "10px", borderRight: "1px solid #ccc" }}>
          <h3>Workflow JSON</h3>
          <textarea
              style={{ width: "100%", height: "90%" }}
              value={jsonInput}
              onChange={handleJsonChange}
          />
        </div>

        {/* React Flow Canvas */}
        <div style={{ borderRight: "1px solid #ccc" }}>
          <ReactFlow
              nodes={nodes}
              edges={edges}
              fitView
              onNodeClick={onNodeClick}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
          >
            <MiniMap />
            <Controls />
            <Background />
          </ReactFlow>
        </div>

        {/* Task Details */}
        <div style={{ padding: "10px" }}>
          <h3>Task Details</h3>
          {selectedTask ? (
              <pre>{JSON.stringify(selectedTask, null, 2)}</pre>
          ) : (
              <p>Click a task to see details</p>
          )}
        </div>
      </div>
  );
};

export default WorkflowPage;
