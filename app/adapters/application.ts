import JSONAPIAdapter from '@ember-data/adapter/json-api';
import { service } from '@ember/service';
import type SessionService from '../services/session';
import { underscore } from '@ember/string';
import type { HTTPMethod } from '@warp-drive/core-types/request';
import { csrfHeaders } from '../utils/csrf';
import { API_HOST, API_NAMESPACE } from '../utils/api';
import type NotificationsService from 'ember-ui/services/notifications';
import type RouterService from '@ember/routing/router-service';

type QueryParams = Record<string, unknown> & {
  filter?: Record<string, string | string[]>;
  page?: { number: number; size: number };
  sort?:
    | {
        sortDirection: 'asc' | 'desc';
        sortProperty: string;
      }
    | string;
};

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
  @service declare session: SessionService;
  @service declare router: RouterService;
  @service declare notifications: NotificationsService;

  namespace = API_NAMESPACE;
  host = API_HOST;
  useFetch = true;
  headers = csrfHeaders();

  handleResponse(...args: Parameters<JSONAPIAdapter['handleResponse']>) {
    if (args[0] === 401) {
      this.notifications.add(
        'error',
        'Your session has expired. Please login.',
      );
    }

    if (this.router.currentRouteName?.includes('private')) {
      void this.session.invalidate();
    }

    return super.handleResponse(...args);
  }

  ajaxOptions(
    url: string,
    method: HTTPMethod,
    options?: { credentials?: 'include'; mode?: 'cors' },
  ) {
    const isRead = ['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase());
    this.headers = isRead ? {} : csrfHeaders();
    const fetchOptions = options ? { ...options } : {};

    // Send cookie with request
    fetchOptions['credentials'] = 'include';
    fetchOptions['mode'] = 'cors';

    return super.ajaxOptions(url, method, fetchOptions);
  }

  urlForQuery(query: QueryParams, modelName: string) {
    // https://github.com/stas/jsonapi.rb?tab=readme-ov-file#filtering-and-sorting
    if (query.sort && typeof query.sort !== 'string') {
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
