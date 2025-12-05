import {
  Button,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogTitle,
  Divider,
  Dropdown,
  Field,
  Input,
  Option,
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
} from "@fluentui/react-components";
import {
  AppFolder16Regular,
  ArrowDownFilled,
  Attach16Regular,
  Building16Regular,
  BuildingMultipleRegular,
  Dismiss16Regular,
  Person16Regular,
  ScanTypeRegular,
  TicketDiagonal16Regular,
} from "@fluentui/react-icons";
import { useFormik } from "formik";
import * as React from "react";

import useDepartments from "../../../hooks/useDepartments";
import PeoplePicker from "../../PeoplePicker/PeoplePicker";
import styles from "./CreateProjectModal.module.scss";
import FilePicker from "../../FilePicker/FilePicker";

import CustomDropdown from "../../Dropdown/Dropdown";
import useUsers from "../../../hooks/useUsers";
import { DOWNLOAD, PRE_STUDY, PROJECT_TEMPLATE } from "../../../constants";
import { CreateProjectRequest } from "../../../types/CreateProjectRequest";
import { ICreateProjectModal } from "./ICreateProjectModal";
import useModal from "../../../hooks/useModal";
import { CreateProjectSchema } from "../../../schemas/createProjectSchema";
import { useState } from "react";
import useProjectTypes from "../../../hooks/useProjectTypes";
import useReferencedApplications from "../../../hooks/useReferencedApplications";
import TaxonomyPicker from "../../TaxonomyPicker/TaxonomyPicker";
import { ProjectTypes } from "../../../enums";

const CreateProjectModal: React.FC<ICreateProjectModal> = ({
  createProject,
}) => {
  const { hideModal } = useModal();
  const departments = useDepartments();
  const projectTypes = useProjectTypes();
  const referencedApplications = useReferencedApplications();
  const users = useUsers();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: Partial<CreateProjectRequest> = {
    projectFile: undefined,
    referencedApplication: undefined,
    projectManagerId: undefined,
    ProjectDepartment: undefined,
    ProjectCompany: undefined,
    ProjectType: undefined,
    ContactPerson: undefined,
    Ticket: undefined,
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      hideModal();
      await createProject(values);
      setIsSubmitting(false);
    },
    validationSchema: CreateProjectSchema,
  });

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <ToolbarButton
          icon={<ArrowDownFilled />}
          onClick={() => window.open(DOWNLOAD(PROJECT_TEMPLATE))}
        >
          Template
        </ToolbarButton>
        <ToolbarDivider />
        <ToolbarButton
          icon={<ArrowDownFilled />}
          onClick={() => window.open(DOWNLOAD(PRE_STUDY))}
        >
          Pre-study
        </ToolbarButton>
        <ToolbarDivider />
        <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Create Project</DialogTitle>
          <DialogContent className={styles.row}>
            <Field
              required
              label={
                <>
                  <Attach16Regular /> Project Field
                </>
              }
              validationMessage={
                formik.touched.projectFile ? formik.errors.projectFile : ""
              }
            >
              <FilePicker
                name="projectFile"
                fileTypes=".xls,.xlsx"
                value={formik.values.projectFile || undefined}
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              label={
                <>
                  <Person16Regular /> Project Manager{" "}
                  <span style={{ color: "#d13438", paddingLeft: "4px" }}>
                    {" "}
                    *
                  </span>
                </>
              }
              validationMessage={
                formik.touched.projectManagerId
                  ? formik.errors.projectManagerId
                  : ""
              }
            >
              <PeoplePicker
                name="projectManagerId"
                items={users.users}
                isLoading={users.loading}
                placeholder={"Select a Project Manager"}
                value={
                  formik.values.projectManagerId
                    ? [formik.values.projectManagerId]
                    : []
                }
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              required
              label={
                <>
                  <AppFolder16Regular /> Referenced Application
                </>
              }
              validationMessage={
                formik.touched.referencedApplication
                  ? formik.errors.referencedApplication
                  : ""
              }
            >
              <CustomDropdown
                name="referencedApplication"
                items={referencedApplications.referencedApplications}
                isLoading={referencedApplications.loading}
                placeholder={"Select a Referenced Application"}
                value={formik.values.referencedApplication}
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              required
              label={
                <>
                  <Building16Regular /> Department{" "}
                </>
              }
              validationMessage={
                formik.touched.ProjectDepartment
                  ? formik.errors.ProjectDepartment
                  : ""
              }
            >
              <CustomDropdown
                name="ProjectDepartment"
                items={departments.departments}
                isLoading={departments.loading}
                placeholder={"Select a Department"}
                value={formik.values.ProjectDepartment}
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              required
              label={
                <>
                  <ScanTypeRegular /> Project Type
                </>
              }
              validationMessage={
                formik.touched.ProjectType ? formik.errors.ProjectType : ""
              }
            >
              <Dropdown
                placeholder="Select a Project Type"
                name="ProjectType"
                value={formik.values.ProjectType ?? ""}
                onOptionSelect={(_, data) =>
                  formik.setFieldValue("ProjectType", data.optionValue)
                }
              >
                {projectTypes.items?.map((option) => (
                  <Option key={option}>{option}</Option>
                ))}
              </Dropdown>
            </Field>

            <Field
              required
              label={
                <>
                  <BuildingMultipleRegular /> Company
                </>
              }
              validationMessage={
                formik.touched.ProjectCompany
                  ? formik.errors.ProjectCompany
                  : ""
              }
            >
              <TaxonomyPicker
                disabled={
                  formik.values.ProjectType === ProjectTypes.CentralProject ||
                  formik.values.ProjectType === ProjectTypes.StructuralProject
                }
                placeholder="Select a Company"
                name="ProjectCompany"
                value={formik.values.ProjectCompany?.Label || ""}
                onChange={formik.setFieldValue}
              />
            </Field>

            <Field
              required
              label={
                <>
                  <Person16Regular /> Contact Person Name
                </>
              }
              validationMessage={
                formik.touched.ContactPerson ? formik.errors.ContactPerson : ""
              }
            >
              <Input
                name="ContactPerson"
                placeholder="Fill the Contact Person Name"
                value={formik.values.ContactPerson || ""}
                onChange={formik.handleChange}
              />
            </Field>

            <Field
              label={
                <>
                  <TicketDiagonal16Regular /> Ticket
                </>
              }
            >
              <Input
                name="Ticket"
                placeholder="Fill the Ticket"
                value={formik.values.Ticket || ""}
                onChange={formik.handleChange}
              />
            </Field>
          </DialogContent>
          <DialogActions>
            <Button type="submit" appearance="primary" disabled={isSubmitting}>
              Save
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

export default CreateProjectModal;
