import { CreateProjectRequest } from "../../../types/CreateProjectRequest";

export interface ICreateProjectModal {
  createProject: (createProjectRequest: Partial<CreateProjectRequest>) => Promise<void>
}