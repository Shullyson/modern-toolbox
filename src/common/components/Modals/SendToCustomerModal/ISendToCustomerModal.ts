import { SendToCustomerRequest } from "../../../types/SendToCustomerRequest";

export interface ISendToCustomerModal {
  projectId: number;
  onSendToCustomer: (id: number, sendToCustomerRequest: SendToCustomerRequest) => Promise<void>;
}