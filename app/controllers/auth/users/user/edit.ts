import Controller from '@ember/controller';
import { action, setProperties } from '@ember/object';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import type CurrentService from '../../../../services/current';
import type { AuthUsersUserEditRouteModel } from '../../../../routes/auth/users/user/edit';
import type UserModel from '../../../../models/user';

export default class AuthUsersUserEditController extends Controller {
  declare model: AuthUsersUserEditRouteModel;

  @service declare router: RouterService;
  @service declare current: CurrentService;

  @action
  submit(event: SubmitEvent) {
    event.preventDefault();
    const formElement =
      event.currentTarget instanceof HTMLFormElement
        ? event.currentTarget
        : null;

    if (!formElement) return;

    const formData = new FormData(formElement);
    const formChanges = Object.fromEntries(formData);

    // @ts-expect-error This can not be types yet
    setProperties(this.model, formChanges);

    try {
      this.model.save();
      this.router.transitionTo('auth.users');
    } catch {
      console.log(this.model.errors);
    }
  }
}
