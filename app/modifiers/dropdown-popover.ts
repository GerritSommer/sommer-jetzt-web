import Modifier from 'ember-modifier';
import type { ModifierArgs } from 'ember-modifier';
import { registerDestructor } from '@ember/destroyable';
import type DropdownContext from 'ember-ui/components/dropdown/context';

type DropdownPopoverSignature = {
  Args: {
    Positional: [DropdownContext];
  };
};

export default class DropdownPopoverModifier extends Modifier<DropdownPopoverSignature> {
  #context?: DropdownContext;
  #element?: HTMLElement;

  constructor(owner: unknown, args: ModifierArgs) {
    super(owner, args);
    registerDestructor(this, () => this.#teardown());
  }

  modify(element: HTMLElement, [context]: [DropdownContext]) {
    if (!context) {
      return;
    }

    if (this.#context !== context || this.#element !== element) {
      this.#teardown();
      this.#context = context;
      this.#element = element;
      context.registerPopover(element);
    }
  }

  #teardown() {
    if (this.#context) {
      this.#context.unregisterPopover();
    }
    this.#context = undefined;
    this.#element = undefined;
  }
}
