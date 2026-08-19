import pageTitle from 'ember-page-title/helpers/page-title';
import { on } from '@ember/modifier';

<template>
  {{pageTitle "Pocket"}}
  {{outlet}}
  <div class="m-6">
    <button
      type="button"
      class="mb-4 rounded border border-gray-400 px-2 py-1 bg-gray-50"
      {{on "click" @controller.authenticate}}
    >
      Authenticate
    </button>
    <button
      type="button"
      class="mb-4 rounded border border-gray-400 px-2 py-1 bg-gray-50"
      {{on "click" @controller.authorize}}
    >
      Authorize
    </button>
  </div>
</template>
