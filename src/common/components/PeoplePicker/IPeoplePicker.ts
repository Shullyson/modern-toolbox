import { User } from "../../types/User";

export interface IPeoplePicker {
  items: User[];
  isLoading: boolean;
  name:string;
  value:number[];
  placeholder?: string;
  isMultiselect?: boolean;
  disabled?: boolean;
  // eslint-disable-next-line @rushstack/no-new-null
  onChange: (name: string, value: number[] | number | null) => void;
}
