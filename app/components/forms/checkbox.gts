import { guidFor } from '@ember/object/internals';
import Component from '@glimmer/component';
import setProperty from '../../modifiers/set-property';
import or from 'ember-truth-helpers/helpers/or';
import { on } from '@ember/modifier';

interface FormsCheckboxComponentSignature {
  Args: {
    id?: string;
    label?: string;
    isChecked: boolean;
    hideLabel?: boolean;
    indeterminate?: boolean;
    onChange: () => void;
  };
  Blocks: {
    label: [];
  };
}

export default class FormsCheckboxComponent extends Component<FormsCheckboxComponentSignature> {
  <template>
    <input
      id={{this.uniqueId}}
      type="checkbox"
      checked={{@isChecked}}
      {{setProperty indeterminate=(or @indeterminate false)}}
      {{on "change" @onChange}}
    />
    <label for={{this.uniqueId}} class={{if @hideLabel "sr-only"}}>
      {{#if (has-block "label")}}
        {{yield to="label"}}
      {{else}}
        {{@label}}
      {{/if}}
    </label>
  </template>
  get uniqueId() {
    return this.args.id || `forms-checkbox-${guidFor(this)}`;
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Checkbox': typeof FormsCheckboxComponent;
  }
}
