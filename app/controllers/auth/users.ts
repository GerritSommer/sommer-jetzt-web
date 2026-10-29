import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';

import type { ModelFrom } from '../../helpers/types/model-from';
import type AuthUsersRoute from '../../routes/auth/users';
import type { AuthUsersQueryParams } from '../../routes/auth/users';

export default class AuthUsersController extends Controller {
  queryParams = [
    'number',
    'size',
    'sortProperty',
    'sortDirection',
    'search',
    'role',
  ];

  @tracked number = 1;
  @tracked size = 10;
  @tracked search = '';
  @tracked role: AuthUsersQueryParams['role'] = '';
  @tracked sortProperty = 'name';
  @tracked sortDirection = 'desc';

  declare model: ModelFrom<AuthUsersRoute>;
}
