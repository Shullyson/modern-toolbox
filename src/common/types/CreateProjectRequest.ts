import { ProjectSteps, WFStates } from "../enums";
import { Department } from "./Department";
import { ReferencedApplication } from "./ReferencedApplication";
import { Term } from "./Term";

export interface CreateProjectRequest {
  projectFile: File | undefined;
  referencedApplication: ReferencedApplication | undefined;
  projectManagerId: number | undefined;
  GTRSDepartment: Department | undefined;
  projectCreatorId: number | undefined;
  ProjectType: string | undefined;
  ProjectCompany: Term | undefined;
  CustomerCode: string | undefined;
  ProjectStepId: ProjectSteps.SubmittedForApproval;
  WFState: WFStates.SubmittedForApproval;
  ContactPerson: string | undefined;
  Ticket: string | undefined;
}
