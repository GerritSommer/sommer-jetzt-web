import Component from '@glimmer/component';
import OrHelper from 'ember-truth-helpers/helpers/or';

export interface UiButtonSignature {
  // The arguments accepted by the component
  Args: {
    type?: 'button' | 'password' | 'submit' | 'search';
  };
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: HTMLButtonElement;
}

export default class UiButton extends Component<UiButtonSignature> {
  la = 'xxx';

  <template>
    <button type={{OrHelper @type "button"}} class="ui-button" ...attributes>
      {{yield}}
    </button>
  </template>
}
