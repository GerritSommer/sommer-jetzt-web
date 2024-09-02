import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import type { ModelFrom } from '../../helpers/types/model-from';
import type AuthUsersRoute from '../../routes/auth/users';

export default class AuthUsersController extends Controller {
  declare model: ModelFrom<AuthUsersRoute>;

  queryParams = ['number', 'size'];

  @tracked number = 1;
  @tracked size = null;

  get meta() {
    return this.model.meta;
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
