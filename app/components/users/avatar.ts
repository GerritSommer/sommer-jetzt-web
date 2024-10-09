import Component from '@glimmer/component';
import type UserModel from 'ember-ui/models/user';

interface UsersAvatarSignature {
  Element: HTMLElement;
  Args: {
    user?: UserModel;
  };
}

export default class UsersAvatarComponent extends Component<UsersAvatarSignature> {}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Users::Avatar': typeof UsersAvatarComponent;
  }
}
