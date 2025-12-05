import { SPFI } from "@pnp/sp";
import { IFileService } from "./IFileService";
import { IFileInfo } from "@pnp/sp/files";
import {
  INVOICES_LIBRARY,
  REL_SIGN_OFF_DOC_LIBRARY,
  REL_SINGED_DOC_LIBRARY,
  SIGN_OFF_DOC_LIBRARY,
  SINGED_DOC_LIBRARY,
} from "../../constants";

export class FileService implements IFileService {
  private sp: SPFI;

  constructor(sp: SPFI) {
    this.sp = sp;
  }

  async createFolder(path: string): Promise<void> {
    try {
      await this.sp.web.folders.addUsingPath(path, true);
    } catch (error) {
      console.error("Error creating folder", error);
      throw new Error("Failed to create folder");
    }
  }

  async createFile(path: string, file: File): Promise<IFileInfo> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const blob = new Blob([arrayBuffer], {
        type: file.type,
      });
      const fileInfo = await this.sp.web
        .getFolderByServerRelativePath(path)
        .files.addUsingPath(file.name || "", blob);
      return fileInfo.data;
    } catch (error) {
      console.error("Error creating file", error);
      throw new Error("Failed to create file");
    }
  }

  async getSignedPath(path: string): Promise<string[]> {
    try {
      const folder = await this.sp.web
        .getFolderByServerRelativePath(`${REL_SINGED_DOC_LIBRARY}/${path}`)
        .files();
      return folder?.map(
        (file) => `${SINGED_DOC_LIBRARY}/${path}/${file.Name}`
      );
    } catch (error) {
      console.error("Error getting signed file", error);
      throw new Error("Failed to get signed file");
    }
  }

  async getSignOffPath(path: string): Promise<string[]> {
    try {
      const folder = await this.sp.web
        .getFolderByServerRelativePath(`${REL_SIGN_OFF_DOC_LIBRARY}/${path}`)
        .files();
      return folder?.map(
        (file) => `${SIGN_OFF_DOC_LIBRARY}/${path}/${file.Name}`
      );
    } catch (error) {
      console.error("Error getting sign off file", error);
      throw new Error("Failed to get sign off file");
    }
  }

  async getInvoicesPath(WBScode: string): Promise<string[]> {
    try {
      const files = await this.sp.web.lists
        .getByTitle("Invoices")
        .items.filter(`WBScode eq '${WBScode}'`)
        .select("File/Name")
        .expand("File")();
      return files?.map((file) => `${INVOICES_LIBRARY}/${file.File.Name}`);
    } catch (error) {
      console.error("Error getting invoices file", error);
      throw new Error("Failed to get invoices file");
    }
  }
}
