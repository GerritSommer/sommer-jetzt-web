import pageTitle from 'ember-page-title/helpers/page-title';
import TopNavigation from '../components/top-navigation';

<template>
  {{pageTitle "sommer.jetzt"}}
  <TopNavigation />
  {{! <hr class="divider mx-3"> }}

  {{outlet}}
</template>
