import { Project } from "../../../types/Project";

export interface IEditProjectModal {
  projectId: number;
  editProject: (project: Project) => Promise<void>;
  previousProjectStep: (id:number) => Promise<void>;
  getProjectById: (id: number) => Promise<Project | undefined>;
}