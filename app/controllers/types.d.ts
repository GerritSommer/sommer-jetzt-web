export interface MetaData {
  page: {
    number: number;
    size: number;
    itemsCount: number;
    pagesCount: number;
  };
  sort: {
    property: string;
    direction: 'desc' | 'asc';
  };
}
