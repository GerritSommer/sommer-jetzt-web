import type { TOC } from '@ember/component/template-only';
import type UserModel from 'ember-ui/models/user';

interface UsersAvatarSignature {
  Element: HTMLElement;
  Args: {
    user?: UserModel;
  };
}

const UsersAvatarComponent: TOC<UsersAvatarSignature> = <template>
  <div class="avatar" ...attributes>
    {{#if @user.avatar.url}}
      <img src={{@user.avatar.url}} alt="avatar of {{@user.name}}" />
    {{else}}
    {{/if}}
  </div>
</template>;

export default UsersAvatarComponent;
