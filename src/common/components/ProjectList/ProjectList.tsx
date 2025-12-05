import {
  Button,
  Field,
  ProgressBar,
  Spinner,
  Tab,
  TabList,
} from "@fluentui/react-components";
import { useContext, useState } from "react";
import * as React from "react";

import CreateProjectModal from "../Modals/CreateProjectModal/CreateProjectModal";
import ProjectCard from "../ProjectCard/ProjectCard";
import SearchBar from "../SearchBar/SearchBar";
import useProjects from "../../hooks/useProjects";
import { FollowUpFilters, ProjectFilters } from "../../enums";
import {
  AddRegular,
  ArrowLeft16Regular,
  ArrowRight16Regular,
} from "@fluentui/react-icons";
import { IProjectList } from "./IProjectList";
import styles from "./ProjectList.module.scss";
import EditProjectModal from "../Modals/EditProjectModal/EditProjectModal";
import useManDays from "../../hooks/useManDays";
import useModal from "../../hooks/useModal";
import ProjectActions from "./ProjectActions/ProjectActions";
import { INVOICES_LIBRARY, PAGE_SIZE } from "../../constants";
import useReviewers from "../../hooks/useSecretariat";
import { UserContext } from "../../context/UserContext/UserContext";

const ProjectList: React.FC<IProjectList> = ({ isAdmin = false }) => {
  const [query, setQuery] = useState<string>("");
  const reviewers = useReviewers();
  const user = useContext(UserContext).user;

  const [openTab, setOpenTab] = useState<string>(
    isAdmin ? ProjectFilters.Admin : ProjectFilters.MyProjects
  );

  const projects = useProjects(
    openTab +
      (query
        ? ` and (substringof('${query}', WBScode) or substringof('${query}', Title))`
        : "")
  );
  const manDays = useManDays();
  const { showModal } = useModal();

  return (
    <div className={styles.projectListContainer}>
      {" "}
      <div className={styles.projectListRow}>
        {isAdmin ? (
          manDays.isLoading ? (
            <Field
              validationMessage="Loading Consumed Man Days, Do not refresh the page"
              validationState="none"
            >
              {manDays.total > 0 ? (
                <ProgressBar value={manDays.progress} max={manDays.total} />
              ) : (
                <ProgressBar />
              )}
            </Field>
          ) : (
            <a href={INVOICES_LIBRARY}>
              <Button>All Invoices</Button>
            </a>
          )
        ) : (
          <Button
            icon={<AddRegular />}
            appearance="primary"
            className={styles.createProjectBtn}
            onClick={() =>
              showModal(
                <CreateProjectModal createProject={projects.createProject} />
              )
            }
          >
            Create Project
          </Button>
        )}
        <SearchBar searchTerm={query} onSearchChange={setQuery} />
      </div>
      <TabList
        selectedValue={openTab}
        onTabSelect={(_, data) => {
          if (data.value === openTab) return;
          setOpenTab(data.value as string);
        }}
      >
        {isAdmin ? (
          <>
            <Tab value={ProjectFilters.Admin}>Projects</Tab>
            <Tab value={FollowUpFilters.Archived}>Archived</Tab>
          </>
        ) : (
          <>
            <Tab value={ProjectFilters.MyProjects}>My Projects</Tab>
            <Tab value={ProjectFilters.ManagedProjects}>Managed Projects</Tab>
            {reviewers.secretariatIds.includes(user?.Id || 0) && (
              <Tab value={ProjectFilters.ReviewingProjects}>
                Secretariat Review
              </Tab>
            )}
          </>
        )}
      </TabList>
      <ol className={styles.projectList}>
        {projects.loading ? (
          <Spinner />
        ) : projects.projects.length < 1 ? (
          <p>No projects found...</p>
        ) : (
          projects.projects?.map((project) => {
            return (
              <ProjectCard
                project={project}
                key={project.Id}
                isAdmin={isAdmin}
                onClick={
                  isAdmin
                    ? () =>
                        showModal(
                          <EditProjectModal
                            projectId={project.Id}
                            editProject={projects.editProject}
                            previousProjectStep={projects.previousProjectStep}
                            getProjectById={projects.getProjectById}
                          />
                        )
                    : undefined
                }
              >
                <ProjectActions
                  project={project}
                  projects={projects}
                  isAdmin={isAdmin}
                  openTab={openTab}
                />
              </ProjectCard>
            );
          })
        )}
      </ol>
      <div className={styles.pagination}>
        <Button
          size="small"
          icon={<ArrowLeft16Regular />}
          onClick={() => projects.prevPage()}
          disabled={projects.page < 1 || projects.loading}
        />
        {projects.page * PAGE_SIZE + 1} -{" "}
        {projects.page * PAGE_SIZE + projects.projects.length}
        <Button
          size="small"
          icon={<ArrowRight16Regular />}
          onClick={() => projects.nextPage()}
          disabled={projects.projects.length < PAGE_SIZE || projects.loading}
        />
      </div>
    </div>
  );
};

export default ProjectList;
