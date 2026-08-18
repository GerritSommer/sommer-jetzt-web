import { Input } from '@ember/component';
import or from 'ember-truth-helpers/helpers/or';
import type { TemplateOnlyComponent } from '@ember/component/template-only';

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

const FormsInput = <template>
  <Input
    class="bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-200 hover:border-slate-200 shadow-sm focus:shadow"
    @type={{or @type "text"}}
    @value={{@value}}
    ...attributes
    {{! class="mt-1 block w-full rounded-md bg-gray-100 border-transparent focus:border-gray-500 focus:bg-white focus:ring-0" }}
  />
</template> satisfies TemplateOnlyComponent<FormsInputSignature>;

export default FormsInput;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Forms::Input': typeof FormsInput;
  }
}
