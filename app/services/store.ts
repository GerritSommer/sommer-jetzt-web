// TODO: The new store is not backwards compatible, so we need to import the legacy store
// eslint-disable-next-line ember/use-ember-data-rfc-395-imports
import Store from '@ember-data/store';
import fetch from 'fetch';

type METHOD = 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'PATCH';

export default class StoreService extends Store {
  fetch(
    path: string,
    options: { method?: METHOD; data?: Record<string, string | number> } = {},
  ) {
    const { host, namespace } = this.adapterFor('application');
    const baseUrl = `${host}/${namespace}/${path}`;
    const fetchOptions: { method?: METHOD; body?: string } = {};
    let params = '';

    options.method = options.method || 'GET';

    if (options.data) {
      if (options.method === 'GET') {
        const stringified = new URLSearchParams(
          options.data as Record<string, string>,
        ).toString();
        params = `?${stringified}`;
      } else {
        fetchOptions['body'] = JSON.stringify(options.data);
      }
    }

    fetch(`${baseUrl}${path}${params}`, fetchOptions);
  }
}

// Don't remove this declaration
// declare module '@ember/service' {
//   interface Registry {
//     store: StoreService;
//   }
// }
