import ApplicationAdapter from './application';

export default class PocketAdapter extends ApplicationAdapter {
  pathForType(modelName: string) {
    return modelName;
  }
}

declare module 'ember-data/types/registries/adapter' {
  export default interface AdapterRegistry {
    pocket: PocketAdapter;
  }
}
