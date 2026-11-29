<script setup>
const siteName = 'Beyond the Image'
const links = [
  { to: '/history', label: 'History' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/sources', label: 'Sources' }, // no page yet
]
</script>

<template>
  <header class="header">
    <RouterLink to="/" class="logo">{{ siteName }}</RouterLink>
    <nav aria-label="Main">
      <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">
        {{ l.label }}
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  padding: 0.9rem 0.25rem;
  font-family: var(--serif);
}
.logo {
  font-size: 1.5rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
  text-decoration: none;
}
nav {
  display: flex;
  gap: 1.75rem;
}

.nav-link {
  font-size: 1.2rem;
  color: var(--ink);
  text-decoration: none;
  text-underline-offset: 6px;
  text-decoration-thickness: 1px;
}

.nav-link:hover,
.nav-link.router-link-active {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .logo { font-size: 1.15rem; }
  .nav-link { font-size: 1rem; }
  nav { gap: 1.1rem; }
}
</style>