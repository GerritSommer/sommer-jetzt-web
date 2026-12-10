import { pageTitle } from 'ember-page-title';

import type { TOC } from '@ember/component/template-only';
import type DesignComponentsButtonsController from '../../../controllers/design/components/buttons';
import FormsRadioButton from 'ember-ui/components/forms/radio-button';
import { on } from '@ember/modifier/on';

interface ButtonsSignature {
  Args: {
    model: unknown;
    controller: DesignComponentsButtonsController;
  };
}

<template>
  {{pageTitle "Buttons"}}

  <section class="flex flex-column gap-4" aria-labelledby="buttons-heading">
    <h3 id="buttons-heading">Raised buttons</h3>
    <p>Switch the app theme to preview the light and dark finishes.</p>
    <div class="flex gap-4 my-4">
      <button
        type="button"
        class="button
          {{if @controller.isDisabled 'is-disabled'}}
          {{if @controller.isLoading 'is-loading'}}
          "
        disabled={{@controller.isDisabled}}
      >
        normal button
      </button>
      <button
        type="button"
        class="button
          {{if @controller.isDisabled 'is-disabled'}}
          {{if @controller.isLoading 'is-loading'}}
          is-raised"
      >
        raised button
      </button>
      <button
        type="button"
        class="button
          {{if @controller.isDisabled 'is-disabled'}}
          {{if @controller.isLoading 'is-loading'}}
          is-transparent"
      >
        transparent button
      </button>
      <button
        type="button"
        class="button
          {{if @controller.isDisabled 'is-disabled'}}
          {{if @controller.isLoading 'is-loading'}}
          is-pill"
      >
        pill button
      </button>
    </div>

    <div class="flex gap-2">
      <FormsRadioButton
        @value="disabled"
        @isSelected={{@controller.isCleared}}
        {{on "change" @controller.clear}}
      >
        None
      </FormsRadioButton>
      <FormsRadioButton
        @value="disabled"
        @isSelected={{@controller.isDisabled}}
        {{on "change" @controller.setDisabled}}
      >
        Disabled
      </FormsRadioButton>
      <FormsRadioButton
        @value="loading"
        @isSelected={{@controller.isLoading}}
        {{on "change" @controller.setLoading}}
      >
        Loading
      </FormsRadioButton>
    </div>
  </section>
</template> satisfies TOC<ButtonsSignature>;
