import { ITermInfo } from "@pnp/sp/taxonomy";

export interface IProjectCompaniesServices {
    fetchProjectCompanies(): Promise<ITermInfo[]>;
    getTermLabelsById(id: string): Promise<string[]>;
}