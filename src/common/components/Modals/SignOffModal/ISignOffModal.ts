import { SignOffRequest } from "../../../types/SignOffRequest";

export interface ISignOffModal {
  projectId: number;
  onSignOff: (id: number, signOffRequest: SignOffRequest) => Promise<void>;
}
