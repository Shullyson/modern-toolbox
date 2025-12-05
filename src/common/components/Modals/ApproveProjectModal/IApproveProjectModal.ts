import { ApproveProjectRequest } from "../../../types/ApproveProjectRequest";
import { Project } from "../../../types/Project";

export interface IApproveProjectModal {
  project: Project
  onApprove: (id: number, approveProjectRequest: Partial<ApproveProjectRequest>) => Promise<void>;
}
