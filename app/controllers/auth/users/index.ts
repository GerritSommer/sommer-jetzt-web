import { service } from '@ember/service';
import Controller from '@ember/controller';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type AuthUsersRoute from 'ember-ui/routes/auth/users';
import type StoreService from 'ember-ui/services/store';

export default class AuthUsersIndexController extends Controller {
  @service declare store: StoreService;

  declare model: ModelFrom<AuthUsersRoute>;

  get meta() {
    return this.model.meta;
  }

  get sortDirection() {
    const la = this.store;
  }

  get users() {
    return this.model;
  }

  formatDate = (date?: Date) => {
    return date
      ? new Intl.DateTimeFormat(undefined, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }).format(date)
      : '';
  };
}
