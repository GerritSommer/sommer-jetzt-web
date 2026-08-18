import ApplicationAdapter from './application';

export default class PocketAdapter extends ApplicationAdapter {
  pathForType(modelName: string) {
    return modelName;
  }
}
