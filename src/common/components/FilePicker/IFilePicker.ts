export interface IFilePicker {
  fileTypes: string;
  name:string;
  value?:File;
  onChange: (name: string, value?: File) => void;
}