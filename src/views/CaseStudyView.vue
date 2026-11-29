<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { caseStudies } from '../data/caseStudies.js'
import ImageViewer from '../components/ImageViewer.vue'
import TagList from '../components/TagList.vue'

const route = useRoute()
const study = computed(() => caseStudies.find((s) => s.slug === route.params.slug))

// Edit the "Browse in timeline" row here
const browse = [{ label: 'Timeline', to: '/timeline' }]
</script>

<template>
  <article v-if="study" class="study">
    <header class="study-head">
      <p class="study-date">{{ study.date }}</p>
      <h1 class="study-title">{{ study.title }}</h1>
    </header>

    <div class="study-body">
      <div class="study-text">
        <p v-for="(para, i) in [].concat(study.intro)" :key="i" class="study-intro">{{ para }}</p>

        <ul class="study-details">
          <li v-for="(d, i) in study.details" :key="i">
            <template v-if="d.label">{{ d.label }}: </template>
            <RouterLink v-if="d.to" :to="d.to">{{ d.value }}</RouterLink>
            <template v-else>{{ d.value }}</template>
          </li>
        </ul>

        <TagList label="Stories:" :items="study.stories ?? []" variant="accent" />
        <TagList label="Related topics:" :items="study.topics ?? []" variant="soft" />
        <TagList label="Browse in timeline:" :items="browse" variant="grey" />
      </div>

      <ImageViewer class="study-viewer" :images="study.images" />
    </div>
  </article>

  <section v-else class="study-missing">
    <h1>Case study not found</h1>
    <RouterLink to="/">Back to home</RouterLink>
  </section>
</template>

<style scoped>
.study {
  max-width: 84rem;
  margin: 0 auto;
  padding: 2.5rem 3rem 4rem;
}

/* ---------- Title row ---------- */
.study-head {
  max-width: 46rem;
  margin-bottom: 1.75rem;
}

.study-date {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.study-title {
  font-size: clamp(2rem, 3.4vw, 2.75rem);
  line-height: 1.12;
  /* For the exact Guernica look, uncomment these two lines:
  font-family: var(--sans);
  font-weight: 700; */
}

/* ---------- Text beside image ---------- */
.study-body {
  display: grid;
  grid-template-columns: minmax(18rem, 26rem) minmax(0, 1fr);
  align-items: start;
  gap: 3rem;
}

.study-intro {
  margin: 0 0 1.25rem;
  color: #555;
  font-size: 1.05rem;
  line-height: 1.65;
}

.study-details {
  margin: 1.5rem 0 2rem;
  padding: 0;
  list-style: none;
  font-size: 0.8rem;
  line-height: 1.5;
}

.study-details li {
  margin-bottom: 0.75rem;
}

.study-details a {
  color: inherit;
  text-decoration: underline;
}

/* starts level with the first paragraph and follows you down the page */
.study-viewer {
  position: sticky;
  top: 1.5rem;
  justify-self: end;
  width: 100%;
  max-width: 52rem;
}

.study-missing {
  padding: 4rem 1.5rem;
  text-align: center;
}

@media (max-width: 800px) {
  .study {
    padding: 1.5rem 1rem 3rem;
  }

  .study-body {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .study-viewer {
    position: static;
    order: -1;
    max-width: none;
  }
}
</style>