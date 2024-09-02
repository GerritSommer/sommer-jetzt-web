import '@glint/environment-ember-loose';

interface DataArrayMeta {
  page: {
    number: number;
    size: number;
    itemsCount: number;
    pagesCount: number;
  };
  sort: {
    property: string;
    direction: string;
  };
}
