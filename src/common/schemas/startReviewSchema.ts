import * as Yup from "yup";

export const StartReviewSchema = Yup.object().shape({
  ReviewersId: Yup.number()
    .required("You can't leave this blank")
});
