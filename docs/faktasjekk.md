# Faktasjekk i Nyvik

Alt spillet lærer bort – begreper, faktapåstander, tall og svarene spillet regner som riktige – står i én liste per akt i `docs/fakta/<akt-id>.json`.
Sidene for lærere bygges fra listene:

- [Fakta, begreper og kilder – 8. trinn](https://nyvik.no/docs/fakta-8trinn.html) (`docs/fakta-8trinn.html`)
- [Fakta, begreper og kilder – 10. trinn](https://nyvik.no/docs/fakta-10trinn.html) (`docs/fakta-10trinn.html`)
- [Fakta og kilder – naturfag 8. trinn](https://nyvik.no/docs/fakta-naturfag-8trinn.html) (`docs/fakta-naturfag-8trinn.html`)
- [Fakta og kilder – naturfag 10. trinn](https://nyvik.no/docs/fakta-naturfag-10trinn.html) (`docs/fakta-naturfag-10trinn.html`)
- [Fakta og kilder – KRLE 8. trinn](https://nyvik.no/docs/fakta-krle-8trinn.html) (`docs/fakta-krle-8trinn.html`)
- [Fakta og kilder – KRLE 10. trinn](https://nyvik.no/docs/fakta-krle-10trinn.html) (`docs/fakta-krle-10trinn.html`)
- [Fakta og kilder – norsk 8. trinn](https://nyvik.no/docs/fakta-norsk-8trinn.html) (`docs/fakta-norsk-8trinn.html`)
- [Fakta og kilder – norsk 10. trinn](https://nyvik.no/docs/fakta-norsk-10trinn.html) (`docs/fakta-norsk-10trinn.html`)

## De fire statusene

| Status på siden | I JSON | Betyr | GitHub-merke |
|---|---|---|---|
| **Faktasjekket** | `"status": "faktasjekket"` + `checked_by`, `checked_on` | En person har kontrollert påstanden mot kilden. | `faktasjekket` |
| **Kontrollert av KI** | `"status": "kontrollert"` | KI (Claude) hentet referansesiden, og den inneholder det sentrale ordet eller tallet. Bør kontrolleres av en person. | `kontrollert av KI` |
| **Åpen – må faktasjekkes** | `"status": "åpen"` | Ikke bekreftet, forenklet eller omdiskutert. | `åpen` |
| **Fiksjon** | `"fiction": true` | Oppdiktet del av fortellingen. Sjekkes for at det ikke kan forveksles med fakta. | `fiksjon` |

Bare disse statusene er i bruk. Andre verdier vises som «Åpen», og `lag_side.py` skriver en advarsel.
Et punkt uten `url` vises som **Mangler kilde**. `kontrollert` skal alltid ha en `url`.
Er en ekte påstand blandet inn i et fiksjonspunkt, skal den ha sitt eget punkt – ellers ser den ut som fiksjon på siden.

Hvert punkt har en fast id, f.eks. `f10-4-12` (10. trinn, akt 4, punkt 12). Id-en er også et anker på siden: `fakta-10trinn.html#f10-4-12`.

## Sakene på GitHub

Det finnes én sak per akt og status (merket `faktasjekk`, trinnet og statusen), med en avkrysningsliste over punktene.
Samisk innhold er i tillegg merket `samisk` og skal gjennomgås av en samisk fagperson (se `docs/10trinn-samisk-faktasjekk.md`).

## Slik faktasjekker du et punkt

1. Åpne kilden (lenken i saken), og les påstanden i spillet (lenken til fila og linja).
2. **Stemmer det:** sett i JSON-lista
   ```json
   "status": "faktasjekket", "checked_by": "Lærer, samfunnsfag", "checked_on": "2027-01-10"
   ```
   Bytt gjerne `url` til en bedre kilde, og skriv det viktigste i `note`.
3. **Stemmer det ikke:** rett teksten i spillet (`game/content/...`) og påstanden i JSON-lista, og sett status som over. Skriv hva som ble endret i `note`.
4. **Er det fiksjon:** se at teksten ikke kan leses som fakta, og sett `"status": "faktasjekket"` med `checked_by`. Punktet står fortsatt som Fiksjon på siden.
5. Bygg sidene på nytt: `python3 docs/fakta/lag_side.py`
   (Ny akt eller nye punkter? Gi dem id, og kjør `python3 docs/fakta/lag_saker.py --create` for å lage sakene.)
6. Kryss av punktet i saken. Lukk saken når alle punktene er krysset av.

Skriv rolle i `checked_by` (f.eks. «samfunnsfaglærer» eller «samisk fagperson»), ikke fullt navn, hvis personen ikke vil stå med navn i et åpent repo.
