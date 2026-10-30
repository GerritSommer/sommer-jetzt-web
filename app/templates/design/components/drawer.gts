import type { TOC } from '@ember/component/template-only';
import { pageTitle } from 'ember-page-title';
import UiDrawer from 'ember-ui/components/ui/drawer';

interface DrawerSignature {
  Args: {
    model: unknown;
    controller: unknown;
  };
}

<template>
  {{pageTitle "Drawer"}}

  <section class="container">
    <h3>
      Drawer
    </h3>
    <UiDrawer>
      my content
    </UiDrawer>
  </section>
</template> satisfies TOC<DrawerSignature>;
