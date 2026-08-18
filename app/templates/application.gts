import pageTitle from 'ember-page-title/helpers/page-title';
import TopNavigation from '../components/top-navigation';
import BasicDropdownWormhole from 'ember-basic-dropdown/components/basic-dropdown-wormhole';
<template>
  {{pageTitle "sommer.jetzt"}}
  <TopNavigation />
  aaa
  {{! <hr class="divider mx-3"> }}

  {{outlet}}
  <BasicDropdownWormhole />
</template>
