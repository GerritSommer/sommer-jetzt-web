import Controller from '@ember/controller';
import { action, setProperties } from '@ember/object';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import type CurrentService from '../../../../services/current';
import type { AuthUsersUserEditRouteModel } from '../../../../routes/auth/users/user/edit';
import type UploadService from 'ember-ui/services/upload';
import type StoreService from '@ember-data/store';
import { saveRecord } from '@ember-data/legacy-compat/builders';

export default class AuthUsersUserEditController extends Controller {
  declare model: AuthUsersUserEditRouteModel;

  @service declare router: RouterService;
  @service declare current: CurrentService;
  @service declare upload: UploadService;
  @service declare store: StoreService;

  @action
  async submit(event: SubmitEvent) {
    event.preventDefault();
    const formElement =
      event.currentTarget instanceof HTMLFormElement
        ? event.currentTarget
        : null;

    if (!formElement) return;

    const formData = new FormData(formElement);

    // formData.append("product[image]", e.target.image.files[0]))
    const formChanges = Object.fromEntries(formData);
    // io: File.open("path/to/default_avatar_image"),
    // filename: "avatar_image.png",
    // content_type: "image/png",

    setProperties(this.model, formChanges);

    try {
      await this.store.request(saveRecord(this.model));
      // this.router.transitionTo('auth.users');
    } catch {
      console.log(this.model.errors);
    }
  }

  @action
  async handleUpload(event: SubmitEvent) {
    event.preventDefault();
    const formElement =
      event.currentTarget instanceof HTMLFormElement
        ? event.currentTarget
        : null;
    const avatarField = formElement?.elements.namedItem('avatar');
    const input = avatarField instanceof HTMLInputElement ? avatarField : null;
    const file = input?.files?.item(0);

    if (!file) return;

    const formData = new FormData();
    formData.append('users[avatar]', file);

    await this.upload.upload(formData, `users/${this.model.id}/upload`);

    // formData.append(`images[]`, photo);
    // fetch('/spots', {
    //   method: “POST”,
    //   body: formData,
    // }).then((response) => {
    //   if (response.ok) {
    //     response.json().then((spot) => {;
    //     navigate(`/spots/${spot.id}`);
    //   })
    //   } else {
    //     response.json().then((errors) => setErrors(errors.errors))
    //   }
    // })
  }
}
