<script setup>
// One reference per string, in APA format.
// *Asterisks* make italics, and any web address becomes a link.
// Entries in `references` SHOW on the page, sorted alphabetically.
const references = [
  // ---- Images used on the site ----
  `Hiroshige, U. (ca. 1839–1842). *Cherry blossom time at Naka-no-chō in the Yoshiwara, from the series Famous places in Edo (Edo meisho)* [Woodblock print]. Museum of Fine Arts, Boston, MA, United States. https://collections.mfa.org/objects/257510`,
  `Hokusai, K. (1802). *Picture print shop, from Picture book: Amusements of Edo (Ehon Azuma asobi ezōshi-dana)* [Color woodblock print]. Tokyo Metropolitan Library, Tokyo, Japan. https://www.library.metro.tokyo.lg.jp/portals/0/edo/tokyo_library/english/modal/index.html?d=5640`,
  `Utamaro, K. (ca. 1803). *Woodblock printer (Surikō), print shop, distributing new prints, from the series The cultivation of brocade prints, a famous product of Edo (Edo meibutsu nishiki-e kōsaku)* [Woodblock print]. Museum of Fine Arts, Boston, MA, United States. https://collections.mfa.org/objects/497727`,

  // ---- History text and timeline ----
  `Japanese Architecture and Art Net Users System. (n.d.). *Aratame-in 改印*. https://projects.mcah.columbia.edu/jaanus/record/aratamein`,
  `Japanese Architecture and Art Net Users System. (n.d.). *Kiwame-in 極印*. https://aisf.or.jp/~jaanus/deta/k/kiwamein.htm`,
  `R., N. (2024, February 27). *Japanese ukiyo-e prints in the Print and Picture Collection* [Blog post]. Free Library of Philadelphia. https://libwww.freelibrary.org/blog/post/5250`,

  // ---- Case studies ----
  `Kuniyoshi, U. (ca. 1847–1848). *Scribblings on the storehouse wall* [Woodblock print]. RISD Museum, Providence, RI, United States. https://risdmuseum.org/art-design/collection/scribblings-storehouse-wall-hebaozangbinomutashu-nitakaragura-kabe-no`,
  `Kuniyoshi, U. (1848). *Popular Ōtsu-e phenomenon* [Woodblock print]. Minneapolis Institute of Art, Minneapolis, MN, United States. https://collections.artsmia.org/art/80936`,
]

