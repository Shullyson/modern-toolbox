import { TableReference } from "./TableReference";

export interface ProjectStep extends TableReference {
  StepName: string;
  Color: string;
  Icon: string;
}
