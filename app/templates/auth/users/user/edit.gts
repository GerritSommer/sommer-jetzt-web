import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import type AuthUsersUserEditController from '../../../../controllers/auth/users/user/edit';
import type { AuthUsersUserEditRouteModel } from '../../../../routes/auth/users/user/edit';
import type CurrentService from '../../../../services/current';
import { on } from '@ember/modifier';
import { LinkTo } from '@ember/routing';
import H2 from '../../../../components/typography/h2';
import eq from 'ember-truth-helpers/helpers/eq';
import or from 'ember-truth-helpers/helpers/or';

interface AuthUsersUserEditTemplateSignature {
  Args: {
    controller: AuthUsersUserEditController;
    current: CurrentService;
    model: AuthUsersUserEditRouteModel;
  };
}

const AuthUsersUserEditTemplate: TOC<AuthUsersUserEditTemplateSignature> =
  <template>
    {{pageTitle "Edit"}}
    <form aria-label="Edit user" {{on "submit" @controller.submit}}>
      <div class="flex items-center mb-4">
        <LinkTo @route="auth.users.user" class="text-blue-700 underline">
          Cancel
        </LinkTo>
        <div class="ml-auto">
          <button type="submit" class="text-blue-700 font-semibold underline">
            Save
          </button>
        </div>
      </div>
      <H2>
        Edit user
      </H2>
      {{#if @model.avatar.url}}
        <div>
          <img src={{@model.avatar.url}} alt />
        </div>
      {{/if}}
      <label class="mb-8">
        Name
        <input type="text" name="name" value={{@model.name}} class="block" />
      </label>
      <fieldset class="mb-4">
        <legend>
          Role
        </legend>
        <input
          id="admin-role"
          type="radio"
          value="admin"
          checked={{eq @model.role "admin"}}
          name="role"
          disabled={{or
            (eq @model.role "admin")
            (eq @model.id @current.user.id)
          }}
        />
        <label for="admin-role">
          Admin
        </label>
        <input
          id="guest-role"
          type="radio"
          value="guest"
          checked={{eq @model.role "guest"}}
          name="role"
          disabled={{or
            (eq @model.role "admin")
            (eq @model.id @current.user.id)
          }}
        />
        <label for="guest-role">
          Guest
        </label>
      </fieldset>
      <button class="button primary" type="submit">
        Save changes
      </button>
    </form>
    <form aria-label="Upload avatar" {{on "submit" @controller.handleUpload}}>
      <label class="mb-8">
        Avatar
        <input type="file" name="avatar" class="block" />
      </label>
      <button class="button primary" type="submit">
        Upload
      </button>
    </form>
  </template>;

export default AuthUsersUserEditTemplate;
