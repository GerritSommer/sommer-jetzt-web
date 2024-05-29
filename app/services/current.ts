import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import type UserModel from '../models/user';

export default class CurrentService extends Service {
  @tracked user?: UserModel;
}

// Don't remove this declaration: this is what enables TypeScript to resolve
// this service using `Owner.lookup('service:current')`, as well
// as to check when you pass the service name as an argument to the decorator,
// like `@service('current') declare altName: CurrentService;`.
declare module '@ember/service' {
  interface Registry {
    'current': CurrentService;
  }
}
