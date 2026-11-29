<script setup>
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="frame">
    <AppHeader />
    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.frame {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding: 0 1rem 1rem; /* the bottom padding keeps content clear of the fixed bar */
  background: var(--sage);
}

.page {
  flex: 1;
  background: #fff;
}

/* green bar that stays at the bottom of the window while you scroll */
.frame::after {
  content: '';
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  height: 1rem;
  background: var(--sage);
  pointer-events: none;
}
</style>