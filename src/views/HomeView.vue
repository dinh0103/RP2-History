<script setup>
import { ref } from 'vue'

const hero = {
  // One image = a still. Several = a slideshow with arrows.
  // focus is the part of the image to keep in view: '50% 30%' = centered, a bit above the middle.
  images: [
    { src: `${import.meta.env.BASE_URL}images/earthspider.png`, alt: 'Triptych print of warriors and a swarm of monsters', focus: '50% 25%' },
    // { src: `${import.meta.env.BASE_URL}images/scribblings.jpg`, alt: 'Caricatures of kabuki actors on a wall', focus: '50% 30%' },
  ],
  question: 'How did government censorship shape visual communication in Edo-period Japanese print design?',
  heading: 'Introduction',
  paragraphs: [
    'In Edo-period Japan, printmakers worked under the eye of the shogunate. Prints were checked before they went on sale, commenting on current politics was forbidden, and at times whole subjects such as kabuki actors and courtesans were banned.',
    'This site asks how those rules shaped what prints looked like. Rather than stop making images, artists turned to disguise: legends that doubled as satire, fake graffiti, birds standing in for courtesans. The four prints below, all by Utagawa Kuniyoshi, each show a different way of saying what could not be said directly.',
  ],
}

const slide = ref(0)
const next = () => (slide.value = (slide.value + 1) % hero.images.length)
const prev = () => (slide.value = (slide.value - 1 + hero.images.length) % hero.images.length)

const sectionTitle = 'Reading the Prints'

const caseStudies = [
  { slug: 'earth-spider', title: 'The Earth Spider Generates Monsters', description: '1843', image: `${import.meta.env.BASE_URL}images/earthspider.png`, zoom: 1.3, focus: '50% 30%' },
  { slug: 'scribblings', title: 'Scribblings on the Storehouse Wall', description: 'c. 1847–1848', image: `${import.meta.env.BASE_URL}images/scribblings.jpg`, zoom: 1, focus: '50% 50%' },
  { slug: 'sparrows', title: 'Village Sparrows: Temporary Shelter in the Nest', description: '1846', image: `${import.meta.env.BASE_URL}images/sparrows.jpg`, zoom: 1.3, focus: '50% 70%' },
  { slug: 'otsu', title: 'The Amazing Phenomenon of Popular Otsu-e Paintings', description: '1847–1852', image: `${import.meta.env.BASE_URL}images/otsu.jpg`, zoom: 1.3, focus: '52% 5%' },
]

const casesSection = ref(null)

function scrollToCases() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  casesSection.value?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <section class="hero">
    <div class="hero-image">
      <img
          :src="hero.images[slide].src"
          :alt="hero.images[slide].alt"
          :style="{ objectPosition: hero.images[slide].focus }"
      />
      <div v-if="hero.images.length > 1" class="hero-controls">
        <button type="button" aria-label="Previous image" @click="prev">&#8592;</button>
        <button type="button" aria-label="Next image" @click="next">&#8594;</button>
      </div>
    </div>

    <div class="hero-text">
      <h1 class="hero-question"><span>{{ hero.question }}</span></h1>
      <h2 class="hero-heading">{{ hero.heading }}</h2>
      <p v-for="(para, i) in hero.paragraphs" :key="i">{{ para }}</p>

      <button class="hero-scroll" type="button" @click="scrollToCases">
        <span>{{ sectionTitle }}</span>
        <span class="hero-scroll-arrow" aria-hidden="true">&#8595;</span>
      </button>
    </div>
  </section>

  <section id="case-studies" ref="casesSection" class="cases">
    <h2 class="cases-heading">Utagawa Kuniyoshi Prints</h2>

    <ul class="cases-grid">
      <li v-for="study in caseStudies" :key="study.slug" class="case">
        <RouterLink :to="`/case-studies/${study.slug}`" class="case-link">
          <div class="case-frame">
            <img
                :src="study.image"
                :alt="study.title"
                loading="lazy"
                :style="{
          objectPosition: study.focus,
          transformOrigin: study.focus,
          transform: `scale(${study.zoom})`,
        }"
            />
          </div>
          <strong>{{ study.title }}</strong>
          <p>{{ study.description }}</p>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* Approximate header height. Raise it if the next section peeks in, lower it if there's a gap. */
.hero,
.cases {
  min-height: calc(100svh - 5rem);
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.hero-image {
  position: relative;
  overflow: hidden;
  background: var(--grey);
}

.hero-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.05);
}

.hero-controls {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  display: flex;
  gap: 0.5rem;
}

.hero-controls button {
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  background: var(--highlight);
  color: var(--ink);
  font-size: 1.1rem;
  cursor: pointer;
}

.hero-text {
  align-self: center;
  max-width: 42rem;
  padding: 2rem 2.5rem 2rem 2rem;
}

.hero-text p {
  margin: 0 0 1rem;
  font-size: 1rem;
  line-height: 1.65;
}

.hero-question {
  margin-bottom: 1.75rem;
  font-size: clamp(1.4rem, 2.4vw, 1.9rem);
  font-style: italic;
  line-height: 1.35;
}

/* highlighter effect that follows each wrapped line */
.hero-question span {
  background: var(--highlight);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  padding: 0 0.2em;
}

.hero-heading {
  margin-bottom: 0.75rem;
  font-size: 1.6rem;
  text-transform: uppercase;
}

.hero-scroll {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1rem;
  padding: 0.6rem 1.1rem;
  border: 1px solid var(--sage);
  background: var(--sage);
  color: var(--ink);
  font: 600 0.9rem var(--sans);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.hero-scroll:hover,
.hero-scroll:focus-visible {
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}

/* the arrow nudges down now and then to hint that there's more below */
.hero-scroll-arrow {
  display: inline-block;
  animation: nudge 2.4s ease-in-out infinite;
}

.hero-scroll:hover .hero-scroll-arrow {
  animation: none;
  transform: translateY(4px);
  transition: transform 0.2s;
}

@keyframes nudge {
  0%, 55%, 100% { transform: translateY(0); }
  30% { transform: translateY(5px); }
}

@media (prefers-reduced-motion: reduce) {
  .hero-scroll-arrow { animation: none; }
}

/* ---------- Case studies ---------- */
.cases {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem 1.5rem 4rem;
  text-align: center;
}

.cases-heading {
  margin-bottom: 2rem;
  font-size: 1.8rem;
  text-transform: uppercase;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
  gap: 2rem;
  width: 100%;
  max-width: 66rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  text-align: left;
}

.case-frame {
  aspect-ratio: 3 / 4;
  margin-bottom: 0.6rem;
  overflow: hidden;
  background: var(--grey);
}

.case-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.case strong {
  display: block;
  font-size: 0.95rem;
}

.case p {
  margin: 0.15rem 0 0;
  font-size: 0.85rem;
  font-weight: 300;
}

.case-link,
.case-link:visited {
  display: block;
  color: inherit;
  text-decoration: none;
}

/* ---------- Small screens ---------- */
@media (max-width: 800px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .hero-image {
    min-height: 14rem;
  }

  .hero-text {
    padding: 1.5rem 1.5rem 4.5rem;
  }

  .cases-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>