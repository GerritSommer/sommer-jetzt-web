// TODO: The new store is not backwards compatible, so we need to import the legacy store
// eslint-disable-next-line ember/use-ember-data-rfc-395-imports
import Store from '@ember-data/store';

export default class StoreService extends Store {}

// Don't remove this declaration
declare module '@ember/service' {
  interface Registry {
    store: StoreService;
  }
}
