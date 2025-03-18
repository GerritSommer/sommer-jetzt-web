import { guidFor } from '@ember/object/internals';
import Component from '@glimmer/component';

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
  get uniqueId() {
    return this.args.id || `forms-checkbox-${guidFor(this)}`;
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Checkbox': typeof FormsCheckboxComponent;
  }
}
