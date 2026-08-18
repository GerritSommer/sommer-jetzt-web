import pageTitle from 'ember-page-title/helpers/page-title';
<template>
  {{pageTitle "User"}}
  <aside
    class="min-h-[75%] left-2 right-2 absolute bottom-0 bg-gray-50 border-t border-l border-r border-gray-300 shadow-lg rounded-tl-lg rounded-tr-lg py-8 px-6"
  >
    {{outlet}}
  </aside>
</template>
