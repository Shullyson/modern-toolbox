import { FC } from "react";
import { IProjectActions } from "./IProjectActions";
import { ProjectFilters, ProjectSteps, WFStates } from "../../../enums";
import { Button } from "@fluentui/react-components";
import * as React from "react";
import {
  Checkmark16Regular,
  Delete16Regular,
  Archive16Regular,
  ArrowCounterclockwise16Regular,
  Money16Regular,
  MoneyOff20Regular,
} from "@fluentui/react-icons";
import ApproveProjectModal from "../../Modals/ApproveProjectModal/ApproveProjectModal";
import SendToCustomerModal from "../../Modals/SendToCustomerModal/SendToCustomerModal";
import SignOffModal from "../../Modals/SignOffModal/SignOffModal";
import StartReviewModal from "../../Modals/StartReviewModal/StartReviewModal";
import styles from "../ProjectList.module.scss";
import useModal from "../../../hooks/useModal";
import ExtendProjectModal from "../../Modals/ExtendProjectModal/ExtendProjectModal";

const ProjectActions: FC<IProjectActions> = ({
  project,
  projects,
  isAdmin,
  openTab,
}) => {
  const { showModal } = useModal();

  if (
    project.ProjectStep.Id === ProjectSteps.ApprovedByOperations &&
    project.WFState === WFStates.FlowApprovedByOperations
  )
    return (
      <>
        <Button
          icon={<Checkmark16Regular />}
          onClick={(e) => {
            e.stopPropagation();
            showModal(
              <StartReviewModal
                projectId={project.Id}
                manDays={project.ManDays ?? 0}
                onStartReview={projects.startReview}
              />
            );
          }}
        >
          Start Reviewal
        </Button>
        <Button
          icon={<Delete16Regular />}
          className={styles.deleteButton}
          onClick={async (e) => {
            e.stopPropagation();
            await projects.deleteProject(project.Id);
          }}
        />
      </>
    );
  else if (
    (isAdmin || openTab === ProjectFilters.ReviewingProjects) &&
    project.ProjectStep.Id === ProjectSteps.SubmittedForApproval && 
    project.WFState === WFStates.FlowSubmittedForApproval
  )
    return (
      <>
        <Button
          icon={<Checkmark16Regular />}
          onClick={(e) => {
            e.stopPropagation();
            showModal(
              <ApproveProjectModal
                project={project}
                onApprove={projects.approveProject}
              />
            );
          }}
        >
          Approve/Review
        </Button>
        <Button
          icon={<Delete16Regular />}
          className={styles.deleteButton}
          onClick={async (e) => {
            e.stopPropagation();
            await projects.deleteProject(project.Id);
          }}
        />
      </>
    );
  else if (project.ProjectStep.Id === ProjectSteps.ApprovedByReviewers)
    return (
      <Button
        icon={<Checkmark16Regular />}
        onClick={(e) => {
          e.stopPropagation();
          showModal(
            <SendToCustomerModal
              projectId={project.Id}
              onSendToCustomer={projects.sendToCustomer}
            />
          );
        }}
      >
        Send to Customer
      </Button>
    );
  else if (
    project.ProjectStep.Id === ProjectSteps.OnGoing &&
    project.WFState !== WFStates.SentSignSignOff &&
    project.WFState !== WFStates.FlowSentSignOff
  ) {
    return (
      <>
        {project.WFState !== WFStates.Extension &&
          project.WFState !== WFStates.SentExtension && (
            <Button
              icon={<Money16Regular />}
              onClick={(e) => {
                e.stopPropagation();
                showModal(
                  <ExtendProjectModal
                    projectId={project.Id}
                    extendProject={projects.extendProject}
                  />
                );
              }}
            >
              Extend Project
            </Button>
          )}
        <Button
          icon={<Archive16Regular />}
          onClick={(e) => {
            e.stopPropagation();
            showModal(
              <SignOffModal
                projectId={project.Id}
                onSignOff={projects.signOff}
              />
            );
          }}
        >
          Sign Off
        </Button>
        {isAdmin && !project.BudgetOverun && (
          <Button
            icon={
              <MoneyOff20Regular style={{ width: "1rem", height: "1rem" }} />
            }
            onClick={async (e) => {
              e.stopPropagation();
              await projects.overBudget(project.Id);
            }}
          >
            Over Budget
          </Button>
        )}
      </>
    );
  } else if (project.ProjectStep.Id === ProjectSteps.Closed && isAdmin) {
    return (
      <Button
        icon={<Archive16Regular />}
        onClick={async (e) => {
          e.stopPropagation();
          await projects.archiveProject(project.Id);
        }}
      >
        Archive
      </Button>
    );
  } else if (project.ProjectStep.Id === ProjectSteps.Archived && isAdmin) {
    return (
      <Button
        icon={<ArrowCounterclockwise16Regular />}
        className={styles.deleteButton}
        onClick={async (e) => {
          e.stopPropagation();
          await projects.previousProjectStep(project.Id);
        }}
      >
        Restore
      </Button>
    );
  } else if (project.ProjectStep.Id < ProjectSteps.ApprovedByOperations || isAdmin) {
    return (
      <Button
        icon={<Delete16Regular />}
        className={styles.deleteButton}
        onClick={async (e) => {
          e.stopPropagation();
          await projects.deleteProject(project.Id);
        }}
      />
    );
  }

  return null;
};

export default ProjectActions;
