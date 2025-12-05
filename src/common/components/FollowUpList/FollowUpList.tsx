import * as React from "react";
import SmallProjectCard from "../SmallProjectCard/SmallProjectCard";
import styles from "./FollowUpList.module.scss";
import useFollowUp from "../../hooks/useFollowUp";
import { Button, Spinner } from "@fluentui/react-components";
import { IFollowUpList } from "./IFollowUpList";
import { ArrowLeft16Regular, ArrowRight16Regular } from "@fluentui/react-icons";
import { PAGE_SIZE } from "../../constants";

const FollowUpList: React.FC<IFollowUpList> = ({ title, filter, ...props }) => {
  const followUp = useFollowUp(filter);

  return (
    <ol className={styles.followUpList} {...props}>
      <div className={styles.header}>
        <h2>
          {title}{" "}
          {followUp.projects.length > 0 && (
            <>
              ({followUp.page * PAGE_SIZE + 1}-
              {followUp.page * PAGE_SIZE + followUp.projects.length})
            </>
          )}
        </h2>
        <div>
          <Button
            size="small"
            icon={<ArrowLeft16Regular />}
            onClick={followUp.prevPage}
            disabled={followUp.page === 0}
          />
          <Button
            size="small"
            icon={<ArrowRight16Regular />}
            onClick={followUp.nextPage}
            disabled={followUp.projects.length < PAGE_SIZE || followUp.loading}
          />
        </div>
      </div>
      {followUp.loading ? (
        <Spinner />
      ) : (
        <>
          {followUp.projects.length === 0 && <p>No projects</p>}
          {followUp.projects?.map((project) => (
            <SmallProjectCard key={project.Id} project={project} />
          ))}
        </>
      )}
    </ol>
  );
};

export default FollowUpList;
