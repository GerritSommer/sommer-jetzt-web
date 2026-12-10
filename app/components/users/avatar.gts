import type { TOC } from '@ember/component/template-only';
import type UserModel from 'ember-ui/models/user';
import UsersAvatar from 'ember-ui/components/users/avatar';
import IconsPerson from 'ember-ui/components/icons/person';

interface UsersAvatarSignature {
  Element: HTMLElement;
  Args: {
    /** User whose avatar is shown. Falls back to a generic icon if no avatar URL is available. */
    user?: UserModel;
  };
}

const UsersAvatarComponent: TOC<UsersAvatarSignature> = <template>
  <div class="avatar" ...attributes>
    {{#if @user.avatar.url}}
      <img src={{@user.avatar.url}} alt="avatar of {{@user.name}}" />
    {{else}}
      <IconsPerson width="1.75em" height="1.75em" class="text-soft" />
    {{/if}}
  </div>
</template>;

export default UsersAvatarComponent;
