import { IUseProjects } from "../../../hooks/useProjects";
import { Project } from "../../../types/Project";

export interface IProjectActions {
    project: Project;
    projects: IUseProjects;
    isAdmin: boolean;
    openTab: string;
}