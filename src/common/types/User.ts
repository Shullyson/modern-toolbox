import { TableReference } from "./TableReference";

export interface User extends TableReference {
  Email?: string;
  Name?: string;
}
