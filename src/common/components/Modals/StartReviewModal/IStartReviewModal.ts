import { StartReviewRequest } from "../../../types/StartReviewRequest";

export interface IStartReviewModal {
  projectId: number;
  manDays: number;
  onStartReview: (
    id: number,
    startReviewRequest: StartReviewRequest
  ) => Promise<void>;
}
