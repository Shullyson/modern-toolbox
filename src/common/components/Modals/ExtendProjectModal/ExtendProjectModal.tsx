import {
  Button,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogTitle,
  Field,
  Toolbar,
  ToolbarButton,
  Input,
  Divider,
} from "@fluentui/react-components";
import { IExtendProjectModal } from "./IExtendProjectModal";
import { Attach16Regular, Dismiss16Regular, Person16Regular, PersonMail16Regular } from "@fluentui/react-icons";
import * as React from "react";
import useModal from "../../../hooks/useModal";
import FilePicker from "../../FilePicker/FilePicker";
import { useFormik } from "formik";
// import { ExtendProjectRequest } from "../../../types/ExtendProjectRequest";
// import { ExtendProjectSchema } from "../../../schemas/extendProjectSchema";
import { useState } from "react";
import styles from "../ApproveProjectModal/ApproveProjectModal.module.scss";

const ExtendProjectModal: React.FC<IExtendProjectModal> = ({ projectId, extendProject }) => {
  const { hideModal } = useModal();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    ExtendFile: undefined,
    CustomerEmail: "",
    CustomerName: "",
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await extendProject(projectId, values);
      setIsSubmitting(false);
    },
    // validationSchema: ExtendProjectSchema,
  });

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Request Extension Signature in DocuSign</DialogTitle>
          <DialogContent className={styles.row}>
            <Field
              required
              label={
                <>
                  <Attach16Regular /> Extend Project File
                </>
              }
              validationMessage={
                formik.touched.ExtendFile ? formik.errors.ExtendFile : ""
              }
            >
              <FilePicker
                name="ExtendFile"
                fileTypes=".xls,.xlsx"
                value={formik.values.ExtendFile}
                onChange={formik.setFieldValue}
              />
            </Field>
            <Field
              label={
                <>
                  <Person16Regular />
                  Customer name
                </>
              }
            >
              <Input
                name="CustomerName"
                value={formik.values.CustomerName}
                onChange={formik.handleChange}
                placeholder="Enter customer name"
              />
            </Field>
            <Field
              label={
                <>
                  <PersonMail16Regular />
                  Customer Email
                </>
              }
            >
              <Input
                type="email"
                name="CustomerEmail"
                value={formik.values.CustomerEmail}
                onChange={formik.handleChange}
                placeholder="Enter customer email"
              />
            </Field>
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary" disabled={isSubmitting}>
              Send Extension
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

export default ExtendProjectModal;
