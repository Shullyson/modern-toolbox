import { createContext, useContext } from "react";
import { spfi, SPFx } from "@pnp/sp";
import * as React from "react";

import { IServicesContext, IServicesContextProvider } from "./IServicesContext";
import { ProjectService } from "../../services/ProjectService/ProjectService";
import { UserContext } from "../UserContext/UserContext";
import { FileService } from "../../services/FileService/FileService";
import { ProfilePictureService } from "../../services/ProfilePictureService/ProfilePictureService";
import { ManDaysService } from "../../services/ManDaysService/ManDaysService";
import { Spinner } from "@fluentui/react-components";
import CodeCounterService from "../../services/CodeCounterService/CodeCounterService";
import DepartmentsService from "../../services/DepartmentsService/DepartmentsService";
import ProjectCompaniesService from "../../services/ProjectCompaniesService/ProjectCompaniesService";
import ProjectTypesService from "../../services/ProjectTypesService/ProjectTypesService";
import { ReferencedApplicationsService } from "../../services/ReferencedApplicationsService/ReferencedApplicationsService";
import UsersService from "../../services/UsersService/UsersService";
import SecretariatService from "../../services/SecretariatService/SecretariatService";
import ReviewerService from "../../services/ReviewerService/ReviewerService";

const ServicesContext = createContext<IServicesContext | undefined>(undefined);

const ServicesProvider: React.FC<IServicesContextProvider> = ({ children }) => {
  const context = useContext(UserContext);
  const sp = spfi().using(SPFx(context.webPartContext));
  const [isLoading, setIsLoading] = React.useState(true);

  const projectCompaniesService = new ProjectCompaniesService(sp);
  const services = {
    fileService: new FileService(sp),
    profilePictureService: new ProfilePictureService(sp),
    manDaysService: new ManDaysService(sp),
    codeCounterService: new CodeCounterService(sp),
    departmentsService: new DepartmentsService(sp),
    reviewerService: new ReviewerService(sp),
    projectCompaniesService: projectCompaniesService,
    projectTypesService: new ProjectTypesService(sp),
    referencedApplicationsService: new ReferencedApplicationsService(sp),
    secretariatService: new SecretariatService(sp),
    usersService: new UsersService(sp),
    projectService: new ProjectService(sp, projectCompaniesService),
  } as IServicesContext;

  React.useEffect(() => {
    services.manDaysService
      .fetchManDays()
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <ServicesContext.Provider value={services}>
      {isLoading ? <Spinner /> : children}
    </ServicesContext.Provider>
  );
};

export { ServicesContext, ServicesProvider };
