import { CreateProjectRequest } from "../../types/CreateProjectRequest";
import { Project } from "../../types/Project";
import { UpdateProjectRequest } from "../../types/UpdateProjectRequest";

export interface IProjectService {
  fetchProjects(filter: string, page: number): Promise<Project[]>;
  fetchProjectById(id: number): Promise<Project>;
  createProject(createProjectRequest: CreateProjectRequest): Promise<Project>;
  updateProject(id: number, project: Partial<UpdateProjectRequest>): Promise<void>;
  deleteProject(id: number): Promise<void>;
}
