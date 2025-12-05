import { ListTitles } from "../../enums";
import { CreateProjectRequest } from "../../types/CreateProjectRequest";
import { Project } from "../../types/Project";
import { IProjectService } from "./IProjectService";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/folders";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/files";
import "@pnp/sp/webs";
import "@pnp/sp/views";
import { UpdateProjectRequest } from "../../types/UpdateProjectRequest";
import CodeCounterService from "../CodeCounterService/CodeCounterService";
import { IProjectCompaniesServices } from "../ProjectCompaniesService/IProjectCompaniesService";
import { PagedItemCollection } from "@pnp/sp/items";
import { PAGE_SIZE } from "../../constants";

export class ProjectService implements IProjectService {
  private sp: SPFI;
  private projectCompaniesService: IProjectCompaniesServices;

  constructor(sp: SPFI, projectCompaniesService: IProjectCompaniesServices) {
    this.sp = sp;
    this.projectCompaniesService = projectCompaniesService;
  }

  async fetchProjects(filter: string, pageNumber: number): Promise<Project[]> {
    try {
      let projects: PagedItemCollection<Project[]> | null = await this.sp.web.lists
        .getByTitle(ListTitles.Projects)
        .items.select(
          "Id",
          "ProjectStep/Id",
          "ProjectStep/Title",
          "ProjectStep/StepName",
          "ProjectStep/Color",
          "ProjectStep/Icon",
          "ProjectCreator/Id",
          "ProjectCreator/Title",
          "ProjectCreator/Name",
          "ProjectManager/Id",
          "ProjectManager/Title",
          "ProjectManager/Name",
          "Reviewers/Id",
          "Reviewers/Title",
          "Reviewers/Name",
          "Filename",
          "DocId",
          "WBScode",
          "WFState",
          "Title",
          "ManDays",
          "ConsumedManDays",
          "CustomerCode",
          "ProjectType",
          "ReferencedApplication/Id",
          "ReferencedApplication/Title",
          "ProjectDepartment/Id",
          "ProjectDepartment/Title",
          "BudgetOverun"
        )
        .filter(filter)
        .orderBy("Created", false)
        .expand(
          "ProjectCreator",
          "ProjectManager",
          "Reviewers",
          "ReferencedApplication",
          "ProjectDepartment",
          "ProjectStep"
        )
        .top(PAGE_SIZE)
        .getPaged();

      for (let i = 0; i < pageNumber; i++) {
        if (projects?.hasNext) {
          projects = await projects.getNext();
        } else {
          break;
        }
      }
      return projects?.results as Project[];
    } catch (error) {
      console.error("Error fetching projects:", error);
      throw new Error("Failed to fetch projects");
    }
  }

  async fetchProjectById(id: number): Promise<Project> {
    try {
      const project = (await this.sp.web.lists
        .getByTitle(ListTitles.Projects)
        .items.getById(id)
        .select(
          "Id",
          "ProjectStep/Id",
          "ProjectStep/Title",
          "ProjectStep/StepName",
          "ProjectCreator/Id",
          "ProjectCreator/Title",
          "ProjectCreator/Name",
          "ProjectManager/Id",
          "ProjectManager/Title",
          "ProjectManager/Name",
          "Reviewers/Id",
          "Reviewers/Title",
          "Reviewers/Name",
          "Filename",
          "DocId",
          "ReviewersId",
          "WBScode",
          "WFState",
          "Title",
          "ConsumedManDays",
          "CustomerCode",
          "ProjectType",
          "ProjectCompany",
          "ReferencedApplication/Id",
          "ReferencedApplication/Title",
          "ProjectDepartment/Id",
          "ProjectDepartment/Title",
          "ManDays",
          "ConsumedManDays",
          "SignOffEmail",
          // "Budget",
          // "BudgetConsumed",
          "ContactPerson",
          "Ticket",
          "Manager/Id",
          "CustomerEmail",
          "CustomerEmail",
          //todo: Fix the spelling mistake on the list
          "BudgetOverun"
        )
        .expand(
          "ProjectCreator",
          "ProjectManager",
          "Reviewers",
          "ReferencedApplication",
          "ProjectDepartment",
          "ProjectStep",
          "Manager"
        )()) as unknown as Project;
      if (project.ProjectCompany) {
        const labels = await this.projectCompaniesService.getTermLabelsById(
          project.ProjectCompany?.TermGuid
        );
        if (labels?.length > 0) {
          project.ProjectCompany.Label = labels[0];
          project.ProjectCompany.WssId = -1;
        }
      }
      return project;
    } catch (error) {
      console.error("Error fetching project with ID " + id + ":", error);
      throw new Error("Failed to fetch project");
    }
  }

  async createProject(
    createProjectRequest: CreateProjectRequest
  ): Promise<Project> {
    try {
      const codeService = new CodeCounterService(this.sp);
      let WBScode = await codeService.getCodePrefix(createProjectRequest);
      WBScode += await codeService.incrementCounterByPrefix(WBScode);
      const project = await this.sp.web.lists
        .getByTitle(ListTitles.Projects)
        .items.add({
          WFState: createProjectRequest.WFState,
          ProjectStepId: createProjectRequest.ProjectStepId,
          Filename: createProjectRequest.projectFile?.name,
          ReferencedApplicationId:
            createProjectRequest.referencedApplication?.Id,
          ProjectDepartmentId: createProjectRequest.ProjectDepartment?.Id,
          ProjectManagerId: createProjectRequest.projectManagerId,
          ProjectCreatorId: createProjectRequest.projectCreatorId,
          CustomerCode: createProjectRequest.CustomerCode,
          ProjectCompany: createProjectRequest.ProjectCompany,
          Title: createProjectRequest.projectFile?.name
            .replace(/\.[^/.]+$/, "")
            .split(".")[0],
          ProjectType: createProjectRequest.ProjectType,
          WBScode: WBScode,
          ContactPerson: createProjectRequest.ContactPerson,
          Ticket: createProjectRequest.Ticket,
        });
      return project.data;
    } catch (error) {
      console.error("Error creating project", error);
      throw new Error("Failed to create project");
    }
  }

  async updateProject(
    id: number,
    project: Partial<UpdateProjectRequest>
  ): Promise<void> {
    try {
      await this.sp.web.lists
        .getByTitle(ListTitles.Projects)
        .items.getById(id)
        .update(project);
    } catch (error) {
      console.error("Error updating project", error);
      throw new Error("Failed to update project");
    }
  }

  async deleteProject(id: number): Promise<void> {
    try {
      await this.sp.web.lists
        .getByTitle(ListTitles.Projects)
        .items.getById(id)
        .delete();
    } catch (error) {
      console.error("Error deleting project", error);
      throw new Error("Failed to delete project");
    }
  }
}
