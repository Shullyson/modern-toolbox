import {
  Button,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogTitle,
  Divider,
  Field,
  Input,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Tooltip,
} from "@fluentui/react-components";
import {
  ArrowDownFilled,
  Attach16Regular,
  Dismiss16Regular,
  Info16Regular,
} from "@fluentui/react-icons";
import { useFormik } from "formik";
import * as React from "react";
import { useState } from "react";

import {
  DWS_SIGN_OFF_TEMPLATE,
  GIT_SIGN_OFF_TEMPLATE,
} from "../../../constants";
import { SignOffSchema } from "../../../schemas/signOffSchema";
import FilePicker from "../../FilePicker/FilePicker";
import useModal from "../../../hooks/useModal";
import styles from "./SignOffModal.module.scss";
import { SignOffRequest } from "../../../types/SignOffRequest";
import { ISignOffModal } from "./ISignOffModal";

const SignOffModal: React.FC<ISignOffModal> = ({ projectId, onSignOff }) => {
  const { hideModal } = useModal();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: SignOffRequest = {
    SignOffFile: undefined,
    SignOffEmail: "",
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await onSignOff(projectId, values);
      setIsSubmitting(false);
    },
    validationSchema: SignOffSchema,
  });

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <Menu>
          <MenuTrigger disableButtonEnhancement>
            <ToolbarButton icon={<ArrowDownFilled />}>Template</ToolbarButton>
          </MenuTrigger>
          <MenuPopover>
            <MenuList>
              <MenuItem onClick={() => window.open(GIT_SIGN_OFF_TEMPLATE)}>
                GTRS Sign Off
              </MenuItem>
              <MenuItem onClick={() => window.open(DWS_SIGN_OFF_TEMPLATE)}>
                DWS/ISS Sign Off
              </MenuItem>
            </MenuList>
          </MenuPopover>
        </Menu>
        <ToolbarDivider />
        <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Sign Off</DialogTitle>
          <DialogContent className={styles.row}>
            <Field
              required
              label={
                <>
                  <Attach16Regular /> Sign Off File
                </>
              }
              validationMessage={
                formik.touched.SignOffFile ? formik.errors.SignOffFile : ""
              }
            >
              <FilePicker
                name="SignOffFile"
                fileTypes=".pdf"
                value={formik.values.SignOffFile || undefined}
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              label={
                <>
                  <Attach16Regular />
                  Signer Email
                  <Tooltip
                    content={
                      "If you want the Sign Off to be sent via DocuSign introduce an email"
                    }
                    relationship={"description"}
                  >
                    <Info16Regular />
                  </Tooltip>
                </>
              }
              validationMessage={
                formik.touched.SignOffEmail ? formik.errors.SignOffEmail : ""
              }
            >
              <Input
                type="email"
                name="SignOffEmail"
                value={formik.values.SignOffEmail}
                onChange={formik.handleChange}
                placeholder="Enter Sign Off email"
              />
            </Field>
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary" disabled={isSubmitting}>
              Sign Off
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

export default SignOffModal;
