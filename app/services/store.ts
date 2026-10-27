import { useLegacyStore } from '@warp-drive/legacy';
import JSONAPICache from '@ember-data/json-api';
import {
  adapterFor,
  normalize,
  pushPayload,
  serializeRecord,
  serializerFor,
} from '@ember-data/legacy-compat';

export default class StoreService extends useLegacyStore({
  cache: JSONAPICache,
  linksMode: false,
  legacyRequests: false,
}) {
  adapterFor = adapterFor;
  serializerFor = serializerFor;
  pushPayload = pushPayload;
  normalize = normalize;
  serializeRecord = serializeRecord;
}

declare module '@ember/service' {
  interface Registry {
    store: StoreService;
  }
}
