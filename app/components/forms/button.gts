import Component from '@glimmer/component';
import or from 'ember-truth-helpers/helpers/or';
import eq from 'ember-truth-helpers/helpers/eq';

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
  <template>
    {{! <button class="rounded-md border border-slate-300 py-2 px-4 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-slate-800 hover:border-slate-800 focus:text-white focus:bg-slate-800 focus:border-slate-800 active:border-slate-800 active:text-white active:bg-slate-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button"> }}
    {{! <button class="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button"> }}
    <button
      type={{or @type "button"}}
      class="inline-flex items-center gap-1 rounded-md py-2 px-3 border text-center text-sm transition-all shadow focus:shadow-none active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none
        {{if
          (eq this.variant 'primary')
          'bg-gradient-to-tr from-slate-800 to-slate-700 text-white focus:bg-slate-700 active:bg-slate-700 hover:bg-slate-700'
          'bg-gradient-to-tr from-white to-slate-50 text-slate-600 hover:from-slate-50 hover:to-slate-100 focus:from-bg-slate-50 focus:from-bg-slate-100 active:from-slate-50 active:to-slate-100'
        }}"
      ...attributes
    >
      {{yield}}
    </button>
  </template>
  get variant() {
    return this.args.variant || 'primary';
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Button': typeof FormsButtonComponent;
  }
}
