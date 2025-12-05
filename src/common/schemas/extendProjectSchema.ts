import * as Yup from "yup";

export const ExtendProjectSchema = Yup.object().shape({
  ExtendFile: Yup.mixed()
    .required("You must attach an extension file"),
  CustomerEmail: Yup.string()
    .email("Invalid email")
    .required("You can't leave this blank"),
  CustomerName: Yup.string()
    .required("You can't leave this blank"),
});