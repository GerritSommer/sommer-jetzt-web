import Component from '@glimmer/component';
import OrHelper from 'ember-truth-helpers/helpers/or';

export interface UiButtonSignature {
  Args: {
    /** Value passed to the native button type. Defaults to `button`. */
    type?: 'button' | 'password' | 'submit' | 'search';
  };
  // Any blocks yielded by the component
  Blocks: {
    default: [];
  };
  // The element to which `...attributes` is applied in the component template
  Element: HTMLButtonElement;
}

export default class UiButton extends Component<UiButtonSignature> {
  la = 'xxx';

  <template>
    <button type={{OrHelper @type "button"}} class="button" ...attributes>
      {{yield}}
    </button>
  </template>
}
