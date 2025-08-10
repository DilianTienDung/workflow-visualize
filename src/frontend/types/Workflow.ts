export interface Task {
  id: string;
  name: string;
  type?: string;
  requires?: string; // previous task name to execute first
  [key: string]: any; // extra dynamic fields
}

export interface Workflow {
  workflowName: string;
  tasks: Task[];
}
