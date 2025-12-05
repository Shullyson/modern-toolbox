import { IFileInfo } from "@pnp/sp/files";

export interface IFileService {
  createFolder(path: string): Promise<void>;
  createFile(path:string, file: File): Promise<IFileInfo>
  getSignedPath(path: string): Promise<string[]>;
  getSignOffPath(path: string): Promise<string[]>;
  getInvoicesPath(WBScode: string): Promise<string[]>;
}
