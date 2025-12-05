import { CreateProjectRequest } from "../../types/CreateProjectRequest";

export interface ICodeCounterService {
    getCodePrefix: (createProjectRequest: CreateProjectRequest) => Promise<string>;
    incrementCounterByPrefix: (prefix: string) => Promise<string>;
}