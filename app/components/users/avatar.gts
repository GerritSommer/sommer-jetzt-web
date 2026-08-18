import type { TOC } from '@ember/component/template-only';
import type UserModel from 'ember-ui/models/user';

interface UsersAvatarSignature {
  Element: HTMLElement;
  Args: {
    user?: UserModel;
  };
}

const UsersAvatarComponent = <template>
  <div class="avatar" ...attributes>
    {{#if @user.avatar.url}}
      <img src={{@user.avatar.url}} alt="avatar of {{@user.name}}" />
    {{else}}
    {{/if}}
  </div>
</template> satisfies TOC<UsersAvatarSignature>;

export default UsersAvatarComponent;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Users::Avatar': typeof UsersAvatarComponent;
  }
}
