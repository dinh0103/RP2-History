<script setup>
import { ref, onMounted } from 'vue'

const events = [
  { year: '1603', title: 'Event', text: 'Little description of what happened at this time' },
  { year: '1765', title: 'Event', text: 'Little description of what happened at this time' },
  { year: '1841', title: 'Event', text: 'Little description of what happened at this time' },
  { year: '1842', title: 'Event', text: 'Little description of what happened at this time' },
  { year: '1843', title: 'Event', text: 'Little description of what happened at this time', image: `${import.meta.env.BASE_URL}images/timeline-1.jpg`, side: 'top' },
  { year: '1843–1844', title: 'Event', text: 'Little description of what happened at this time', image: `${import.meta.env.BASE_URL}images/timeline-2.jpg`, side: 'bottom' },
  { year: '1853', title: 'Event', text: 'Little description of what happened at this time' },
  { year: '1868', title: 'Event', text: 'Little description of what happened at this time' },
]

const scroller = ref(null)
const thumbWidth = ref(25)
const thumbLeft = ref(0)

function update() {
  const el = scroller.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  thumbWidth.value = (el.clientWidth / el.scrollWidth) * 100
  thumbLeft.value = max > 0 ? (el.scrollLeft / max) * (100 - thumbWidth.value) : 0
}

function jump(e) {
  const el = scroller.value
  const rect = e.currentTarget.getBoundingClientRect()
  const ratio = (e.clientX - rect.left) / rect.width
  el.scrollTo({ left: ratio * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
</script>

<template>
  <section class="timeline">
    <h1>Timeline</h1>

    <div ref="scroller" class="scroller" tabindex="0" aria-label="Timeline events" @scroll="update">
      <ol class="track">
        <li v-for="(e, i) in events" :key="i" class="event">
          <div class="slot">
            <img v-if="e.image && e.side === 'top'" :src="e.image" alt="" class="bubble" />
          </div>
          <div class="year">{{ e.year }}</div>
          <div class="dot-row"><span class="dot"></span></div>
          <h2>{{ e.title }}</h2>
          <p>{{ e.text }}</p>
          <div class="slot">
            <img v-if="e.image && e.side === 'bottom'" :src="e.image" alt="" class="bubble" />
          </div>
        </li>
      </ol>
    </div>

    <div class="bar" @click="jump" aria-hidden="true">
      <span class="thumb" :style="{ width: thumbWidth + '%', left: thumbLeft + '%' }"></span>
    </div>
  </section>
</template>

<style scoped>
.timeline { padding: 1.5rem 0 3rem; }
h1 { text-align: center; font-size: clamp(2rem, 5vw, 3rem); text-transform: uppercase; margin-bottom: 1rem; }

.scroller { overflow-x: auto; scrollbar-width: none; padding: 0 2rem; }
.scroller::-webkit-scrollbar { display: none; }
.track { list-style: none; margin: 0; padding: 0; display: flex; width: max-content; }

.event { width: 10rem; text-align: center; padding: 0 0.5rem; }
.slot { height: 7rem; display: flex; align-items: center; justify-content: center; }
.bubble { width: 5.5rem; height: 5.5rem; border-radius: 50%; object-fit: cover; }
.year { font-family: var(--serif); font-size: 1.35rem; }

.dot-row { position: relative; height: 2.75rem; display: flex; align-items: center; justify-content: center; }
.dot-row::before { content: ''; position: absolute; left: -0.5rem; right: -0.5rem; top: 50%; height: 1px; background: #555; }
.dot { position: relative; width: 2.75rem; height: 2.75rem; border-radius: 50%; background: #666; }

.event h2 { font-size: 1.4rem; margin-top: 0.5rem; }
.event p { font-size: 0.7rem; margin: 0.1rem 0 0; }

.bar { position: relative; height: 0.6rem; background: #ddd; margin: 2rem auto 0; max-width: 42rem; cursor: pointer; }
.thumb { position: absolute; top: 0; bottom: 0; background: #666; }
</style>