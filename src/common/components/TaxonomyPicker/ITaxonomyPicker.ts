import { Term } from "../../types/Term";

export interface ITaxonomyPicker {
  name: string;
  value: string;
  placeholder?: string;
  // eslint-disable-next-line @rushstack/no-new-null
  onChange: (name:string, value: Term | null) => void;
  disabled?: boolean;
}