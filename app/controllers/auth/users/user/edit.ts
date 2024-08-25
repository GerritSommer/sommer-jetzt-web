import Controller from '@ember/controller';
import { action, setProperties } from '@ember/object';
import type { ModelFrom } from '../../../../helpers/types/model-from';
import type { UserRouteModel } from '../../../../routes/auth/users/user';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import type CurrentService from '../../../../services/current';

export default class AuthUsersUserEditController extends Controller {
  declare model: ModelFrom<UserRouteModel>;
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

    setProperties(this.model, formChanges);

    try {
      this.model.save();
      this.router.transitionTo('auth.users');
    } catch {
      console.log(this.model.errors);
    }
  }
}
