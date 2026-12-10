import { uniqueId } from '@ember/helper';
import { on } from '@ember/modifier';
import Component from '@glimmer/component';
import { cached } from '@glimmer/tracking';

export interface FormsRadioButtonSignature {
  Args: {
    /** Value supplied for this radio option. */
    value?: string | number | boolean;
    /** Whether this option is checked. Defaults to false. */
    isSelected?: boolean;
  };
  // Any blocks yielded by the component
  Blocks: {
    default: [];
  };
  // The element to which `...attributes` is applied in the component template
  Element: HTMLInputElement;
}

export default class FormsRadioButton extends Component<FormsRadioButtonSignature> {
  @cached get id() {
    return `radio-button-${uniqueId()}`;
  }

  get isChecked() {
    return !!this.args.isSelected;
  }

  <template>
    <div>
      <input
        id={{this.id}}
        type="radio"
        value={{or @value ""}}
        checked={{this.isChecked}}
        {{!-- checked={{eq this.picked "blue"}} --}}
        {{!-- {{on "change" this.handleChange}} --}}
        ...attributes
      />
      <label for={{this.id}}>
        {{yield}}
      </label>
    </div>
  </template>
}
