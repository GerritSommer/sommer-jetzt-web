<template>
  {{!-- <ul class="flex gap-3 px-10 py-2 text-sm">
  <li class="-mb-px">
    <LinkTo
      @route="auth.users"
      class="inline-block"
      @activeClass="font-bold"
      {{! @activeClass="border-b border-b-gray-800" }}
    >
      Users
    </LinkTo>
  </li>
  <li class="-mb-px">
    <LinkTo
      @route="auth.blog-posts"
      class="inline-block"
      @activeClass="font-bold"
      {{! @activeClass="border-b border-b-gray-800" }}
    >
      Manage Blog
    </LinkTo>
  </li>
  <li class="-mb-px">
    <LinkTo
      @route="auth.pocket"
      class="inline-block"
      @activeClass="font-bold"
      {{! @activeClass="border-b border-b-gray-800" }}
    >
      Pocket
    </LinkTo>
  </li>
</ul> --}}
  {{outlet}}
</template>
