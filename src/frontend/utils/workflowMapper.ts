import { Node, Edge } from "reactflow";
import { Workflow } from "../types/Workflow";

export function workflowToFlow(workflow: Workflow): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = workflow.tasks.map((task, index) => ({
    id: task.id,
    data: { label: task.name },
    position: { x: 200 * index, y: 100 }, // must have a starting position
    draggable: true, // allow dragging
    type: "default"
  }));

  const edges: Edge[] = workflow.tasks
  .filter(t => t.requires)
  .map(t => {
    const sourceTask = workflow.tasks.find(task => task.name === t.requires);
    return {
      id: `e${sourceTask?.id}-${t.id}`,
      source: sourceTask!.id,
      target: t.id,
    };
  });

  return { nodes, edges };
}
