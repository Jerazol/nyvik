# Tekstene i norsk

Alle tekstene her er **skrevet for spillet** (se opphavsrettsregelen i `docs/norsk-plan.md`). Ingen er
hentet fra publiserte bøker, noveller, taler eller artikler. Læreren må lese hver tekst før den brukes.

Format (én fil per tekst eller tekstgruppe, `export default`):

```js
{
  id, title, byline,           // byline: slik forfatteren står på trykk («Ragna Lunde, bibliotekar»)
  by,                          // personen i spillet som har skrevet teksten – målformen kommer fra familien hennes/hans
  genre, kind,                 // 'sakprosa' | 'skjønnlitteratur'
  standard,                    // 'nb' | 'nn' (må stemme med familien til «by»)
  words, aims,                 // omtrent antall ord, kompetansemål (nummer i planens avsnitt 2)
  pages: [                     // én liste per side i Leseren
    [ { h: 'Overskrift' }, { pic: '📚', cap: 'Bildetekst' }, { p: [['s1', 'Setning.'], ['s2', 'Setning.']], intro: true } ],
  ],
}
```

`intro: true` markerer ingressen (den vises i førlesing). Setnings-id-ene brukes når Leseren sjekker merking
av hele setninger. Gammel rettskriving, dialekt og nordsamisk merkes med `lang: 'gammel' | 'dialekt' | 'se'`,
så språksjekken hopper over dem.
