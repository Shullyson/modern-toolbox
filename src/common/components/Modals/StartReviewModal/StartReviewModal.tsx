import {
  Button,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogTitle,
  Divider,
  Field,
  Toolbar,
  ToolbarButton,
} from "@fluentui/react-components";
import { Dismiss16Regular, Person16Regular } from "@fluentui/react-icons";
import { useFormik } from "formik";
import * as React from "react";

import { IStartReviewModal } from "./IStartReviewModal";
import styles from "./StartReviewModal.module.scss";
import useManagers from "../../../hooks/useReviewers";
import PeoplePicker from "../../PeoplePicker/PeoplePicker";
import { StartReviewRequest } from "../../../types/StartReviewRequest";
import useModal from "../../../hooks/useModal";
import { StartReviewSchema } from "../../../schemas/startReviewSchema";
import { useEffect, useState } from "react";

const StartReviewModal: React.FC<IStartReviewModal> = ({
  projectId,
  manDays,
  onStartReview,
}) => {
  const { hideModal } = useModal();
  const managers = useManagers();
  const needsManagerApproval = manDays >= 5;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: StartReviewRequest = {
    ManagerId: undefined,
    ReviewersId: undefined,
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await onStartReview(projectId, values);
      setIsSubmitting(false);
    },
    validationSchema: StartReviewSchema,
  });

  useEffect(() => {
    if (needsManagerApproval) {
      formik.setFieldValue("ManagerId", managers.manager.Id).catch((error) => {
        console.error(error);
      });
    }
  }, [managers.manager.Id]);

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
                  <Person16Regular /> Reviewer
                </>
              }
              validationMessage={
                formik.touched.ReviewersId ? formik.errors.ReviewersId : ""
              }
            >
              <PeoplePicker
                name="ReviewersId"
                items={managers.reviewers}
                isLoading={managers.loading}
                placeholder={"Select a project Reviewer"}
                value={
                  formik.values.ReviewersId ? [formik.values.ReviewersId] : []
                }
                onChange={formik.setFieldValue}
              />
            </Field>

            {needsManagerApproval && (
              <Field
                label={
                  <>
                    <Person16Regular /> Manager
                  </>
                }
              >
                <PeoplePicker
                  disabled
                  name="ManagerId"
                  items={[managers.manager]}
                  isLoading={managers.loading}
                  placeholder={"Select a Manager"}
                  value={
                    formik.values.ManagerId ? [formik.values.ManagerId] : []
                  }
                  onChange={formik.setFieldValue}
                />
              </Field>
            )}
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary" disabled={isSubmitting}>
              Send for Reviewal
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

export default StartReviewModal;
