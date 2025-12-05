import * as React from "react";
import { ISmallProjectCard } from "./ISmallProjectCard";
import { Button, Card, Label } from "@fluentui/react-components";
import CopyButton from "../CopyButton/CopyButton";
import ProgressCircle from "../ProgressCircle/ProgressCircle";
import styles from "./SmallProjectsCard.module.scss";
import CustomPersona from "../Persona/Persona";
import {
  CheckmarkCircle16Regular,
  DocumentSignature16Regular,
  WalletCreditCard16Regular,
} from "@fluentui/react-icons";
import ExcelIcon from "../../assets/icons/ExcelIcon";
import { WOPIFRAME } from "../../constants";
import useToast from "../../hooks/useToast";
import useServices from "../../hooks/useServices";
import { useState } from "react";
import FileOpener from "../FileOpener/FileOpener";

const SmallProjectCard: React.FC<ISmallProjectCard> = ({ project }) => {
  const { showToast } = useToast();
  const { fileService } = useServices();
  const [signedUrl, setSignedUrl] = useState<string[]>([]);
  const [invoiceUrl, setInvoiceUrl] = useState<string[]>([]);
  const [signOffUrl, setSignOffUrl] = useState<string[]>([]);

  React.useEffect(() => {
    fileService
      .getSignedPath(String(project.Id))
      .then((url) => setSignedUrl(url))
      .catch((error) => console.error(error));

    fileService
      .getInvoicesPath(project.WBScode)
      .then((url) => setInvoiceUrl(url))
      .catch((error) => console.error(error));

    fileService
      .getSignOffPath(String(project.Id))
      .then((url) => setSignOffUrl(url))
      .catch((error) => console.error(error));
  }, []);

  const openDocument = (): void => {
    if (!project.DocId) {
      showToast("File not found", "error");
    } else {
      window.open(WOPIFRAME(project.DocId), "_blank");
    }
  };

  return (
    <Card>
      <div className={styles.headerContainer}>
        <p>{project?.WBScode && <CopyButton toCopy={project.WBScode} />}</p>
        <div className={styles.manDays}>
          <p>
            {project.ConsumedManDays ?? "-"}/{project.ManDays ?? "-"}
          </p>
          <ProgressCircle
            maximum={project.ManDays}
            progress={project.ConsumedManDays}
          />
        </div>
      </div>

      <span
        className={styles.header}
        onClick={(e) => {
          e.stopPropagation();
          openDocument();
        }}
      >
        <ExcelIcon className={styles.excelLogo} />
        <h3
          className={styles.cardTitle}
          style={
            (project.ConsumedManDays &&
              project.ManDays &&
              project.ConsumedManDays > project.ManDays) ||
            project.BudgetOverun
              ? { color: "#d13438" }
              : {}
          }
        >
          {project?.Title}
        </h3>
      </span>
      <Label className={styles.label}>
        {project?.ProjectManager ? (
          <CustomPersona user={project.ProjectManager} size="extra-small" />
        ) : (
          <p>-</p>
        )}
      </Label>
      {/* eslint-disable react/jsx-no-target-blank */}
      <div className={styles.linksContainer}>
        <FileOpener urls={signedUrl}>
          <Button size="small" icon={<DocumentSignature16Regular />}>
            Signed
          </Button>
        </FileOpener>
        <FileOpener urls={invoiceUrl}>
          <Button size="small" icon={<WalletCreditCard16Regular />}>
            Invoices
          </Button>
        </FileOpener>
        <FileOpener urls={signOffUrl}>
          <Button size="small" icon={<CheckmarkCircle16Regular />}>
            Sign Off
          </Button>
        </FileOpener>
      </div>
    </Card>
  );
};

export default SmallProjectCard;
