import templateOnlyComponent from '@ember/component/template-only';

interface FormsInputSignature {
  Element: HTMLDivElement;
  Args: { value: string | number | null };
}

const FormsInput = templateOnlyComponent<FormsInputSignature>();

export default FormsInput;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Input': typeof FormsInput;
  }
}
