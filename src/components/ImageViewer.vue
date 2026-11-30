
<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  images: { type: Array, required: true },
})

const current = ref(0)
const lightbox = ref(null)
const zoom = ref(1)

const position = ref({ x: 0, y: 0 })
const dragging = ref(false)

let start = { x: 0, y: 0 }
let initialPosition = { x: 0, y: 0 }

watch(() => props.images, () => {
  current.value = 0
  resetZoom()
})

function openLightbox() {
  resetZoom()
  lightbox.value?.showModal()
}

function zoomIn() {
  zoom.value = Math.min(zoom.value + 0.25, 3)
}

function zoomOut() {
  zoom.value = Math.max(zoom.value - 0.25, 1)

  if (zoom.value === 1) {
    position.value = { x: 0, y: 0 }
  }
}

function resetZoom() {
  zoom.value = 1
  position.value = { x: 0, y: 0 }
  dragging.value = false
}

function handleWheel(event) {
  if (event.deltaY < 0) {
    zoomIn()
  } else {
    zoomOut()
  }
}

function startDrag(event) {
  if (zoom.value <= 1) return

  dragging.value = true

  start = {
    x: event.clientX,
    y: event.clientY,
  }

  initialPosition = {
    x: position.value.x,
    y: position.value.y,
  }

  event.currentTarget.setPointerCapture(event.pointerId)
}

function dragImage(event) {
  if (!dragging.value) return

  position.value = {
    x: initialPosition.x + event.clientX - start.x,
    y: initialPosition.y + event.clientY - start.y,
  }
}

function stopDrag() {
  dragging.value = false
}
</script>

<template>
  <div class="viewer">
    <figure class="viewer-figure">
      <img :src="images[current].src" :alt="images[current].alt" />

      <button
          type="button"
          class="viewer-expand"
          aria-label="View larger image"
          @click="openLightbox"
      >
        ⛶
      </button>
    </figure>

    <ul v-if="images.length > 1" class="viewer-thumbs">
      <li v-for="(img, i) in images" :key="img.src">
        <button
            type="button"
            :class="{ active: i === current }"
            :aria-label="`Show image ${i + 1}`"
            @click="current = i"
        >
          <img :src="img.src" alt="" />
        </button>
      </li>
    </ul>

    <dialog ref="lightbox" class="viewer-lightbox">
      <button
          class="lightbox-close"
          type="button"
          aria-label="Close image"
          @click="lightbox.close()"
      >
        ×
      </button>

      <div class="lightbox-controls">
        <button type="button" :disabled="zoom <= 1" @click="zoomOut">
          −
        </button>

        <span>{{ Math.round(zoom * 100) }}%</span>

        <button type="button" :disabled="zoom >= 3" @click="zoomIn">
          +
        </button>

        <button type="button" @click="resetZoom">
          Reset
        </button>
      </div>

      <div
          class="lightbox-image"
          :class="{ dragging, zoomed: zoom > 1 }"
          @wheel.prevent="handleWheel"
          @pointerdown="startDrag"
          @pointermove="dragImage"
          @pointerup="stopDrag"
          @pointercancel="stopDrag"
          @lostpointercapture="stopDrag"
      >
        <img
            :src="images[current].src"
            :alt="images[current].alt"
            draggable="false"
            :style="{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
          }"
        />
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.viewer {
  padding: 1.25rem;
  background: #f2f2f2;
}

.viewer-figure {
  position: relative;
  margin: 0;
}

.viewer-figure img {
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
}

.viewer-expand {
  position: absolute;
  right: 0.5rem;
  bottom: 0.5rem;
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  background: var(--highlight);
  color: var(--ink);
  font-size: 1.1rem;
  cursor: pointer;
}

.viewer-thumbs {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.viewer-thumbs button {
  width: 3.25rem;
  height: 3.25rem;
  padding: 0.2rem;
  border: 2px solid transparent;
  background: #fff;
  cursor: pointer;
}

.viewer-thumbs button.active {
  border-color: var(--highlight);
  background: var(--highlight);
}

.viewer-thumbs img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ---------- Lightbox ---------- */
.viewer-lightbox {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  padding: 1rem;
  border: 0;
  background: #222;
  color: white;
}

.viewer-lightbox::backdrop {
  background: rgba(0, 0, 0, 0.8);
}

.lightbox-close {
  position: absolute;
  top: 0.5rem;
  right: 0.75rem;
  border: 0;
  background: transparent;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  z-index: 2;
}

.lightbox-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem;
  color: white;
}

.lightbox-controls button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #777;
  background: #444;
  color: white;
  cursor: pointer;
}

.lightbox-controls button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.lightbox-image {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 90vw;
  max-height: 80vh;
  overflow: hidden;
  touch-action: none;
  user-select: none;
}

.lightbox-image.zoomed {
  cursor: grab;
}

.lightbox-image.dragging {
  cursor: grabbing;
}

.lightbox-image img {
  max-width: 85vw;
  max-height: 75vh;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
  transition: transform 0.15s ease;
}

.lightbox-image.dragging img {
  transition: none;
}

@media (max-width: 800px) {
  .viewer {
    padding: 1rem;
  }

  .lightbox-image {
    max-width: 85vw;
    max-height: 75vh;
  }

  .lightbox-image img {
    max-width: 80vw;
    max-height: 70vh;
  }
}
</style>
