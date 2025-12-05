export interface IManDaysService {
  fetchManDays: (
    setTotal?: React.Dispatch<React.SetStateAction<number>>,
    setProgress?: React.Dispatch<React.SetStateAction<number>>
  ) => Promise<void>;
}
