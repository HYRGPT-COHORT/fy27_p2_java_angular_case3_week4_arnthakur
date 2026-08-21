export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type Status = 'TODO' | 'DEVELOPMENT' | 'TESTING' | 'COMPLETED';
export type IssueType = 'BUG' | 'TASK' | 'STORY' | 'EPIC';

export interface Issue {
  id: number;             // issue.id (server-managed)
  assignee: number;       // issue.assignee INT
  createdOn: string;      // issue.created_on DATE (server-managed)
  lastUpdated: string;    // issue.last_updated DATE (server-managed)
  project: number;        // issue.project INT
  description: string;    // issue.description VARCHAR(255)
  summary: string;        // issue.summary VARCHAR(255)
  priority: Priority;     // issue.priority ENUM
  status: Status;         // issue.status ENUM
  createdBy: number;      // issue.created_by INT
  sprint: string;         // issue.sprint VARCHAR(255)
  storyPoint: number;     // issue.story_point INT
  tags: string;           // issue.tags VARCHAR(255)
  type: IssueType;        // issue.type ENUM
}

// Body sent to POST /issues and PUT /issues/{id}
// = editable columns only; id/created_on/last_updated are set by the backend
export interface CreateIssueRequest {
  assignee: number;
  project: number;
  description: string;
  summary: string;
  priority: Priority;
  status: Status;
  createdBy: number;
  sprint: string;
  storyPoint: number;
  tags: string;
  type: IssueType;
}
