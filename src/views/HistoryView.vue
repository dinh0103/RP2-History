<script setup>
const page = {
  title: 'History',
  lead: 'Before the prints make sense, it helps to know what artists were working against. This page covers who ruled Edo, how prints were checked before sale, and how the rules tightened in the 1840s.',
}

// Add, remove or reorder sections freely.
// Each section has one optional `image`. Leave it out for a text-only section.
const sections = [
  {
    heading: 'Edo and the print trade',
    paragraphs: [
      'From 1603 to 1868, Japan was governed by the Tokugawa shogunate from the city of Edo, now Tokyo. Edo grew into a crowded, prosperous city, and its merchants and townspeople created a large market for printed books and pictures.',
      'Woodblock prints filled that demand. Each one took the work of an artist, a block carver, a printer and a publisher, and the finished sheets were sold in publishers’ shops and by street vendors. Actors, famous beauties, warriors and travel scenes were popular subjects, and prints were inexpensive enough to count as popular culture rather than fine art. This print, from about 1803, shows prints being made, displayed and sold inside a publisher’s shop.',
      'The government that ruled this city also regulated daily life closely, and printing was no exception.',
    ],
    image: {
      src: `${import.meta.env.BASE_URL}images/history-1.jpg`,
      alt: 'Triptych showing prints being printed, displayed and sold in a publisher’s shop',
      caption: 'Kitagawa Utamaro, from The Cultivation of Brocade Prints, about 1803. Museum of Fine Arts, Boston.',
    },
  },
  {
    heading: 'How censorship worked',
    paragraphs: [
      'Prints were checked before they went on sale. Under the Kansei reforms, from 1790, prints had to carry a small round seal reading kiwame, meaning “examined”. A preliminary drawing was submitted for inspection, and in practice the checking was done by officials chosen by rotation from the publishers’ own guild, so publishers largely policed themselves. In a shop like the one in this 1802 print, every sheet on display was supposed to have passed that check.',
      'The system leaves a trail on the prints themselves. The seals and their combinations changed over the decades, which is why historians use them to help date a print.',
      'Enforcement came in waves, with crackdowns around 1790–91, 1803–04 and 1842–43.',
    ],
    image: {
      src: `${import.meta.env.BASE_URL}images/history-2.jpg`,
      alt: 'Customers browsing picture books and prints at a publisher’s shop front',
      caption: 'Katsushika Hokusai, Picture Print Shop, 1802. Tokyo Metropolitan Library.',
    },
  },
  {
    heading: 'The Tenpō Reforms (1841–1843)',
    paragraphs: [
      'The Tenpō Reforms, led by the senior councillor Mizuno Tadakuni, were the harshest test. In 1842 the government banned prints of beauties, courtesans and actors, which it blamed for encouraging luxury and weakening public morals, and around the same time the self-regulating publishers’ guilds were dissolved. This view of the Yoshiwara, where high-ranking courtesans parade under cherry blossoms, dates from just before the ban and shows the kind of subject it targeted.',
      'The city magistrate urged publishers and artists to make designs that taught loyalty, filial piety and fidelity, especially to women and children, and a new system of closer censorship was introduced in 1842–43.',
      'Artists were punished as well. Kuniyoshi was fined for breaking a short-lived ban on actor prints, and one of his 1843 triptychs earned him mild censure when officials judged it to contain political satire.',
      'The reforms themselves ended in 1843, and their effect on print publishing was short-lived. Actor prints returned in 1846–47, though they claimed to offer moral lessons in order to appease the censors.',
    ],
    image: {
      src: `${import.meta.env.BASE_URL}images/history-4.jpg`,
      alt: 'Courtesans with parasols walking under cherry trees along the main street of the Yoshiwara',
      caption: 'Utagawa Hiroshige, Cherry Blossom Time at Naka-no-chō in the Yoshiwara, from Famous Places in Edo, about 1839–42. Museum of Fine Arts, Boston.',
    },
  },
  {
    heading: 'How artists responded',
    paragraphs: [
      'Artists did not stop making these subjects; they changed how they showed them. Satire, puzzle pictures and parody let a print refer to the present without naming it, a habit that grew under the Kansei rules, which banned direct reference to contemporary events.',
      'Kuniyoshi turned actors and prostitutes into animals, drew actor caricatures as graffiti, and used a legend to carry a message the censors could not easily point to. The four prints on the home page each use a different method.',
    ],
    // image: {
    //   src: `${import.meta.env.BASE_URL}images/history-4.jpg`,
    //   alt: 'Detail of a Kuniyoshi print in which folk-painting figures step out of their paintings',
    //   caption: 'Detail, Utagawa Kuniyoshi, The Extraordinary Phenomenon of the Popular Otsu Picture. Art Institute of Chicago.',
    // },
  },
]
</script>

