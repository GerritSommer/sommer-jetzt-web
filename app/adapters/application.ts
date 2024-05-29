import JSONAPIAdapter from '@ember-data/adapter/json-api';
import type RSVP from 'rsvp';

export default class ApplicationAdapter extends JSONAPIAdapter {
  namespace = 'api';
  host = 'http://localhost:3000';
  useFetch = true;

  ajaxOptions(
    url: string,
    method: string,
    options?: { credentials?: 'include'; mode?: 'cors' },
  ) {
    const fetchOptions = options ? { ...options } : {};

    // Send cookie with request
    fetchOptions['credentials'] = 'include';
    fetchOptions['mode'] = 'cors';

    return super.ajaxOptions(url, method, fetchOptions);
  }
}

declare module 'ember-data/types/registries/adapter' {
  export default interface AdapterRegistry {
    application: ApplicationAdapter;
  }
}
