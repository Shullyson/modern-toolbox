import { TableReference } from "../../types/TableReference";

export interface IDropdown {
  items: TableReference[];
  placeholder?: string;
  isLoading: boolean;
  name:string;
  value?:TableReference;
  onChange: (name: string, value?: TableReference) => void;
}
