import JSONAPISerializer from '@ember-data/serializer/json-api';
import { camelize } from '@ember/string';
import { typeOf } from '@ember/utils';

import type Store from '@ember-data/store';
import type { ModelSchema } from 'ember-data';

export type UnknownObject = Record<string, any>;

export default class ApplicationSerializer extends JSONAPISerializer {
  // attrs = {
  //   updatedAt: { serialize: false },
  //   createdAt: { serialize: false },
  // };

  normalizeArrayResponse(
    store: Store,
    primaryModelClass: ModelSchema<string | number>,
    payload: UnknownObject,
    id: string | number,
    requestType: string,
  ) {
    const normalizedDocument: UnknownObject = super.normalizeArrayResponse(
      store,
      primaryModelClass,
      payload,
      id,
      requestType,
    );

    if ('meta' in normalizedDocument && normalizedDocument['meta']) {
      normalizedDocument['meta'] = camelizeKeys(normalizedDocument['meta']);
    }

    return normalizedDocument;
  }
}

function camelizeKeys(obj: UnknownObject) {
  const result: UnknownObject = {};

  for (const key of Object.keys(obj)) {
    const camelizedKey = camelize(key);
    const value = obj[key];

    if (typeOf(value) === 'object') {
      result[camelizedKey] = camelizeKeys(value);
    } else {
      result[camelizedKey] = value;
    }
  }

  return result;
}

declare module 'ember-data/types/registries/serializer' {
  export default interface SerializerRegistry {
    application: ApplicationSerializer;
  }
}
