<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

// Add, remove or reorder events here.
// year: label on the line. title: shown on the line and in the panel.
// detail: the paragraph in the panel.
// Optional: image, alt, focus (which part of the image stays in the circle),
// and slug (links to that case study).
const events = [
  {
    year: '1603',
    title: 'Edo period begins',
    detail: 'The Tokugawa shogunate begins ruling from Edo, now Tokyo. Over the following centuries the city grows into a market for printed books and pictures.',
  },
  {
    year: '1765',
    title: 'Color prints',
    detail: 'Suzuki Harunobu designs picture calendars for a circle of wealthy patrons, and printing with several color blocks gives rise to nishiki-e, the “brocade pictures” that define later ukiyo-e.',
  },
  {
    year: '1790',
    title: 'Kansei reforms',
    detail: 'Single-sheet prints must now carry the names of the artist and publisher and a round seal reading kiwame, “examined”, showing they passed inspection.',
  },
  {
    year: '1800',
    title: 'Large heads banned',
    detail: 'Bust portraits (ōkubi-e), a style closely tied to Utamaro, are forbidden. The ban is lifted about eight years later.',
  },
  {
    year: '1841',
    title: 'Tenpō Reforms begin',
    detail: 'Mizuno Tadakuni takes over political power and begins the Tenpō Reforms. The self-regulating publishers’ guilds are abolished.',
  },
  {
    year: '1842',
    title: 'The ban',
    detail: 'The government bans prints of beauties, courtesans and actors, and a new system of closer censorship follows in 1842–43. The Hiroshige print shown, from about 1839–42, is a view of the Yoshiwara, the kind of subject the ban targeted.',
    image: img('history-4.jpg'),
    alt: 'Courtesans with parasols walking under cherry trees along the main street of the Yoshiwara',
    focus: '50% 50%',
  },
  {
    year: '1843',
    title: 'The Earth Spider',
    detail: 'The reforms end this year, when Mizuno Tadakuni is dismissed from office. Kuniyoshi’s triptych retells a legend of a sleeping warrior tormented by demons, and viewers read it as a riddle about the shogun and the reforms. The publisher reportedly tried to recall it. One reference notes that censorship of prints was tightened further from this year on.',
    image: img('earthspider.png'),
    alt: 'Triptych print of warriors and a swarm of monsters',
    focus: '50% 30%',
    slug: 'earth-spider',
  },
  {
    year: '1845',
    title: 'Yoshiwara fire',
    detail: 'A fire destroys the Yoshiwara pleasure quarter in late 1845. Its brothels reopen in temporary premises around Edo.',
  },
  {
    year: '1846',
    title: 'Village Sparrows',
    detail: 'Sparrows stand in for courtesans and customers in a scene that advertises the temporary brothels, showing a banned subject without drawing people.',
    image: img('sparrows.jpg'),
    alt: 'Sparrows dressed as courtesans seated behind a lattice while sparrow customers look in',
    focus: '50% 60%',
    slug: 'sparrows',
  },
  {
    year: 'c. 1847–48',
    title: 'Scribblings',
    detail: 'Kuniyoshi covers a wall with what looks like graffiti: caricatures of kabuki actors that sidestep the restrictions on actor prints.',
    image: img('scribblings.jpg'),
    alt: 'Wall of loosely sketched caricatures of kabuki actors',
    focus: '50% 35%',
    slug: 'scribblings',
  },
  {
    year: '1847–52',
    title: 'Ōtsu-e print',
    detail: 'Folk-painting figures step out of their paintings, and the warrior-monk Benkei wears kabuki makeup, a detail one museum reads as a jab at the censors.',
    image: img('otsu.jpg'),
    alt: 'Colorful folk-painting figures stepping out of their paintings',
    focus: '50% 20%',
    slug: 'otsu',
  },
  {
    year: '1868',
    title: 'Edo period ends',
    detail: 'The Tokugawa shogunate falls, and the Edo period ends.',
  },
]

const current = ref(0)
const active = computed(() => events[current.value])

// the big faded number behind the panel (first four digits of the year label)
const bigYear = computed(() => active.value.year.match(/\d{4}/)?.[0] ?? active.value.year)

function go(i) {
  current.value = Math.min(Math.max(i, 0), events.length - 1)
}

// keep the selected event centered in the scrolling line
const scroller = ref(null)
const stopEls = []

function centerActive() {
  const btn = stopEls[current.value]
  const box = scroller.value
  if (!btn || !box) return
  const li = btn.parentElement
  const left = li.offsetLeft - (box.clientWidth - li.offsetWidth) / 2
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  box.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
}

watch(current, () => nextTick(centerActive))

