import { LinkTo } from '@ember/routing';
import Component from '@glimmer/component';
import eq from 'ember-truth-helpers/helpers/eq';
type LinkToArgs = {
  /** Name of the destination route. */
  route: string;
  /** Single model or identifier for a dynamic segment. Omit for routes without segments. */
  model?: unknown;
  /** Models or identifiers in route segment order. Takes precedence over `model`. */
  models?: unknown[];
  /** Requested query parameters. Currently not forwarded to `LinkTo`. */
  query?: Record<string, unknown>;
  /** Requested disabled state. Currently not forwarded to `LinkTo`. */
  disabled?: boolean;
  /** Requested active CSS class. Currently not forwarded to `LinkTo`. */
  activeClass?: string;
  /** Requested active-route override. Currently not forwarded to `LinkTo`. */
  'current-when'?: string | boolean;
  /** Requested default click handling. Currently not forwarded to `LinkTo`. */
  preventDefault?: boolean;
  /** Requested replacement of the current history entry. Currently not forwarded to `LinkTo`. */
  replace?: boolean;
  /** Requested tag override. The component currently renders an anchor. */
  tagName?: string;
  /** Visual variant for button styling. */
  variant?: 'primary';
  /** Set to `button` to apply button styling while keeping link behavior. */
  type?: 'button';
};

interface LinkSignature {
  Element: HTMLAnchorElement;
  Args: LinkToArgs;
  Blocks: { default: [] };
}

export default class Link extends Component<LinkSignature> {
  get models() {
    return this.args.models ?? ('model' in this.args ? [this.args.model] : []);
  }

  <template>
    <LinkTo
      @route={{@route}}
      @models={{this.models}}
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
  </template>
}