<template>
  <article class="history">
    <header class="history-intro">
      <h1>{{ page.title }}</h1>
      <p>{{ page.lead }}</p>
    </header>

    <section
        v-for="(section, i) in sections"
        :key="i"
        class="block"
        :class="{ solo: !section.image }"
    >
      <div class="block-text">
        <h2>{{ section.heading }}</h2>
        <p v-for="(para, j) in section.paragraphs" :key="j">{{ para }}</p>
      </div>

      <figure v-if="section.image" class="block-figure">
        <img :src="section.image.src" :alt="section.image.alt" loading="lazy" />
        <figcaption v-if="section.image.caption">{{ section.image.caption }}</figcaption>
      </figure>
    </section>

    <footer class="history-end">
      <RouterLink :to="{ path: '/', hash: '#case-studies' }" class="history-link">
        See the prints
      </RouterLink>
    </footer>
  </article>
</template>

<style scoped>
.history {
  max-width: 70rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 4rem;
}

.history-intro {
  max-width: 40rem;
  margin-bottom: 4rem;
}

.history-intro h1 {
  margin-bottom: 1rem;
  font-size: clamp(2.2rem, 4vw, 3rem);
}

.history-intro p {
  margin: 0;
  color: #555;
  font-size: 1.1rem;
  line-height: 1.65;
}

/* ---------- Each section: text beside one image ---------- */
.block {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 3.5rem;
  margin-bottom: 5rem;
}

/* every second section puts the image on the left */
.block:nth-of-type(even) .block-figure {
  order: -1;
}

.block-text h2 {
  margin-bottom: 1rem;
  font-size: 1.7rem;
  line-height: 1.2;
}

.block-text p {
  max-width: 34rem;
  margin: 0 0 1rem;
  font-size: 0.95rem;
  line-height: 1.7;
}

/* a text-only section reads as one comfortable column */
.block.solo {
  grid-template-columns: minmax(0, 1fr);
}

.block.solo .block-text,
.block.solo .block-text p {
  max-width: 44rem;
}

/* ---------- The image and its caption ---------- */
/* the figure is exactly as wide as its image, so the caption matches it */
.block-figure {
  justify-self: center;
  width: fit-content;
  max-width: 100%;
  margin: 0;
}

.block-figure img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 32rem;
}

/* width 0 stops the caption widening the figure; min-width then matches it to the image */
.block-figure figcaption {
  width: 0;
  min-width: 100%;
  margin-top: 0.6rem;
  color: #555;
  font-size: 0.8rem;
  line-height: 1.45;
}

/* ---------- Footer link ---------- */
.history-end {
  padding-top: 0.5rem;
}

.history-link {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: var(--sage);
  color: var(--ink);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.history-link:hover {
  filter: brightness(0.92);
}

@media (max-width: 800px) {
  .block {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    margin-bottom: 3.5rem;
  }

  /* on phones the image always comes after its text */
  .block:nth-of-type(even) .block-figure {
    order: 0;
  }

  .block-figure {
    justify-self: start;
  }

  .block-figure img {
    max-height: 28rem;
  }
}
</style>