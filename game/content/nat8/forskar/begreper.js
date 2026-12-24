// Begrepsboka for naturfag 8. trinn, akt 2 – Forskarlaget, og målene for perioden uke 43–51.
// Fakta og kilder for denne akten står i docs/fakta/nat8_forskar.json (åpen / fiksjon).
export const GOALS = [
  'Skille mellom påstander som kan testes med et forsøk, og påstander som ikke kan det',
  'Lage en problemstilling og en hypotese («Hvis …, så …») som kan testes',
  'Vurdere kilden til en påstand før du tror på den eller deler den',
  'Gjøre en risikovurdering, kjenne igjen farepiktogrammer og bruke riktig verneutstyr på naturfagrommet',
  'Planlegge og gjennomføre et forsøk med én uavhengig variabel, en avhengig variabel og kontrollerte variabler',
  'Måle flere ganger, regne ut gjennomsnitt og vise resultatene i en tabell og et diagram',
  'Skrive en labrapport med problemstilling, hypotese, utstyr, framgangsmåte, resultater, konklusjon og feilkilder',
  'Vurdere om dataene støtter en konklusjon, og finne feil i andres undersøkelser',
  'Presentere et forsøk og forklare hvorfor forskere vurderer og gjentar hverandres arbeid',
];

export default {
  hypotese: { term: 'Hypotese', def: 'Et begrunnet forslag til svar på en problemstilling, som kan testes. Ofte skrevet som «Hvis …, så …».' },
  problemstilling: { term: 'Problemstilling', def: 'Spørsmålet en undersøkelse skal svare på. Den må være så tydelig at vi vet hva vi skal måle.' },
  uavhengig: { term: 'Uavhengig variabel', def: 'Det du selv endrer i et forsøk, for eksempel aktiviteten før pulsmålingen.' },
  avhengig: { term: 'Avhengig variabel', def: 'Det du måler for å se om det endrer seg, for eksempel pulsen.' },
  kontrollert: { term: 'Kontrollert variabel', def: 'Alt du holder likt i forsøket, slik at du vet at det var den uavhengige variabelen som gjorde forskjellen.' },
  forsok: { term: 'Forsøk', def: 'En planlagt undersøkelse der vi endrer én ting og måler hva som skjer, for å teste en hypotese.' },
  observasjon: { term: 'Observasjon', def: 'Noe vi legger merke til med sansene eller med instrumenter, og skriver ned slik det er – ikke slik vi tror det er.' },
  maling: { term: 'Måling', def: 'En observasjon med tall og enhet, for eksempel 72 slag per minutt eller 45 ml.' },
  gjennomsnitt: { term: 'Gjennomsnitt', def: 'Summen av alle målingene delt på antall målinger. Det jevner ut tilfeldige forskjeller.' },
  feilkilde: { term: 'Feilkilde', def: 'Noe som kan ha gjort målingene unøyaktige eller resultatet feil, for eksempel at vi telte feil.' },
  konklusjon: { term: 'Konklusjon', def: 'Det vi kan si ut fra resultatene – om de støtter hypotesen eller ikke. Den må bygge på dataene.' },
  labrapport: { term: 'Labrapport', def: 'En rapport fra et forsøk, skrevet slik at andre kan forstå og gjenta det.' },
  risikovurdering: { term: 'Risikovurdering', def: 'Før et forsøk: hva kan gå galt, hvor sannsynlig er det, hvor ille blir det – og hva gjør vi for å hindre det?' },
  farepiktogram: { term: 'Farepiktogram', def: 'Et rødt, kvadratisk symbol på høykant som viser hvilken fare et stoff har, for eksempel brannfarlig eller etsende.' },
  verneutstyr: { term: 'Verneutstyr', def: 'Utstyr som beskytter deg, for eksempel vernebriller, labfrakk og hansker.' },
  fagfellevurdering: { term: 'Fagfellevurdering', def: 'Når andre forskere vurderer en undersøkelse før den blir publisert. De sjekker metoden, dataene og konklusjonen.' },
};
