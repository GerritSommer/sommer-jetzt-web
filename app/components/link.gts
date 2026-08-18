import { LinkTo } from '@ember/routing';
import eq from 'ember-truth-helpers/helpers/eq';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
type LinkToArgs = {
  route: string;
  model?: unknown;
  models?: unknown[];
  query?: Record<string, unknown>;
  disabled?: boolean;
  activeClass?: string;
  'current-when'?: string | boolean;
  preventDefault?: boolean;
  replace?: boolean;
  tagName?: string;
  variant?: 'primary';
  type?: 'button';
};

interface LinkSignature {
  Element: HTMLAnchorElement;
  Args: LinkToArgs;
  Blocks: { default: [] };
}

const Link = <template>
  <LinkTo
    @route={{@route}}
    @model={{@model}}
    class="inline-flex items-center gap-1 rounded-md py-2 px-3 border text-center text-sm transition-all shadow focus:shadow-none active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none
      {{if
        (eq @type 'button')
        (if
          (eq @variant 'primary')
          'bg-gradient-to-tr from-slate-800 to-slate-700 text-white focus:bg-slate-700 active:bg-slate-700 hover:bg-slate-700'
          'bg-gradient-to-tr from-white to-slate-50 text-slate-600 hover:from-slate-50 hover:to-slate-100 focus:from-bg-slate-50 focus:from-bg-slate-100 active:from-slate-50 active:to-slate-100'
        )
      }}"
    ...attributes
  >
    {{yield}}
  </LinkTo>
</template> satisfies TemplateOnlyComponent<LinkSignature>;

export default Link;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Link: typeof Link;
  }
}
