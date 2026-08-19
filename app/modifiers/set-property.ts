import { modifier } from 'ember-modifier';

interface SetPropertyModifierSignature {
  Element: Element;
  Args: {
    Positional: [];
    Named: Record<string, unknown>;
  };
}

const setProperty = modifier<SetPropertyModifierSignature>(
  function setProperty(element, _positional, named) {
    const writableElement = element as Element & Record<string, unknown>;

    for (const key in named) {
      writableElement[key] = named[key];
    }
  },
);

export default setProperty;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'set-property': typeof setProperty;
  }
}
