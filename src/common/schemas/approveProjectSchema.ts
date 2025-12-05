import * as Yup from "yup";

export const ApproveProjectSchema = Yup.object().shape({
  WBScode: Yup.string().required("You can't leave this blank"),
  CustomerCode: Yup.string().required("You can't leave this blank"),
});
