<script setup>
const page = {
  title: 'History',
  lead: 'Before the prints make sense, it helps to know what artists were working against. This page covers who ruled Edo, how prints were checked before sale, and how the rules tightened in the 1840s.',
}

// Add, remove or reorder sections freely.
// `images` is a list: the first image is shown large beside the text,
// and any others appear smaller underneath it. Leave it out for a text-only section.
const sections = [
  {
    heading: 'Edo and the print trade',
    paragraphs: [
      'From 1603 to 1868, Japan was governed by the Tokugawa shogunate from the city of Edo, now Tokyo. Edo grew into a crowded, prosperous city, and its merchants and townspeople created a large market for printed books and pictures.',
      'Woodblock prints filled that demand. Each one took the work of an artist, a block carver, a printer and a publisher, and the finished sheets were sold in publishers’ shops and by street vendors. Actors, famous beauties, warriors and travel scenes were popular subjects, and prints were inexpensive enough to count as popular culture rather than fine art. The two prints here, from about 1803 and 1861, show shops where prints were made and sold.',
      'The government that ruled this city also regulated daily life closely, and printing was no exception.',
    ],
    images: [
      {
        src: `${import.meta.env.BASE_URL}images/history-1.jpg`,
        alt: 'Triptych showing prints being printed, displayed and sold in a publisher’s shop',
        caption: 'Kitagawa Utamaro, from The Cultivation of Brocade Prints, about 1803. Museum of Fine Arts, Boston.',
      },
      {
        src: `${import.meta.env.BASE_URL}images/history-3.jpg`,
        alt: 'Women at a print shop where prints hang on lines beneath the shop curtain',
        caption: 'Ochiai Yoshiiku, Souvenirs of Edo: Illustrated Prints Store, 1861. Tokyo Metropolitan Library.',
      },
    ],
  },
  {
    heading: 'How censorship worked',
    paragraphs: [
      'Prints were checked before they went on sale. After the Kansei reforms of 1790, every print had to carry the names of its artist and publisher and a small round seal reading kiwame, meaning “examined”. A preliminary drawing was submitted for inspection, and in practice the checking was done by officials chosen by rotation from the publishers’ own guild, so publishers largely policed themselves. In a shop like the one in this 1802 print, every sheet on display was supposed to have passed that check.',
      'The system leaves a trail on the prints themselves. The seals and their combinations changed over the decades, which is why historians use them to help date a print.',
      'Enforcement came in waves, with crackdowns around 1790–91, 1803–04 and 1842–43.',
    ],
    images: [
      {
        src: `${import.meta.env.BASE_URL}images/history-2.jpg`,
        alt: 'Customers browsing picture books and prints at a publisher’s shop front',
        caption: 'Katsushika Hokusai, Picture Print Shop, 1802. Tokyo Metropolitan Library.',
      },
    ],
  },
  {
    heading: 'The Tenpō Reforms (1841–1843)',
    paragraphs: [
      'The Tenpō Reforms, led by the senior councillor Mizuno Tadakuni, were the harshest test. In 1842 the government banned prints of beauties, courtesans and actors, which it blamed for encouraging luxury and weakening public morals, and around the same time the self-regulating publishers’ guilds were dissolved.',
      'The city magistrate urged publishers and artists to make designs that taught loyalty, filial piety and fidelity, especially to women and children, and a new system of closer censorship was introduced in 1842–43.',
      'Artists were punished as well. Kuniyoshi was fined for breaking a short-lived ban on actor prints, and one of his 1843 triptychs earned him mild censure when officials judged it to contain political satire.',
      'The reforms themselves ended in 1843, but one reference notes that censorship of prints was tightened further from that year on.',
    ],
    // When you have a picture, remove the // marks:
    // images: [
    //   {
    //     src: `${import.meta.env.BASE_URL}images/history-4.jpg`,
    //     alt: 'Kabuki actor portrait woodblock print of the kind banned in 1842',
    //     caption: '[Artist, title, date. Museum.]',
    //   },
    // ],
  },
  {
    heading: 'How artists responded',
    paragraphs: [
      'Artists did not stop making these subjects; they changed how they showed them. Satire, puzzle pictures and parody let a print refer to the present without naming it, a habit that grew under the Kansei rules, which banned direct reference to contemporary events.',
      'Kuniyoshi turned actors and prostitutes into animals, drew actor caricatures as graffiti, and used a legend to carry a message the censors could not easily point to. The four prints on the home page each use a different method.',
    ],
    // images: [
    //   {
    //     src: `${import.meta.env.BASE_URL}images/history-5.jpg`,
    //     alt: 'Detail of a Kuniyoshi print in which folk-painting figures step out of their paintings',
    //     caption: 'Detail, Utagawa Kuniyoshi, The Extraordinary Phenomenon of the Popular Otsu Picture. Art Institute of Chicago.',
    //   },
    // ],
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
        :class="{ solo: !section.images?.length }"
    >
      <div class="block-text">
        <h2>{{ section.heading }}</h2>
        <p v-for="(para, j) in section.paragraphs" :key="j">{{ para }}</p>
      </div>

      <div v-if="section.images?.length" class="block-figures">
        <figure
            v-for="(img, j) in section.images"
            :key="img.src"
            :class="j === 0 ? 'figure-main' : 'figure-extra'"
        >
          <img :src="img.src" :alt="img.alt" loading="lazy" />
          <figcaption v-if="img.caption">{{ img.caption }}</figcaption>
        </figure>
      </div>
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
  max-width: 68rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 4rem;
}

.history-intro {
  max-width: 40rem;
  margin-bottom: 3.5rem;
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

/* ---------- Each section: text beside images ---------- */
.block {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 3rem;
  margin-bottom: 4rem;
}

/* every second section puts the images on the left */
.block:nth-of-type(even) .block-figures {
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

/* ---------- Images: one large, the rest smaller underneath ---------- */
.block-figures {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 0.75rem 1rem;
}

.block-figures figure {
  margin: 0;
}

.figure-main {
  grid-column: 1 / -1;
}

.block-figures img {
  display: block;
  width: 100%;
  background: var(--grey);
  object-fit: contain;
}

.figure-main img {
  max-height: 28rem;
}

.figure-extra img {
  max-height: 16rem;
}

.block-figures figcaption {
  margin-top: 0.5rem;
  color: #555;
  font-size: 0.75rem;
  line-height: 1.4;
}

.history-end {
  padding-top: 1rem;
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
    margin-bottom: 3rem;
  }

  /* on phones the images always come after their text */
  .block:nth-of-type(even) .block-figures {
    order: 0;
  }
}
</style>