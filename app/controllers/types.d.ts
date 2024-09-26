export interface MetaData {
  pagination: {
    current: number;
    next: number;
    last: number;
    records: number;
  };
  sort: {
    property: string;
    direction: 'desc' | 'asc';
  };
}
