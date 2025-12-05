import {
  Button,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogTitle,
  Divider,
  Field,
  Input,
  Toolbar,
  ToolbarButton,
} from "@fluentui/react-components";
import {
  Dismiss16Regular,
  Info16Regular,
} from "@fluentui/react-icons";
import { useFormik } from "formik";
import * as React from "react";

import styles from "./ApproveProjectModal.module.scss";

import { IApproveProjectModal } from "./IApproveProjectModal";
import { ApproveProjectRequest } from "../../../types/ApproveProjectRequest";
import useModal from "../../../hooks/useModal";
import { ApproveProjectSchema } from "../../../schemas/approveProjectSchema";
import { useState } from "react";

const ApproveProjectModal: React.FC<IApproveProjectModal> = ({
  project,
  onApprove,
}) => {
  const { hideModal } = useModal();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: ApproveProjectRequest = {
    WBScode: project.WBScode,
    CustomerCode: project.CustomerCode,
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await onApprove(project.Id, values);
      setIsSubmitting(false);
    },
    validationSchema: ApproveProjectSchema,
  });

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Approve Project</DialogTitle>
          <DialogContent className={styles.row}>
            <Field
              label={
                <>
                  <Info16Regular /> WBScode
                </>
              }
              validationMessage={
                formik.touched.WBScode ? formik.errors.WBScode : ""
              }
            >
              <Input
                placeholder="Input the WBScode"
                autoComplete="off"
                name="WBScode"
                value={formik.values.WBScode}
                onChange={formik.handleChange}
              />
            </Field>

            <Field
              label={
                <>
                  <Info16Regular /> Customer Code
                </>
              }
              validationMessage={
                formik.touched.CustomerCode ? formik.errors.CustomerCode : ""
              }
            >
              <Input
                placeholder="Input the Customer Code"
                autoComplete="off"
                name="CustomerCode"
                value={formik.values.CustomerCode}
                onChange={formik.handleChange}
              />
            </Field>
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary" disabled={isSubmitting}>
              Approve
            </Button>
            <Button appearance="secondary" onClick={hideModal}>
              Cancel
            </Button>
          </DialogActions>
        </DialogBody>
      </form>
    </>
  );
};

export default ApproveProjectModal;
