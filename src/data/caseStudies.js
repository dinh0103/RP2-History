export const caseStudies = [
    {
        slug: 'earth-spider',
        title: 'The Earth Spider Generates Monsters',
        date: 'Edo, 1843',
        intro: [
            'Kuniyoshi’s triptych, published in 1843, retells a legend from the Noh play Tsuchigumo (Earth Spider). The Heian-period warrior Minamoto no Yorimitsu, also called Raikō, lies ill in bed at the far right. Behind him, the ghostly Earth Spider conjures a swarm of more than fifty demons to torment his dreams. His four retainers are in the same room, but two of them play go at the center, apparently unaware of the danger.',
            'On the surface this is folklore, but viewers in 1843 read it as a riddle. The helpless, sleeping lord was commonly taken to stand for the shogun, and the demons for the people suffering under the Tenpō Reforms and their restrictions on luxury. Because commenting on current politics was forbidden, any satire had to live in the image itself. The reading spread so quickly that the publisher reportedly tried to recall the print. Historians caution that there is no firm proof of what Kuniyoshi intended, so the print shows how censorship pushed political meaning into coded imagery that audiences learned to decode.',
        ],
        details: [
            { label: 'Artist', value: 'Utagawa Kuniyoshi' },
            { label: 'Medium', value: 'Nishiki-e (Japanese multicolored woodblock print)' },
            { label: 'Historical context', value: 'Tenpō Reforms (1841–1843)' },
            { label: 'Strategy', value: 'Allegory: a legend that could be read as satire' },
        ],
        stories: ['Political allegory'],
        topics: [
            { label: 'Tenpō Reforms', to: '/history' },
            'Political satire',
            'Utagawa Kuniyoshi',
        ],
        records: [
            { label: 'Seattle Art Museum', href: 'https://art.seattleartmuseum.org/objects/42435' },
            { label: 'The Ringling', href: 'https://emuseum.ringling.org/objects/110509/the-earth-spider-generates-monsters-at-the-mansion-of-lord-m' },
            { label: 'British Museum', href: 'https://www.britishmuseum.org/collection/object/A_2008-3037-20906' },
            { label: 'Ashmolean Museum', href: 'https://jameelcentre.ashmolean.org/collection/921/object/12959' },
        ],
        images: [
            { src: `${import.meta.env.BASE_URL}images/earthspider.png`, alt: 'Triptych print of warriors and a swarm of monsters' },
        ],
    },
    {
        slug: 'scribblings',
        title: 'Scribblings on the Storehouse Wall',
        date: 'Edo, c. 1847–1848',
        intro: [
            'In Scribblings on the Storehouse Wall, Kuniyoshi covers a plaster wall with what appears to be graffiti: loose, childlike caricatures of famous kabuki actors, scratched in as if by a passerby. Small sketches between the faces, such as a pagoda and an elephant, work as visual puns that hint at particular actors’ names, and even the artist’s name and the publisher’s crest are scrawled at the bottom as part of the wall.',
            'The trick answered the shogunate’s restrictions on prints of popular actors. Kuniyoshi could claim he was only copying graffiti rather than issuing new portraits, while viewers who knew the theatre could still tell who was who. Commentators have read the prints as mocking the absurdity of the rules, and the rough, cartoon-like style is sometimes seen as an early stage of caricature. It shows how censorship could push an artist toward a new, playful way of drawing instead of simply silencing a subject.',
        ],
        details: [
            { label: 'Artist', value: 'Utagawa Kuniyoshi' },
            { label: 'Medium', value: 'Nishiki-e (Japanese multicolored woodblock print)' },
            { label: 'Historical context', value: 'Shogunate restrictions on prints of kabuki actors' },
            { label: 'Strategy', value: 'Pretend graffiti and visual puns' },
        ],
        stories: ['Banned subjects, disguised'],
        topics: [
            { label: 'Kabuki actor prints', to: '/history' },
            'Caricature',
            { label: 'Censorship', to: '/history' },
        ],
        records: [
            { label: 'Brooklyn Museum', href: 'https://www.brooklynmuseum.org/objects/223083' },
            { label: 'RISD Museum', href: 'https://risdmuseum.org/art-design/collection/scribblings-storehouse-wall-hebaozangbinomutashu-nitakaragura-kabe-no' },
            { label: 'Pulitzer Arts Foundation', href: 'https://pulitzerarts.org/feature/kuniyoshi-scribblings-on-the-storehouse-wall/' },
            { label: 'The Japan Times', href: 'https://www.japantimes.co.jp/culture/2010/04/02/arts/getting-round-the-censors-can-make-art-even-more-creative' },
        ],
        images: [{ src: `${import.meta.env.BASE_URL}images/scribblings.jpg`, alt: 'Wall of loosely sketched caricatures of kabuki actors' }],
    },
    {
        slug: 'sparrows',
        title: 'Village Sparrows: Temporary Shelter in the Nest',
        date: 'Edo, 1846',
        intro: [
            'Village Sparrows: Temporary Shelter in the Nest looks like a charming scene of birds, but the setting is a brothel. Sparrows stand in for both customers and courtesans, with sparrow “workmen” peering at seated sparrow “courtesans” on display. After a fire destroyed the Yoshiwara pleasure quarter in late 1845, its brothels reopened in temporary premises around Edo, and prints of this kind were made to advertise them.',
            'Publishing pictures of prostitutes was forbidden, so Kuniyoshi turned them into birds. The disguise let him show a banned subject while keeping the tone light, almost like a children’s story, and viewers still understood exactly what was being advertised. Drawing banned subjects as animals was a method he used repeatedly, and it shows how censorship could be sidestepped through humor rather than open defiance.',
        ],
        details: [
            { label: 'Artist', value: 'Utagawa Kuniyoshi' },
            { label: 'Medium', value: 'Nishiki-e (Japanese multicolored woodblock print), triptych' },
            { label: 'Historical context', value: 'Ban on depicting prostitution; the Yoshiwara fire of 1845' },
            { label: 'Strategy', value: 'Animals standing in for people' },
        ],
        stories: ['Banned subjects, disguised'],
        topics: [
            { label: 'Yoshiwara', to: '/history' },
            'Anthropomorphism',
            { label: 'Censorship', to: '/history' },
        ],
        records: [
            { label: 'British Museum', href: 'https://www.britishmuseum.org/collection/object/A_2008-3037-19507' },
            { label: 'Fuji Art Museum', href: 'https://www.fujibi.or.jp/en/collection/artwork/09737' },
            { label: 'Google Arts & Culture', href: 'https://artsandculture.google.com/asset/the-yoshiwara-sparrows-temporary-nest-utagawa-kuniyoshi/bQEB0EGGPiNoMw' },
        ],
        images: [{ src: `${import.meta.env.BASE_URL}images/sparrows.jpg`, alt: 'Sparrows dressed as courtesans seated behind a lattice while sparrow customers look in' }],
    },
    {
        slug: 'otsu',
        title: 'The Amazing Phenomenon of Popular Otsu-e Paintings',
        date: 'Edo, 1847–1852',
        intro: [
            'Ōtsu-e were cheap folk paintings first made in the city of Ōtsu in the seventeenth century and sold as souvenirs to travelers on the Tōkaidō road. In this triptych, a crowd of Ōtsu-e figures has stepped out of its paintings, with silhouettes on fluttering sheets of paper marking where each came from. On the surface it illustrates the old legend of the painter Matabei, whose characters were said to come alive.',
            'Look closely and the folk-art fantasy has a theatrical edge. The warrior-monk Benkei appears in kabuki makeup, a detail one museum reads as a jab at the censors, since actor prints were restricted at the time. The conceit gave Kuniyoshi an innocent reason to fill a print with theatrical characters. As with the other case studies, the meaning depends on viewers recognizing what the picture could not say outright.',
        ],
        details: [
            { label: 'Artist', value: 'Utagawa Kuniyoshi' },
            { label: 'Medium', value: 'Nishiki-e (Japanese multicolored woodblock print), triptych' },
            { label: 'Historical context', value: 'Restrictions on kabuki actor prints' },
            { label: 'Strategy', value: 'A folk-painting fantasy with theatrical hints' },
        ],
        stories: ['Banned subjects, disguised'],
        topics: [
            'Ōtsu-e',
            'Kabuki',
            { label: 'Censorship', to: '/history' },
        ],
        records: [
            { label: 'Art Institute of Chicago', href: 'https://www.artic.edu/artworks/92270/the-extraordinary-phenomenon-of-the-popular-otsu-picture-tokini-otsue-kidai-no-maremono' },
            { label: 'Minneapolis Institute of Art', href: 'https://collections.artsmia.org/art/80936' },
        ],
        images: [{ src: `${import.meta.env.BASE_URL}images/otsu.jpg`, alt: 'Colorful folk-painting figures stepping out of their paintings' }],
    },
]