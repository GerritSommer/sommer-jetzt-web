import type { TOC } from '@ember/component/template-only';
import { LinkTo } from '@ember/routing';
import type { AuthUsersUserIndexRouteModel } from '../../../../routes/auth/users/user/index';
import H2 from '../../../../components/typography/h2';
import ChangePasswordModal from '../../../../components/users/change-password-modal';
import { on } from '@ember/modifier';

interface AuthUsersUserIndexTemplateSignature {
  Args: {
    model: AuthUsersUserIndexRouteModel;
  };
}

const AuthUsersUserIndexTemplate: TOC<AuthUsersUserIndexTemplateSignature> =
  <template>
    <div class="flex items-center mb-4">
      <LinkTo @route="auth.users" class="text-blue-700">
        back
      </LinkTo>
      <LinkTo @route="auth.users.user.edit" class="text-blue-700 ml-auto">
        Edit
      </LinkTo>
    </div>
    <H2>
      {{@model.name}}
    </H2>
    <strong>
      {{@model.role}}
    </strong>
    <p>
      <ul>
        <li>
          created at:
          {{!@model.createdAt}}
        </li>
        <li>
          updated at:
          {{!@model.updatedAt}}
        </li>
      </ul>
    </p>
    <div>
      {{#if @model.isCurrentUser}}
        <ChangePasswordModal as |openPasswordChangeModal|>
          <button
            type="button"
            data-test-open-change-password
            class="border rounded px-2 py-1 bg-slate-200"
            {{on "click" openPasswordChangeModal}}
          >
            Change password
          </button>
        </ChangePasswordModal>
      {{/if}}
    </div>
  </template>;

export default AuthUsersUserIndexTemplate;