// NOT shown on the page. Each of these needs the details in [square brackets]
// looked up from the page itself. Once an entry is complete and you have
// opened the source and checked it, cut it from here and paste it into
// `references` above.
const toFill = [
  // History text
  `Tothill, V. K. ([year]). *Lessons for women: Woodblock prints of the Tenpō Reforms era* [Doctoral thesis summary, Ritsumeikan University]. https://ritsumei.repo.nii.ac.jp/record/10490/files/k_1265_youshi_e.pdf`,
  `Tothill, V. K. ([year]). Post-Tenpō Reforms era sericulture prints. *Art Research, 18*, [pages]. https://www.arc.ritsumei.ac.jp/download/AR_vol18_tothill.pdf`,
  `[Author]. ([Year, Month Day]). *The forbidden ukiyo-e of Edo Japan*. The Collector. https://www.thecollector.com/ukiyo-e-censorship/`,
  `[Author]. ([Year]). [Title of paper]. *[Journal, volume]*, [pages]. https://nichibun.repo.nii.ac.jp/record/169/files/JN2605.pdf`,
  `[Author]. ([Year]). *Utagawa Kuniyoshi*. Nationalmuseum. https://collection.nationalmuseum.se/sv/artists/artist/20802`,
  `Asia Society. (n.d.). *[Page title]*. https://sites.asiasociety.org/education/AsianArt/slideshow19.htm`,

  // Timeline
  `Encyclopaedia Britannica. (n.d.). *Nishiki-e*. https://www.britannica.com/art/nishiki-e`,
  `Japanese Architecture and Art Net Users System. (n.d.). *Nishiki-e 錦絵*. https://projects.mcah.columbia.edu/jaanus/node/2097`,
  `RISD Museum. (n.d.). *Process and function*. https://risdmuseum.org/exhibitions-events/exhibitions/process-and-function?page=1`,
  `Shunshō, K. (ca. 1790). *Actor Nakamura Nakazō I as Kakogawa Honzō* [Woodblock print]. Museum of Fine Arts, Boston, MA, United States. https://collections.mfa.org/objects/231833`,
  `[Author]. ([Year, Month Day]). [Article title]. *Nippon.com*. https://www.nippon.com/en/japan-topics/b11602/`,
  `Encyclopaedia Britannica. (n.d.). *Mizuno Tadakuni*. https://www.britannica.com/print/article/386552`,

  // The Earth Spider
  `Kuniyoshi, U. ([year]). *The Earth Spider conjures up demons at the mansion of Minamoto Yorimitsu* [Woodblock print]. Seattle Art Museum, Seattle, WA, United States. https://art.seattleartmuseum.org/objects/42435`,
  `Kuniyoshi, U. ([year]). *[Title]* [Woodblock print]. John and Mable Ringling Museum of Art, Sarasota, FL, United States. https://emuseum.ringling.org/objects/110509/the-earth-spider-generates-monsters-at-the-mansion-of-lord-m`,
  `Kuniyoshi, U. ([year]). *[Title]* [Woodblock print]. British Museum, London, England. https://www.britishmuseum.org/collection/object/A_2008-3037-20906`,
  `Kuniyoshi, U. ([year]). *[Title]* [Woodblock print]. Ashmolean Museum, Oxford, England. https://jameelcentre.ashmolean.org/collection/921/object/12959`,
  `[Author]. ([Year]). *[Page title]*. Annenberg Learner. https://learner.org/?p=2220`,

  // Scribblings on the Storehouse Wall
  `Kuniyoshi, U. ([year]). *Graffiti on a storehouse wall* [Woodblock print]. Brooklyn Museum, New York, NY, United States. https://www.brooklynmuseum.org/objects/223083`,
  `[Author]. ([Year]). *Kuniyoshi: Scribblings on the storehouse wall*. Pulitzer Arts Foundation. https://pulitzerarts.org/feature/kuniyoshi-scribblings-on-the-storehouse-wall/`,
  `[Author]. ([Year, Month Day]). [Article title]. *The Japan Times*. https://www.japantimes.co.jp/culture/2010/04/02/arts/getting-round-the-censors-can-make-art-even-more-creative`,

  // Village Sparrows
  `Kuniyoshi, U. ([year]). *[Title]* [Woodblock print]. British Museum, London, England. https://www.britishmuseum.org/collection/object/A_2008-3037-19507`,
  `Kuniyoshi, U. ([year]). *The Yoshiwara sparrows' temporary nest* [Woodblock print]. [Museum, City, Country]. https://artsandculture.google.com/asset/the-yoshiwara-sparrows-temporary-nest-utagawa-kuniyoshi/bQEB0EGGPiNoMw`,
  `Kuniyoshi, U. ([year]). *[Title]* [Woodblock print]. Fuji Art Museum, Tokyo, Japan. https://www.fujibi.or.jp/en/collection/artwork/09737`,

  // The Amazing Phenomenon of Popular Otsu-e Paintings
  `Kuniyoshi, U. ([year]). *The extraordinary phenomenon of the popular Otsu picture (Tokini Otsue kidai no maremono)* [Woodblock print]. Art Institute of Chicago, Chicago, IL, United States. https://www.artic.edu/artworks/92270/the-extraordinary-phenomenon-of-the-popular-otsu-picture-tokini-otsue-kidai-no-maremono`,
]

const plain = (text) => text.replace(/\*/g, '')
const showDrafts = true // set to false before you publish the site

const sorted = [...references, ...(showDrafts ? toFill : [])].sort((a, b) =>
    plain(a).localeCompare(plain(b), 'en', { sensitivity: 'base' })
)

// splits one reference into plain text, italic text and links
function toParts(text) {
  return text
      .split(/(\*[^*]+\*|https?:\/\/\S+)/g)
      .filter(Boolean)
      .map((part) => {
        if (part.startsWith('*')) return { type: 'em', text: part.slice(1, -1) }
        if (part.startsWith('http')) return { type: 'link', text: part }
        return { type: 'text', text: part }
      })
}
</script>

<template>
  <article class="sources">
    <header class="sources-intro">
      <h1>Sources</h1>
    </header>

    <ul class="refs">
      <li v-for="(entry, i) in sorted" :key="i" class="ref">
        <template v-for="(part, j) in toParts(entry)" :key="j">
          <em v-if="part.type === 'em'">{{ part.text }}</em>
          <a
              v-else-if="part.type === 'link'"
              :href="part.text"
              target="_blank"
              rel="noopener noreferrer"
          >{{ part.text }}</a>
          <template v-else>{{ part.text }}</template>
        </template>
      </li>
    </ul>
  </article>
</template>

<style scoped>
.sources {
  max-width: 54rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
}

.sources-intro {
  margin-bottom: 2rem;
}

.sources-intro h1 {
  font-size: clamp(2.2rem, 4vw, 3rem);
}

.refs {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* APA hanging indent: first line flush left, the rest indented */
.ref {
  margin-bottom: 1.1rem;
  padding-left: 2rem;
  text-indent: -2rem;
  font-size: 0.95rem;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.ref a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.ref a:hover {
  text-decoration-thickness: 2px;
}
</style>