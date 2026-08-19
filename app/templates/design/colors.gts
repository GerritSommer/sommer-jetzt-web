import pageTitle from 'ember-page-title/helpers/page-title';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';

<template>
  {{pageTitle "Colors"}}

  <main>
    <div class="color-cards">
      {{#each @controller.colors as |color|}}
        <div class="color-card">
          <span title={{color.name}}>{{color.name}}</span>
          <span>#{{color.value}}</span>
          <button
            type="button"
            class="color-block bg-{{color.class}}"
            {{on "click" (fn @controller.copyToClipboard color.class)}}
          >
            <span class="sr-only">Copy hex code for
              {{color.name}}
              to clipboard</span>
          </button>
        </div>
      {{/each}}
    </div>
  </main>
</template>
