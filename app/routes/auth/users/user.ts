import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '@ember-data/store';
import { findRecord } from '@ember-data/legacy-compat/builders';
import type { ModelFrom } from '../../../helpers/types/model-from';
import type UserModel from '../../../models/user';
import { stringParam } from '../../../utils/route-params';

export default class AuthUsersUserRoute extends Route {
  @service declare store: StoreService;

  async model(params: Record<string, unknown>) {
    const userId = stringParam(params, 'user_id');
    const cachedUser = this.store.peekRecord<UserModel>('user', userId);

    if (cachedUser) return cachedUser;

    const { content } = await this.store.request(
      findRecord<UserModel>('user', userId),
    );
    return content;
  }
}

export type AuthUsersUserRouteModel = ModelFrom<AuthUsersUserRoute>;
