import * as React from "react";
import { IStepBadge } from "./IStepBadge";
import { Badge } from "@fluentui/react-components";
import * as Icons from "@fluentui/react-icons";
import styles from "./StepBadge.module.scss";

const StepBadge: React.FC<IStepBadge> = ({ projectStep }) => {
  const Icon = (): JSX.Element | null => {
    // @ts-expect-error: it is giving an error because there is no type verification
    const Icon: React.ElementType = Icons[projectStep.Icon];
    if (!Icon) return null;
    return <Icon />;
  };

  return (
    <Badge
      className={styles.badge}
      style={{
        backgroundColor: projectStep.Color,
      }}
      icon={<Icon />}
    >
      {projectStep.StepName}
    </Badge>
  );
};

export default StepBadge;
