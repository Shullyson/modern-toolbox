import { Card, Label } from "@fluentui/react-components";
import * as React from "react";

import styles from "./ProjectCard.module.scss";
import { IProjectCard } from "./IProjectCard";
import CopyButton from "../CopyButton/CopyButton";
import { WOPIFRAME } from "../../constants";
import "@pnp/sp/profiles";
import ExcelIcon from "../../assets/icons/ExcelIcon";
import {
  AppFolder16Regular,
  Building16Regular,
  Money16Regular,
  Person16Regular,
} from "@fluentui/react-icons";
import StepBadge from "../StepBadge/StepBadge";
import CustomPersona from "../Persona/Persona";
import useToast from "../../hooks/useToast";
import ProgressCircle from "../ProgressCircle/ProgressCircle";

const ProjectCard: React.FC<IProjectCard> = ({
  project,
  onClick,
  isAdmin = false,
  children,
}) => {
  const { showToast } = useToast();

  const openDocument = (): void => {
    if (!project.DocId) {
      showToast("File not found", "error");
    } else {
      window.open(WOPIFRAME(project.DocId), "_blank");
    }
  };

  return (
    <>
      <Card
        className={styles.projectCard}
        onClick={
          isAdmin
            ? () => {
                if (onClick) onClick(project.Id);
              }
            : undefined
        }
      >
        <header
          onClick={(e) => {
            e.stopPropagation();
            openDocument();
          }}
        >
          <div className={styles.projectData}>
            <p>{project?.WBScode && <CopyButton toCopy={project.WBScode} />}</p>
            <StepBadge projectStep={project.ProjectStep} />
          </div>
          <span className={styles.header}>
            <ExcelIcon className={styles.excelLogo} />
            <h3
              style={
                (project.ConsumedManDays &&
                  project.ManDays &&
                  project.ConsumedManDays >= project.ManDays) ||
                project.BudgetOverun
                  ? { color: "#d13438" }
                  : {}
              }
            >
              {project?.Title}
            </h3>
          </span>
        </header>

        <main>
          {isAdmin && (
            <div>
              <Label>
                <Person16Regular /> Project Creator
              </Label>
              {project?.ProjectCreator ? (
                <CustomPersona user={project.ProjectCreator} />
              ) : (
                <p>-</p>
              )}
            </div>
          )}

          <div>
            <Label>
              <Person16Regular /> Project Manager
            </Label>
            {project?.ProjectManager ? (
              <CustomPersona user={project.ProjectManager} />
            ) : (
              <p>-</p>
            )}
          </div>

          <div>
            <Label>
              <AppFolder16Regular />
              Referenced Application
            </Label>
            <p>{project.ReferencedApplication?.Title ?? "-"}</p>
          </div>

          <div>
            <Label>
              <Building16Regular /> Department
            </Label>
            <p>{project?.ProjectDepartment?.Title ?? "-"}</p>
          </div>

          <div>
            <Label>
              <Money16Regular /> Man Days
            </Label>
            <div className={styles.manDays}>
              <ProgressCircle
                maximum={project.ManDays}
                progress={project.ConsumedManDays}
              />
              <p>
                {project.ConsumedManDays ?? "-"}/{project.ManDays ?? "-"}
              </p>
            </div>
          </div>
        </main>
        {children && <footer>{children}</footer>}
      </Card>
    </>
  );
};

export default ProjectCard;
