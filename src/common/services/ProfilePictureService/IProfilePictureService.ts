export interface IProfilePictureService {
  fetchProfilePictureByName: (name: string) => Promise<string | undefined>;
}
