import { ProjectStep } from "./ProjectStep";
import { ReferencedApplication } from "./ReferencedApplication";
import { Department } from "./Department";
import { Term } from "./Term";
import { User } from "./User";

export interface Project {
  Id: number;
  DocId?: string;
  Filename?: string;
  ProjectCreator: User;
  ProjectManager: User;
  Reviewers: User[];
  ProjectStep: ProjectStep;
  ProjectDepartment: Department;
  ReferencedApplication: ReferencedApplication;
  CustomerCode?: string;
  Title: string;
  WBScode: string;
  WFState?: number;
  BudgetOverun: boolean;
  ProjectType: string;
  ProjectCompany: Term;
  ManDays?: number;
  ConsumedManDays?: number;
  Budget?: number;
  BudgetConsumed?: number;
  SignOffEmail?: string;
  ContactPerson?: string;
  Ticket?: string;
  CustomerEmail?: string;
  CustomerName?: string;
  Manager?: User;
}
