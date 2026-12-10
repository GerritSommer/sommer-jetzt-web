import pageTitle from 'ember-page-title/helpers/page-title';
import TopNavigation from '../components/top-navigation';
import Notifications from '../components/notifications';

<template>
  {{pageTitle "sommer.jetzt"}}
  <TopNavigation />

  {{outlet}}
  <Notifications />
</template>
