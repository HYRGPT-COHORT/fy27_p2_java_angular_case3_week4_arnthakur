export interface Project {
  id: number;
  projectName: string;
  projectOwner: number;
  startDate: string | null;
  endDate: string | null;
}

export interface CreateProjectRequest {
  projectName: string;
  projectOwner: number;
  startDate: string | null;
  endDate: string | null;
}
