import {
  Toolbar,
  ToolbarButton,
  Divider,
  DialogBody,
  DialogTitle,
  DialogActions,
  DialogContent,
  Button,
  Input,
  Field,
} from "@fluentui/react-components";
import { Dismiss16Regular, Person16Regular, PersonMail16Regular } from "@fluentui/react-icons";
import { useFormik } from "formik";
import * as React from "react";
import styles from "../ApproveProjectModal/ApproveProjectModal.module.scss";
import useModal from "../../../hooks/useModal";
import { SendToCustomerSchema } from "../../../schemas/sendToCustomerSchema";
import { ISendToCustomerModal } from "./ISendToCustomerModal";
import { SendToCustomerRequest } from "../../../types/SendToCustomerRequest";
import { useState } from "react";

const SendToCustomerModal: React.FC<ISendToCustomerModal> = ({
  projectId,
  onSendToCustomer,
}) => {
  const { hideModal } = useModal();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    CustomerEmail: "",
    CustomerName: "",
  } as SendToCustomerRequest;

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await onSendToCustomer(projectId, values);
      setIsSubmitting(false);
    },
    validationSchema: SendToCustomerSchema,
  });

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Request Project Signature in DocuSign</DialogTitle>
          <DialogContent className={styles.row}>
            <Field
              label={
                <>
                  <Person16Regular />
                  Customer name
                </>
              }
              validationMessage={
                formik.touched.CustomerName ? formik.errors.CustomerName : ""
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
              validationMessage={
                formik.touched.CustomerEmail ? formik.errors.CustomerEmail : ""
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
              Send to Customer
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

export default SendToCustomerModal;
