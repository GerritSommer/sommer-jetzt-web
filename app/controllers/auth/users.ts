import Controller from '@ember/controller';
import type { ModelFrom } from '../../helpers/types/model-from';
import type AuthUsersRoute from '../../routes/auth/users';

export default class AuthUsersController extends Controller {
  declare model: ModelFrom<AuthUsersRoute>;
}
