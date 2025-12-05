import * as Yup from "yup";

export const CreateProjectSchema = Yup.object().shape({
  projectFile: Yup.string().required("You can't leave this blank"),
  ProjectDepartment: Yup.object().required("You can't leave this blank"),
  referencedApplication: Yup.object().required("You can't leave this blank"),
  projectManagerId: Yup.string().required("You can't leave this blank"),
  ProjectType: Yup.string().required("You can't leave this blank"),
  ProjectCompany: Yup.object().required("You can't leave this blank"),
  ContactPerson: Yup.string().required("You can't leave this blank"),
});
