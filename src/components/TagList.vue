<script setup>
defineProps({
  label: { type: String, required: true },
  items: { type: Array, required: true }, // ['Text'] or [{ label: 'Text', to: '/timeline' }]
  variant: { type: String, default: 'soft' }, // 'accent' | 'soft' | 'grey'
})

const textOf = (item) => (typeof item === 'string' ? item : item.label)
</script>

<template>
  <section v-if="items.length" class="tags">
    <h2 class="tags-label">{{ label }}</h2>
    <ul :class="['tags-list', `tags-${variant}`]">
      <li v-for="item in items" :key="textOf(item)">
        <RouterLink v-if="item.to" :to="item.to">{{ item.label }}</RouterLink>
        <a
            v-else-if="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="external"
        >
          {{ item.label }}
        </a>
        <span v-else>{{ item }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.tags {
  margin-bottom: 1.25rem;
}

.tags-label {
  margin-bottom: 0.5rem;
  font: 400 0.8rem var(--sans);
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.8rem;
}

.tags-list li > * {
  display: block;
  padding: 0.5rem 0.65rem;
  color: var(--ink);
  text-decoration: none;
}

.tags-accent li > * { background: var(--highlight); }
.tags-soft li > * { background: #fbf3d2; }
.tags-grey li > * { background: #dcdcdc; }

.tags-list a:hover {
  text-decoration: underline;
}

.external::after {
  content: ' \2197';
  font-size: 0.75em;
}
</style>