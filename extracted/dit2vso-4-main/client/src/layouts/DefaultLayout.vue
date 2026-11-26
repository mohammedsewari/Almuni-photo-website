<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-dvh bg-slate-50">
    <header class="bg-teal-700 shadow-sm">
      <nav class="mx-auto flex h-14 max-w-5xl items-center gap-1 px-4">
        <RouterLink
          to="/"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-teal-100 transition hover:bg-teal-600 hover:text-white"
          exact-active-class="bg-teal-800 text-white"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/examples"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-teal-100 transition hover:bg-teal-600 hover:text-white"
          active-class="bg-teal-800 text-white"
        >
          Examples
        </RouterLink>

        <RouterLink 
        to="/events"
        class="rounded-md px-3 py-1.5 text-sm font-medium text-teal-100 transition hover:bg-teal-600 hover:text-white"
          active-class="bg-teal-800 text-white
        ">
        Events
        </RouterLink>

        <RouterLink
          to="/test"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-teal-100 transition hover:bg-teal-600 hover:text-white"
          active-class="bg-teal-800 text-white"
        >
          Not existing page
        </RouterLink>
      </nav>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>
