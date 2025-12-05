import * as Yup from "yup";

export const SendToCustomerSchema = Yup.object().shape({
  CustomerEmail: Yup.string()
    .email("Invalid email")
    .required("You can't leave this blank"),
  CustomerName: Yup.string()
    .required("You can't leave this blank"),
});
