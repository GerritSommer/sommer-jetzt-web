import JSONAPISerializer from '@ember-data/serializer/json-api';
import { camelize } from '@ember/string';

import type Store from '@ember-data/store';
import type { ModelSchema } from '@ember-data/store/types';

export type UnknownObject = Record<string, unknown>;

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
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const normalizedDocument: UnknownObject = super.normalizeArrayResponse(
      store,
      primaryModelClass,
      payload,
      id,
      requestType,
    );

    const meta = normalizedDocument['meta'];

    if (isUnknownObject(meta)) {
      normalizedDocument['meta'] = camelizeKeys(meta);
    }

    return normalizedDocument;
  }
}

function camelizeKeys(obj: UnknownObject): UnknownObject {
  const result: UnknownObject = {};

  for (const [key, value] of Object.entries(obj)) {
    const camelizedKey = camelize(key);

    if (isUnknownObject(value)) {
      result[camelizedKey] = camelizeKeys(value);
    } else {
      result[camelizedKey] = value;
    }
  }

  return result;
}

function isUnknownObject(value: unknown): value is UnknownObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
