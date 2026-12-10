import type { TOC } from '@ember/component/template-only';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import { pageTitle } from 'ember-page-title';
import type DesignComponentsNotificationsController from '../../../controllers/design/components/notifications';

interface NotificationsSignature {
  Args: {
    model: unknown;
    controller: DesignComponentsNotificationsController;
  };
}

<template>
  {{pageTitle "Notifications"}}

  <div class="flex gap-2">

    <button
      type="button"
      class="button"
      {{on "click" (fn @controller.addNotification "error" "some error")}}
    >
      Error notification
    </button>

    <button
      type="button"
      class="button"
      {{on "click" (fn @controller.addNotification "warning" "warning error")}}
    >
      Warning notification
    </button>

    <button
      type="button"
      class="button"
      {{on "click" (fn @controller.addNotification "info" "some info")}}
    >
      Info notification
    </button>
  </div>
</template> satisfies TOC<NotificationsSignature>;
