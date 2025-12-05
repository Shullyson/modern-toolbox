import { ReactNode } from "react";
import { IProjectService } from "../../services/ProjectService/IProjectService";
import { IFileService } from "../../services/FileService/IFileService";
import { IProfilePictureService } from "../../services/ProfilePictureService/IProfilePictureService";
import { IManDaysService } from "../../services/ManDaysService/IManDaysService";
import { ICodeCounterService } from "../../services/CodeCounterService/ICodeCounterService";
import { IDepartmentsService } from "../../services/DepartmentsService/IDepartmentsService";
import { IReviewerService } from "../../services/ReviewerService/IReviewerService";
import { IProjectCompaniesServices } from "../../services/ProjectCompaniesService/IProjectCompaniesService";
import { IProjectTypesService } from "../../services/ProjectTypesService/IProjectTypesService";
import { IReferencedApplicationsService } from "../../services/ReferencedApplicationsService/IReferencedApplicationsService";
import { ISecretariatService } from "../../services/SecretariatService/ISecretariatService";
import { IUsersService } from "../../services/UsersService/IUsersService";

export interface IServicesContext {
  projectService: IProjectService;
  fileService: IFileService;
  profilePictureService: IProfilePictureService;
  manDaysService: IManDaysService;
  codeCounterService: ICodeCounterService;
  departmentsService: IDepartmentsService;
  reviewerService: IReviewerService;
  projectCompaniesService: IProjectCompaniesServices;
  projectTypesService: IProjectTypesService;
  referencedApplicationsService: IReferencedApplicationsService;
  secretariatService: ISecretariatService;
  usersService: IUsersService;
}

export interface IServicesContextProvider {
  children: ReactNode;
}
