import templateOnlyComponent from '@ember/component/template-only';

/**
 * @todo make this type require EITHER route OR query
 */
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

const Link = templateOnlyComponent<LinkSignature>();

export default Link;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Link: typeof Link;
  }
}
