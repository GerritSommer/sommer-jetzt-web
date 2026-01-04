import Modifier from 'ember-modifier';
import type { ModifierArgs } from 'ember-modifier';
import { registerDestructor } from '@ember/destroyable';
import type DropdownContext from 'ember-ui/components/dropdown/context';

type DropdownTriggerSignature = {
  Args: {
    Positional: [DropdownContext];
  };
};

export default class DropdownTriggerModifier extends Modifier<DropdownTriggerSignature> {
  #element?: HTMLElement;
  #context?: DropdownContext;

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
      context.registerTrigger(element);
    }
  }

  #teardown() {
    if (this.#element && this.#context) {
      this.#context.unregisterTrigger(this.#element);
    }
    this.#element = undefined;
    this.#context = undefined;
  }
}
