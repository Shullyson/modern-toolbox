import { ExtendProjectRequest } from "../../../types/ExtendProjectRequest";

export interface IExtendProjectModal {
    projectId: number;
    extendProject: (projectId: number, extendProjectRequest: ExtendProjectRequest) => void;
}