import * as React from "react";

import { IEditProjectModal } from "./IEditProjectModal";
import {
  Toolbar,
  ToolbarButton,
  Divider,
  DialogBody,
  DialogTitle,
  DialogActions,
  Button,
  DialogContent,
  Spinner,
  Field,
  ToolbarDivider,
  Input,
  Dropdown,
  Option,
  Checkbox,
} from "@fluentui/react-components";
import {
  AppFolder16Regular,
  ArrowLeft16Regular,
  ArrowStepOver16Regular,
  Attach16Regular,
  Building16Regular,
  BuildingMultipleRegular,
  ClockBill16Regular,
  Dismiss16Regular,
  DocumentSearch16Regular,
  Info16Regular,
  Money16Regular,
  Pen16Regular,
  Person16Regular,
  ScanTypeRegular,
  Status16Filled,
  TextCaseTitle16Regular,
} from "@fluentui/react-icons";
import styles from "./EditProjectModal.module.scss";
import { useEffect, useState } from "react";
import { Project } from "../../../types/Project";
import CustomPersona from "../../Persona/Persona";
import { useFormik } from "formik";
import PeoplePicker from "../../PeoplePicker/PeoplePicker";
import useUsers from "../../../hooks/useUsers";
import useDepartments from "../../../hooks/useDepartments";
import CustomDropdown from "../../Dropdown/Dropdown";
import useProjectTypes from "../../../hooks/useProjectTypes";
import TaxonomyPicker from "../../TaxonomyPicker/TaxonomyPicker";
import useModal from "../../../hooks/useModal";
import { editProjectSchema } from "../../../schemas/editProjectSchema";
import { User } from "../../../types/User";
import useReferencedApplications from "../../../hooks/useReferencedApplications";
import ProgressCircle from "../../ProgressCircle/ProgressCircle";
import { ProjectSteps } from "../../../enums";
import { LIST_EDIT } from "../../../constants";

