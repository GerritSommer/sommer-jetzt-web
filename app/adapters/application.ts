import JSONAPIAdapter from '@ember-data/adapter/json-api';
import { underscore } from '@ember/string';
import type { ModelSchema } from 'ember-data';
import type ModelRegistry from 'ember-data/types/registries/model';
import type { UnknownObject } from 'ember-ui/serializers/application';
import type RSVP from 'rsvp';

interface QueryParams {
  filter?: { property: string; value: string };
  page?: { number: number; size: number };
  sort?:
    | {
        sortDirection: 'asc' | 'desc';
        sortProperty: string;
      }
    | string;
}

/*
  Converts an array to a comma seperated string
    from:
      [ 'firstProperty', 'secondProperty' ]
    to:
      'first_property,second_property'
*/
// function arrayToUnderscoredString(value) {
//   if (Array.isArray(value)) {
//     return value.map((property) => underscore(property)).join(',');
//   } else {
//     return value;
//   }
// }

export default class ApplicationAdapter extends JSONAPIAdapter {
  namespace = 'api';
  host = 'https://localhost:3000';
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

  urlForQuery<K extends keyof ModelRegistry>(query: QueryParams, modelName: K) {
    // https://github.com/stas/jsonapi.rb?tab=readme-ov-file#filtering-and-sorting
    if (query.sort && typeof query.sort !== 'string') {
      query;
      const { sortDirection, sortProperty } = query.sort;
      const modifier = sortDirection === 'desc' ? '-' : '';
      query.sort = `${modifier}${underscore(sortProperty)}`;
    }

    // if (query.filter) {
    //   query.filter;
    //   // const { property, value } = query.filter;
    //   for (const [key, value] of Object.entries(query.filter)) {

    //   }
    // }
    // if (query.include) {
    //   query.include = arrayToUnderscoredString(query.include);
    // }

    // if (query.fields) {
    //   for (const [oldKey, value] of Object.entries(query.fields)) {
    //     const newKey = underscore(oldKey);

    //     query.fields[newKey] = arrayToUnderscoredString(value);

    //     if (newKey !== oldKey) {
    //       delete query.fields[oldKey];
    //     }
    //   }
    // }

    if (query.filter) {
      for (const [oldKey, value] of Object.entries(query.filter)) {
        const newKey = underscore(oldKey);

        query.filter[newKey] = Array.isArray(value) ? value.join(',') : value;

        if (newKey !== oldKey) {
          delete query.filter[oldKey];
        }
      }
    }

    return super.urlForQuery(query, modelName);
  }
}

declare module 'ember-data/types/registries/adapter' {
  export default interface AdapterRegistry {
    application: ApplicationAdapter;
  }
}
