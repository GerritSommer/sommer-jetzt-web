import templateOnlyComponent from '@ember/component/template-only';

export type InputType =
  | 'button'
  | 'checkbox'
  | 'color'
  | 'date'
  | 'datetime-local'
  | 'email'
  | 'file'
  | 'hidden'
  | 'image'
  | 'month'
  | 'number'
  | 'password'
  | 'radio'
  | 'range'
  | 'reset'
  | 'search'
  | 'submit'
  | 'tel'
  | 'text'
  | 'time'
  | 'url'
  | 'week';

interface FormsInputSignature {
  Element: HTMLInputElement;
  Args: {
    value: string | number | null;
    type?: InputType;
  };
}

const FormsInput = templateOnlyComponent<FormsInputSignature>();

export default FormsInput;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Input': typeof FormsInput;
  }
}