const EditProjectModal: React.FC<IEditProjectModal> = ({
  projectId,
  editProject,
  previousProjectStep,
  getProjectById,
}) => {
  const departments = useDepartments();
  const projectTypes = useProjectTypes();
  const referencedApplications = useReferencedApplications();
  const users = useUsers();
  const { hideModal } = useModal();

  const [isEdit, setIsEdit] = useState(false);
  const [project, setProject] = useState<Project>({} as Project);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formik = useFormik({
    initialValues: project,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      setIsLoading(true);
      setIsEdit(false);
      await editProject(values);
      const project = await getProjectById(projectId);
      if (project) setProject(project);
      setIsLoading(false);
      setIsSubmitting(false);
    },
    validationSchema: editProjectSchema,
  });

  useEffect(() => {
    setIsLoading(true);
    getProjectById(projectId)
      .then((project) => {
        if (project) setProject(project);
        setIsLoading(false);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (!isEdit) formik.resetForm();
  }, [isEdit]);

  return (
    <>
      <Toolbar className={styles.toolbar}>
        <div>
          {((project.ProjectStep?.Id > ProjectSteps.SubmittedForApproval &&
            project.ProjectStep?.Id <= ProjectSteps.SentToCustomer) || (
              project.ProjectStep?.Id === ProjectSteps.Closed
            )) && (
              <ToolbarButton
                disabled={isSubmitting}
                icon={<ArrowLeft16Regular />}
                onClick={async () => {
                  setIsSubmitting(true);
                  setIsEdit(false);
                  await previousProjectStep(projectId);
                  const project = await getProjectById(projectId);
                  if (project) setProject(project);
                  setIsSubmitting(false);
                }}
              >
                Step back
              </ToolbarButton>
            )}
        </div>
        <div>
          <ToolbarButton
            icon={<Pen16Regular />}
            onClick={() => {
              window.open(LIST_EDIT(projectId), "_blank");
            }}
          >
            Edit in Sharepoint
          </ToolbarButton>
          {!isEdit && (
            <ToolbarButton
              icon={<Pen16Regular />}
              onClick={() => {
                setIsEdit(true);
              }}
            >
              Edit
            </ToolbarButton>
          )}
          <ToolbarDivider />
          <ToolbarButton icon={<Dismiss16Regular />} onClick={hideModal} />
        </div>
      </Toolbar>
      <Divider />
      <form onSubmit={formik.handleSubmit}>
        <DialogBody className={styles.modalIn}>
          <DialogTitle>Project</DialogTitle>
          <DialogContent className={styles.row}>
            {isLoading ? (
              <Spinner />
            ) : (
              <>
                <Field
                  label={
                    <>
                      <Info16Regular /> Id
                    </>
                  }
                >
                  <p>{project?.Id ?? "-"}</p>
                </Field>

                <Field
                  label={
                    <>
                      <Info16Regular /> WBScode
                    </>
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="WBScode"
                      value={formik.values.WBScode}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <p>{project?.WBScode ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Info16Regular /> Customer Code
                    </>
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="CustomerCode"
                      value={formik.values.CustomerCode}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <p>{project?.CustomerCode ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <ArrowStepOver16Regular /> Step
                    </>
                  }
                >
                  <p>{project?.ProjectStep?.Title ?? "-"}</p>
                </Field>

                <Field
                  label={
                    <>
                      <TextCaseTitle16Regular /> Title
                    </>
                  }
                  validationMessage={
                    formik.touched.Title ? formik.errors.Title : ""
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="Title"
                      value={formik.values.Title}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <p>{project?.Title ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Attach16Regular /> Filename
                    </>
                  }
                >
                  <p>{project?.Filename ?? "-"}</p>
                </Field>

                <Field
                  label={
                    <>
                      <Person16Regular /> Creator
                    </>
                  }
                  validationMessage={
                    formik.touched.ProjectCreator?.Id
                      ? formik.errors.ProjectCreator?.Id
                      : ""
                  }
                >
                  {isEdit ? (
                    <PeoplePicker
                      items={users.users}
                      isLoading={users.loading}
                      name="ProjectCreator.Id"
                      value={
                        formik.values.ProjectCreator.Id
                          ? [formik.values.ProjectCreator.Id]
                          : []
                      }
                      onChange={formik.setFieldValue}
                    />
                  ) : project?.ProjectCreator ? (
                    <CustomPersona user={project?.ProjectCreator} />
                  ) : (
                    <p>-</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Person16Regular /> Manager
                    </>
                  }
                  validationMessage={
                    formik.touched.ProjectManager?.Id
                      ? formik.errors.ProjectManager?.Id
                      : ""
                  }
                >
                  {isEdit ? (
                    <PeoplePicker
                      items={users.users}
                      isLoading={users.loading}
                      name="ProjectManager.Id"
                      value={
                        formik.values.ProjectManager.Id
                          ? [formik.values.ProjectManager.Id]
                          : []
                      }
                      onChange={formik.setFieldValue}
                    />
                  ) : project?.ProjectManager ? (
                    <CustomPersona user={project?.ProjectManager} />
                  ) : (
                    <p>-</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Person16Regular /> Reviewers
                    </>
                  }
                >
                  {isEdit ? (
                    <PeoplePicker
                      items={users.users}
                      isLoading={users.loading}
                      name="Reviewers"
                      value={project.Reviewers?.map((item) => item.Id)}
                      onChange={async (name, values) => {
                        if (typeof values !== "number")
                          await formik.setFieldValue(
                            name,
                            values?.map((value) => {
                              return { Id: value } as User;
                            })
                          );
                      }}
                    />
                  ) : project?.Reviewers ? (
                    project.Reviewers?.map((item) => (
                      <CustomPersona user={item} key={item.Id} />
                    ))
                  ) : (
                    <p>-</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Building16Regular /> Department
                    </>
                  }
                >
                  {isEdit ? (
                    <CustomDropdown
                      items={departments.departments}
                      isLoading={departments.loading}
                      name={"ProjectDepartment"}
                      value={formik.values.ProjectDepartment}
                      onChange={formik.setFieldValue}
                    />
                  ) : (
                    <p>{project?.ProjectDepartment?.Title ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <AppFolder16Regular /> Referenced Application
                    </>
                  }
                >
                  {isEdit ? (
                    <CustomDropdown
                      items={referencedApplications.referencedApplications}
                      isLoading={referencedApplications.loading}
                      name={"ReferencedApplication"}
                      value={formik.values.ReferencedApplication}
                      onChange={formik.setFieldValue}
                    />
                  ) : (
                    <p>{project?.ReferencedApplication?.Title ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <BuildingMultipleRegular /> Company
                    </>
                  }
                  validationMessage={
                    formik.touched.ProjectCompany?.Label
                      ? formik.errors.ProjectCompany?.Label
                      : ""
                  }
                >
                  {isEdit ? (
                    <TaxonomyPicker
                      name="ProjectCompany"
                      value={formik.values.ProjectCompany?.Label || ""}
                      onChange={formik.setFieldValue}
                    />
                  ) : (
                    <p>
                      {project?.ProjectCompany?.Label
                        ? project?.ProjectCompany?.Label
                        : "-"}
                    </p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <ScanTypeRegular /> Project Type
                    </>
                  }
                  validationMessage={
                    formik.touched.ProjectType ? formik.errors.ProjectType : ""
                  }
                >
                  {isEdit ? (
                    <Dropdown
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
                  ) : (
                    <p>{project?.ProjectType ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <DocumentSearch16Regular /> DocId
                    </>
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="DocId"
                      value={formik.values.DocId}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <p>{project?.DocId ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Status16Filled /> WFState
                    </>
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="WFState"
                      type="number"
                      value={formik.values.WFState?.toString()}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <p>{project?.WFState ?? "-"}</p>
                  )}
                </Field>

                <Field
                  label={
                    <>
                      <Money16Regular /> Man Days
                    </>
                  }
                >
                  {isEdit ? (
                    <Input
                      autoComplete="off"
                      name="ManDays"
                      type="number"
                      value={formik.values.ManDays?.toString()}
                      onChange={formik.handleChange}
                    />
                  ) : (
                    <div className={styles.manDays}>
                      <ProgressCircle
                        maximum={project.ManDays}
                        progress={project.ConsumedManDays}
                      />
                      <p>
                        {project?.ConsumedManDays ?? "-"}/
                        {project?.ManDays ?? "-"}
                      </p>
                    </div>
                  )}
                </Field>

                {project.ProjectStep.Id >= ProjectSteps.OnGoing && (
                  <Field
                    label={
                      <>
                        <ClockBill16Regular /> Budget Overrun
                      </>
                    }
                  >
                    {isEdit ? (
                      <Checkbox
                        name="BudgetOverun"
                        checked={formik.values.BudgetOverun ? true : false}
                        onChange={formik.handleChange}
                      />
                    ) : (
                      <p>{project?.BudgetOverun ? "Yes" : "No"}</p>
                    )}
                  </Field>
                )}
              </>
            )}
          </DialogContent>
          {isEdit && (
            <DialogActions>
              <Button
                type="submit"
                appearance="primary"
                disabled={isSubmitting}
              >
                Save
              </Button>
              <Button appearance="secondary" onClick={() => setIsEdit(false)}>
                Cancel
              </Button>
            </DialogActions>
          )}
        </DialogBody>
      </form>
    </>
  );
};

export default EditProjectModal;
