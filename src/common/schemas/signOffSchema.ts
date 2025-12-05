import * as Yup from "yup";

export const SignOffSchema = Yup.object().shape({
  SignOffFile: Yup.string().required("You can't leave this blank"),
  SignOffEmail: Yup.string().email("Invalid email"),
});
