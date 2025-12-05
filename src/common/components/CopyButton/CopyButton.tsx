import { CopyRegular } from "@fluentui/react-icons";
import { useEffect, useState } from "react";
import * as React from "react";

import styles from "./CopyButton.module.scss";
import { ICopyButton } from "./ICopyButton";
import { Tooltip } from "@fluentui/react-components";

const CopyButton: React.FC<ICopyButton> = ({ toCopy }) => {
  const [tooltip, setTooltip] = useState("Copy");

  useEffect(() => {
    const timer = setTimeout(() => {
      setTooltip("Copy");
    }, 2000);

    return () => clearTimeout(timer);
  }, [tooltip]);

  return (
    <Tooltip content={tooltip} relationship={"label"}>
      <span
      className={styles.copyBtn}
        onClick={async (event: React.MouseEvent) => {
          event.stopPropagation();
          event.preventDefault();
          await navigator.clipboard.writeText(toCopy);
          setTooltip("Copied");
        }}
      >
        {toCopy}
        <CopyRegular className={styles.copyIcon} />
      </span>
    </Tooltip>
  );
};

export default CopyButton;
