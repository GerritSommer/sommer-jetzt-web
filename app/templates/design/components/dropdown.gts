import type { TOC } from '@ember/component/template-only';
import { pageTitle } from 'ember-page-title';
import UiDropdown from 'ember-ui/components/ui/dropdown';

interface DropdownSignature {
  Args: {
    model: unknown;
    controller: unknown;
  };
}

<template>
  {{pageTitle "Dropdown"}}

  <section class="container">
    <h3>
      Dropdown
    </h3>
    <UiDropdown @label="Toggle dropdown">
      <:menu>
        <ul>
          <li>item</li>
          <li>item</li>
          <li>item</li>
          <li>item</li>
        </ul>
      </:menu>
    </UiDropdown>
  </section>
</template> satisfies TOC<DropdownSignature>;
