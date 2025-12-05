export interface IProjectTypesService {
    fetchProjectTypes(): Promise<string[]>;
}