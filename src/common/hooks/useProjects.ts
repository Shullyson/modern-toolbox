import { useEffect, useState } from "react";
import { useContext } from "react";

import { UserContext } from "../context/UserContext/UserContext";
import { CreateProjectRequest } from "../types/CreateProjectRequest";
import { ApproveProjectRequest } from "../types/ApproveProjectRequest";
import { SendToCustomerRequest } from "../types/SendToCustomerRequest";
import { SignOffRequest } from "../types/SignOffRequest";
import { StartReviewRequest } from "../types/StartReviewRequest";
import { Project } from "../types/Project";
import useToast from "./useToast";
import {
  REL_DOC_LIBRARY,
  REL_SIGN_OFF_DOC_LIBRARY,
  DEFAULT_CUSTOMER_CODE,
} from "../constants";
import useServices from "./useServices";
import { ProjectSteps, ProjectTypes, WFStates } from "../enums";
import useProjectCompanies from "./useProjectCompanies";
import { ExtendProjectRequest } from "../types/ExtendProjectRequest";

const useProjects = (filter: string): IUseProjects => {
  const { showToast } = useToast();
  const context = useContext(UserContext);
  const { projectService, fileService } = useServices();
  const projectCompanies = useProjectCompanies();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(0);

  const getProjects = async (): Promise<void> => {
    try {
      setProjects(
        await projectService.fetchProjects(
          filter.replace(new RegExp("{userId}", "g"), String(context.user?.Id)),
          page
        )
      );
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const getProjectById = async (id: number): Promise<Project | undefined> => {
    try {
      return await projectService.fetchProjectById(id);
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const createProject = async (
    createProjectRequest: CreateProjectRequest
  ): Promise<void> => {
    try {
      if (!createProjectRequest.projectFile)
        throw new Error("Project must be selected");
      let customerCode = "";
      if (
        createProjectRequest.ProjectType === ProjectTypes.CentralProject ||
        createProjectRequest.ProjectType === ProjectTypes.StructuralProject
      ) {
        customerCode = DEFAULT_CUSTOMER_CODE;
      } else {
        customerCode =
          (await projectCompanies.getCustomerCodeById(
            createProjectRequest.ProjectCompany?.TermGuid || ""
          )) ?? "";
      }
      const item = await projectService.createProject({
        ...createProjectRequest,
        ProjectStepId: ProjectSteps.SubmittedForApproval,
        WFState: WFStates.SubmittedForApproval,
        projectCreatorId: context.user?.Id,
        CustomerCode: customerCode,
      });
      const path = `${REL_DOC_LIBRARY}/${item.Id}`;
      await fileService.createFolder(path);
      const file = await fileService.createFile(
        path,
        createProjectRequest.projectFile
      );
      await projectService.updateProject(item.Id, {
        DocId: file.UniqueId,
      });
      showToast("Project submitted to the secretariat", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const editProject = async (project: Project): Promise<void> => {
    try {
      await projectService.updateProject(project.Id, {
        Title: project.Title,
        CustomerCode: project.CustomerCode,
        WBScode: project.WBScode,
        ProjectCompany: project.ProjectCompany.Label
          ? project.ProjectCompany
          : undefined,
        ProjectDepartmentId: project.ProjectDepartment.Id,
        ProjectManagerId: project.ProjectManager.Id,
        ProjectCreatorId: project.ProjectCreator.Id,
        ProjectStepId: project.ProjectStep.Id,
        ReferencedApplicationId: project.ReferencedApplication.Id,
        ReviewersId: project.Reviewers?.map((item) => item.Id),
        ProjectType: project.ProjectType,
        // ProjectFollowStatus:
        // PrevReviewers:
        // Filename:
        BudgetOverun: project.BudgetOverun,
        DocId: project.DocId,
        WFState: project.WFState,
        ManDays: project.ManDays,
      });

      showToast("Project updated", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const deleteProject = async (id: number): Promise<void> => {
    try {
      await projectService.updateProject(id, {
        ProjectStepId: ProjectSteps.Deleted,
      });
      showToast("Project deleted", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const approveProject = async (
    id: number,
    approveProjectRequest: ApproveProjectRequest
  ): Promise<void> => {
    try {
      const WBScodeProject = await projectService.fetchProjects(
        `WBScode eq '${approveProjectRequest.WBScode}' and ProjectStepId lt ${ProjectSteps.Closed}`,
        0
      );
      if (WBScodeProject.length > 0 && WBScodeProject[0]?.Id !== id)
        throw new Error("A project with the same code is already in progress");
      await projectService.updateProject(id, {
        ...approveProjectRequest,
        ReviewersId: [],
        ProjectStepId: ProjectSteps.ApprovedByOperations,
        WFState: WFStates.ApprovedByOperations,
      });
      showToast("Project approved", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const startReview = async (
    id: number,
    startReviewRequest: StartReviewRequest
  ): Promise<void> => {
    try {
      if (!startReviewRequest.ReviewersId)
        throw new Error("Reviewer must be selected");
      await projectService.updateProject(id, {
        ...startReviewRequest,
        ReviewersId: [startReviewRequest.ReviewersId],
        WFState: WFStates.SentToReviewer,
        ProjectStepId: ProjectSteps.InReview,
      });
      showToast("Project review request has been sent", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const sendToCustomer = async (
    id: number,
    sendToCustomerRequest: SendToCustomerRequest
  ): Promise<void> => {
    try {
      await projectService.updateProject(id, {
        ...sendToCustomerRequest,
        ProjectStepId: ProjectSteps.SentToCustomer,
      });
      showToast("Project sent to Client", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const extendProject = async (
    id: number,
    extendProjectRequest: ExtendProjectRequest
  ): Promise<void> => {
    try {
      if (!extendProjectRequest.ExtendFile)
        throw new Error("Error a file must be selected");
      
      // First create the project base folder if it doesn't exist
      await fileService.createFolder(`${REL_DOC_LIBRARY}/${id}`);
      
      // Then create the Extensions subfolder
      await fileService.createFolder(`${REL_DOC_LIBRARY}/${id}/Extensions`);
      
      const path = `${REL_DOC_LIBRARY}/${id}/Extensions`;
      await fileService.createFile(path, extendProjectRequest.ExtendFile);
      await projectService.updateProject(id, {
        WFState: WFStates.Extension,
        CustomerEmail: extendProjectRequest.CustomerEmail,
        CustomerName: extendProjectRequest.CustomerName,
      });
      await getProjects();
      showToast("Project extension sent successfully", "success");
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const signOff = async (
    id: number,
    signOffRequest: SignOffRequest
  ): Promise<void> => {
    try {
      if (!signOffRequest.SignOffFile)
        throw new Error("Error a file must be selected");
      const path = `${REL_SIGN_OFF_DOC_LIBRARY}/${id}`;
      await fileService.createFolder(path);

      if ((await fileService.getSignOffPath(String(id))).length > 0)
        throw new Error("A Sign off file already exists");

      if (!signOffRequest.SignOffEmail)
        await projectService.updateProject(id, {
          ProjectStepId: ProjectSteps.Closed,
        });
      else
        await projectService.updateProject(id, {
          WFState: WFStates.SentSignSignOff,
          SignOffEmail: signOffRequest.SignOffEmail,
        });

      await fileService.createFile(path, signOffRequest.SignOffFile);
      showToast("Project sent for Sign Off", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const archiveProject = async (id: number): Promise<void> => {
    try {
      await projectService.updateProject(id, {
        ProjectStepId: ProjectSteps.Archived,
      });
      showToast("Project archived", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const previousProjectStep = async (id: number): Promise<void> => {
    try {
      const project = await projectService.fetchProjectById(id);
      let projectStepId = project.ProjectStep.Id;
      let projectWFState = project.WFState;
      switch (project.ProjectStep.Id) {
        case ProjectSteps.ApprovedByOperations:
          projectStepId = ProjectSteps.SubmittedForApproval;
          projectWFState = WFStates.FlowSubmittedForApproval;
          break;
        case ProjectSteps.InReview:
        case ProjectSteps.ApprovedByReviewers:
          projectStepId = ProjectSteps.ApprovedByOperations;
          projectWFState = WFStates.FlowApprovedByOperations;
          break;
        case ProjectSteps.SentToCustomer:
          projectStepId = ProjectSteps.ApprovedByReviewers;
          projectWFState = WFStates.ApprovedByReviewers;
          break;
        case ProjectSteps.Closed:
          projectStepId = ProjectSteps.OnGoing;
          projectWFState = WFStates.OnGoing;
          break;
        default:
          projectStepId -= 1;
          break;
      }
      await projectService.updateProject(id, {
        ProjectStepId: projectStepId,
        WFState: projectWFState,
      });
      showToast("Project step changed", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const overBudget = async (id: number): Promise<void> => {
    try {
      await projectService.updateProject(id, {
        BudgetOverun: true,
        WFState: WFStates.OverBudget,
      });
      showToast("Project marked as over budget", "success");
      await getProjects();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const nextPage = (): void => {
    setPage(page + 1);
  };

  const prevPage = (): void => {
    setPage(page - 1);
  };

  useEffect(() => {
    setLoading(true);
    if (page === 0) getProjects().catch((error) => console.error(error));
    setPage(0);
  }, [filter]);

  useEffect(() => {
    getProjects().catch((error) => console.error(error));
  }, [page]);

  return {
    projects,
    loading,
    page,
    createProject,
    getProjects,
    getProjectById,
    editProject,
    deleteProject,
    approveProject,
    startReview,
    sendToCustomer,
    signOff,
    extendProject,
    archiveProject,
    previousProjectStep,
    overBudget,
    nextPage,
    prevPage,
  };
};

export interface IUseProjects {
  projects: Project[];
  loading: boolean;
  page: number;
  createProject: (createProjectRequest: CreateProjectRequest) => Promise<void>;
  getProjects: (filter?: string) => Promise<void>;
  getProjectById: (id: number) => Promise<Project | undefined>;
  editProject: (project: Project) => Promise<void>;
  deleteProject: (id: number) => Promise<void>;
  approveProject: (
    id: number,
    approveProjectRequest: ApproveProjectRequest
  ) => Promise<void>;
  startReview: (
    id: number,
    startReviewRequest: StartReviewRequest
  ) => Promise<void>;
  sendToCustomer: (
    id: number,
    sendToCustomerRequest: SendToCustomerRequest
  ) => Promise<void>;
  signOff: (id: number, signOffRequest: SignOffRequest) => Promise<void>;
  extendProject: (
    id: number,
    extendProjectRequest: ExtendProjectRequest
  ) => Promise<void>;
  archiveProject: (id: number) => Promise<void>;
  previousProjectStep: (id: number) => Promise<void>;
  overBudget: (id: number) => Promise<void>;
  nextPage: () => void;
  prevPage: () => void;
}

export default useProjects;
