import { Term } from "./Term";

export interface UpdateProjectRequest {
  Title: string;
  CustomerCode: string;
  ProjectCompany: Term;
  ProjectDepartmentId: number;
  ProjectManagerId: number;
  ProjectCreatorId: number;
  ProjectStepId: number;
  ReferencedApplicationId: number;
  ReviewersId: number[];
  ProjectType: string;
  WBScode: string;
  BudgetOverun: boolean;
  // ProjectFollowStatus:
  // PrevReviewers:
  // Filename:
  DocId: string;
  WFState: number;
  ManDays: number;
  ManagerId: number;
  CustomerEmail: string;
  CustomerName: string;
  SignOffEmail: string;
}
