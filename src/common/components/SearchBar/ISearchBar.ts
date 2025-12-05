export interface ISearchBar {
  searchTerm: string;
  onSearchChange: (search: string) => void;
}