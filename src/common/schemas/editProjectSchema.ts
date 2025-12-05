import * as Yup from "yup";

export const editProjectSchema = Yup.object().shape({
  ProjectCreator: Yup.object().shape({
    Id: Yup.string().required("You can't leave this blank"),
  }),
  ProjectManager: Yup.object().shape({
    Id: Yup.string().required("You can't leave this blank"),
  }),
  Title: Yup.string().required("You can't leave this blank"),
  ProjectCompany: Yup.object().shape({
    Label: Yup.string().required("You can't leave this blank"),
  }),
});
