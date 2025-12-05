import { ReferencedApplication } from "../../types/ReferencedApplication";

export interface IReferencedApplicationsService {
  getReferencedApplications(): Promise<ReferencedApplication[]>;
}