function onKey(e) {
  if (e.key === 'ArrowRight') go(current.value + 1)
  if (e.key === 'ArrowLeft') go(current.value - 1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section class="timeline">
    <h1>Timeline</h1>

    <!-- overview line: click any event -->
    <div ref="scroller" class="scroller">
      <ol class="track">
        <li v-for="(e, i) in events" :key="i" class="stop">
          <button
              :ref="(el) => (stopEls[i] = el)"
              type="button"
              class="stop-btn"
              :class="{ active: i === current }"
              :aria-current="i === current ? 'step' : undefined"
              @click="go(i)"
          >
            <span class="stop-year">{{ e.year }}</span>
            <span class="stop-dotwrap"><span class="stop-dot"></span></span>
            <span class="stop-title">{{ e.title }}</span>
          </button>
        </li>
      </ol>
    </div>

    <!-- the selected event -->
    <div class="panel" aria-live="polite">
      <Transition name="swap" mode="out-in">
        <div :key="current" class="panel-inner">
          <span class="bigyear" aria-hidden="true">{{ bigYear }}</span>

          <div class="panel-text">
            <span class="pill">{{ active.year }}</span>
            <h2>{{ active.title }}</h2>
            <p>{{ active.detail }}</p>
            <RouterLink v-if="active.slug" :to="`/case-studies/${active.slug}`" class="panel-link">
              Read the case study
            </RouterLink>
          </div>

          <img
              v-if="active.image"
              class="panel-img"
              :src="active.image"
              :alt="active.alt ?? ''"
              :style="{ objectPosition: active.focus ?? '50% 50%' }"
          />
        </div>
      </Transition>
    </div>

    <!-- arrows and progress dashes -->
    <div class="controls">
      <button
          type="button"
          class="arrow"
          aria-label="Previous event"
          :disabled="current === 0"
          @click="go(current - 1)"
      >
        &#8592;
      </button>

      <div class="dashes">
        <button
            v-for="(e, i) in events"
            :key="i"
            type="button"
            class="dash"
            :class="{ active: i === current }"
            :aria-label="`${e.year}: ${e.title}`"
            @click="go(i)"
        ></button>
      </div>

      <button
          type="button"
          class="arrow"
          aria-label="Next event"
          :disabled="current === events.length - 1"
          @click="go(current + 1)"
      >
        &#8594;
      </button>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  padding: 2rem 0 3.5rem;
}

h1 {
  margin-bottom: 1.5rem;
  font-size: clamp(2rem, 5vw, 3rem);
  text-align: center;
  text-transform: uppercase;
}

/* ---------- The line of events ---------- */
.scroller {
  overflow-x: auto;
  padding-bottom: 0.25rem;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* old Edge */
}

.scroller::-webkit-scrollbar {
  display: none; /* Chrome, Safari, newer Edge */
}

.track {
  position: relative;
  display: flex;
  width: max-content;
  margin: 0;
  padding: 0 2rem;
  list-style: none;
}

.stop {
  width: 9.5rem;
}

.stop-btn {
  display: block;
  width: 100%;
  padding: 0.25rem 0 0.5rem;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  text-align: center;
  cursor: pointer;
}

.stop-year {
  display: block;
  padding: 0 0.4rem;
  font-family: var(--serif);
  font-size: 1.3rem;
}

/* each cell draws its own piece of the line so it stays continuous */
.stop-dotwrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 3rem;
}

.stop-dotwrap::before {
  content: '';
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 1px;
  background: #555;
}

.stop-dot {
  position: relative;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: #8a8a8a;
  transition: transform 0.2s, background-color 0.2s, box-shadow 0.2s;
}

.stop-btn:hover .stop-dot {
  background: #555;
  transform: scale(1.2);
}

.stop-btn.active .stop-dot {
  background: var(--ink);
  box-shadow: 0 0 0 5px var(--sage);
  transform: scale(1.45);
}

.stop-title {
  display: block;
  padding: 0 0.4rem;
  color: #444;
  font-size: 0.95rem;
  line-height: 1.3;
}

.stop-btn.active .stop-title {
  color: var(--ink);
  font-weight: 600;
}

/* ---------- The selected event ---------- */
.panel {
  position: relative;
  max-width: 72rem;
  margin: 1.5rem auto 0;
  background: #f5f3ee;
  overflow: hidden;
}

.panel-inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 2rem;
  min-height: 28rem;
  padding: 2.5rem 3rem;
}

/* the big faded year behind everything */
.bigyear {
  position: absolute;
  top: 50%;
  right: 1.5rem;
  transform: translateY(-50%);
  color: rgba(0, 0, 0, 0.06);
  font-family: var(--serif);
  font-size: clamp(8rem, 22vw, 20rem);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.panel-text,
.panel-img {
  position: relative;
}

.pill {
  display: inline-block;
  padding: 0.2rem 0.85rem;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font: 600 0.85rem var(--sans);
}

.panel-text h2 {
  margin: 0.85rem 0;
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  line-height: 1.15;
}

.panel-text p {
  max-width: 32rem;
  margin: 0 0 1.25rem;
  font-size: 1rem;
  line-height: 1.65;
}

.panel-link {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: var(--sage);
  color: var(--ink);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.panel-link:hover {
  filter: brightness(0.92);
}

/* big round print; to use a rounded rectangle instead, change 50% to 1rem and remove aspect-ratio */
.panel-img {
  justify-self: center;
  width: min(100%, 24rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--grey);
  box-shadow: 0 0.75rem 2rem rgba(0, 0, 0, 0.18);
  object-fit: cover;
}

/* fade between events */
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.swap-leave-to {
  opacity: 0;
}

/* ---------- Arrows and dashes ---------- */
.controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.arrow {
  width: 2.9rem;
  height: 2.9rem;
  border: 1px solid var(--ink);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  font-size: 1.25rem;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.arrow:hover:not(:disabled) {
  background: var(--ink);
  color: #fff;
}

.arrow:disabled {
  opacity: 0.3;
  cursor: default;
}

.dashes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  max-width: 28rem;
}

.dash {
  width: 1.5rem;
  height: 1.2rem;
  padding: 0.45rem 0;
  border: 0;
  background: #bbb;
  background-clip: content-box;
  cursor: pointer;
  transition: background-color 0.2s;
}

.dash:hover {
  background-color: #777;
}

.dash.active {
  background-color: var(--ink);
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-active,
  .swap-leave-active,
  .stop-dot,
  .arrow,
  .dash {
    transition: none;
  }
}

@media (max-width: 800px) {
  .panel-inner {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 1.75rem 1.5rem;
  }

  .panel-img {
    width: min(100%, 18rem);
  }

  .bigyear {
    top: 1rem;
    right: 1rem;
    transform: none;
    font-size: 7rem;
  }

  .controls {
    gap: 0.75rem;
  }
}
</style>