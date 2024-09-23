import templateOnlyComponent from '@ember/component/template-only';
import Component from '@glimmer/component';

export type ButtonType = 'button' | 'submit' | 'reset';
export type ButtonVariant = 'primary' | 'secondary';

interface FormsButtonComponentSignature {
  Element: HTMLButtonElement;
  Args: {
    type?: ButtonType;
    variant?: ButtonVariant;
  };
  Blocks: {
    default: [];
  };
}

export default class FormsButtonComponent extends Component<FormsButtonComponentSignature> {
  get variant() {
    return this.args.variant || 'primary';
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Button': typeof FormsButtonComponent;
  }
}
