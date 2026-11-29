<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, alt }]
})

const current = ref(0)
const lightbox = ref(null)

// start from the first image whenever a different case study loads
watch(() => props.images, () => (current.value = 0))
</script>

<template>
  <div class="viewer">
    <figure class="viewer-figure">
      <img :src="images[current].src" :alt="images[current].alt" />
      <button
          type="button"
          class="viewer-expand"
          aria-label="View larger image"
          @click="lightbox.showModal()"
      >
        &#10530;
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

    <dialog ref="lightbox" class="viewer-lightbox" @click="lightbox.close()">
      <img :src="images[current].src" :alt="images[current].alt" />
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

.viewer-lightbox {
  max-width: 95vw;
  max-height: 95vh;
  padding: 0;
  border: 0;
  background: transparent;
}

.viewer-lightbox::backdrop {
  background: rgba(0, 0, 0, 0.8);
}

.viewer-lightbox img {
  max-width: 95vw;
  max-height: 95vh;
  object-fit: contain;
  cursor: zoom-out;
}

@media (max-width: 800px) {
  .viewer {
    padding: 1rem;
  }
}
</style>