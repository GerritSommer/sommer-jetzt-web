import type { TOC } from '@ember/component/template-only';
import { pageTitle } from 'ember-page-title';
import UiDropdown from 'ember-ui/components/ui/dropdown';
import DropdownMenu from 'ember-ui/components/dropdown/menu';
import IconsKebab from 'ember-ui/components/icons/kebab';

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
      <:menu as |popoverId|>
        <ul>
          <li>item</li>
          <li>item</li>
          <li>item</li>
          <li>item</li>
        </ul>
        <button
          type="button"
          popovertarget={{popoverId}}
          popovertargetaction="hide"
        >
          Close
        </button>
      </:menu>
    </UiDropdown>

    <DropdownMenu @label="More actions" class="is-text">
      <:label><IconsKebab /></:label>
      <:menu>
        <ul>
          <li><button type="button" class="dropdown-button">Edit</button></li>
          <li><button
              type="button"
              class="dropdown-button"
            >Duplicate</button></li>
        </ul>
      </:menu>
    </DropdownMenu>
  </section>
</template> satisfies TOC<DropdownSignature>;
