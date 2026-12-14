# Årets julebilde fra IT-linja 2026

Et felles juletre og en piksel-mosaikk på tavla. Hver elev lager én pyntegjenstand i CSS og ett pikselbilde, og sender det inn med en pull request. Når læreren merger, dukker det opp på tavla.

## Slik gjør du det

### 1. Finn nummeret ditt

Dine filer er:

- `elever/07.css` – pynten din på treet
- `elever/07.js` – navnet ditt, julehilsenen og pikselbildet

(Bytt `07` med ditt nummer.) Nummer finner du på Teams. 

Du endrer bare dine to filer. Ingen andre filer.

### 2. Hent repoet og lag din egen branch

```bash
git clone https://github.com/LÆRERENS-BRUKER/arets-juletre.git
cd arets-juletre
git switch -c pynt-07
```

En **branch** er din egen kopi av prosjektet.

### 3. Lag pynten og pikselbildet

Åpne `index.html` med Live Server. Du ser treet og mosaikken. Lagrer du filene dine, oppdateres siden.

Se nivåene under.

### 4. Commit og push

```bash
git add elever/07.css elever/07.js
git commit -m "Pynt fra nr 7"
git push -u origin pynt-07
```

### 5. Lag en pull request

1. Gå til repoet på GitHub. Trykk **Compare & pull request**.
2. Tittel: `Pynt fra nr 7`.
3. Sjekk fanen **Files changed**: det skal stå 2 filer. Står det flere, spør læreren.
4. Trykk **Create pull request**.

En **pull request** betyr: «Jeg har gjort endringer, vil du ta dem inn i hovedprosjektet?» Læreren ser over og merger. Da dukker pynten din opp på tavla.

Vil du endre noe etterpå: commit og push på samme branch. Pull requesten oppdateres av seg selv.

---

## Nivåene

### Grønn

**Pynt (`07.css`):** en julekule med farge og rund form.

```css
.pynt-07 {
  background-color: #d62828;
  border-radius: 50%;
}
```

**Pikselbilde (`07.js`):** fyll inn `navn` og `hilsen`, og tegn noe enkelt. Hver rad er en tekst med nøyaktig 10 tegn, og hvert tegn er en farge:

| Kode | Farge | Kode | Farge |
|---|---|---|---|
| `.` | tom | `b` | brun |
| `r` | rød | `s` | svart |
| `g` | grønn | `l` | blå |
| `m` | mørkegrønn | `o` | oransje |
| `h` | hvit | `p` | rosa |
| `y` | gul | `a` | grå |

Eksempel, et juletre:

```javascript
  piksler: [
    ".....y....",
    "....ggg...",
    "...ggggg..",
    "....grg...",
    "...ggggg..",
    "..ggygggg.",
    ".ggggggrgg",
    "..ggggggg.",
    "....bbb...",
    "....bbb..."
  ]
```

### Gul

**Pynt:** kule med glans og oppheng.

- `radial-gradient` for glans
- `box-shadow` for glød
- `::before` for opphenget på toppen (husk `content: "";` og `position: absolute;`)

**Pikselbilde:** minst fire farger, og gjerne symmetrisk (nisse, pepperkakehus, gave, rein).

### Rød

**Pynt:** animert pynt med `@keyframes`.

Viktig: animasjonen må ha nummeret ditt i navnet, ellers kan du ødelegge for andre:

```css
.pynt-07 {
  background: #ffd60a;
  border-radius: 50%;
  animation: blink-07 1.5s infinite alternate;
}

@keyframes blink-07 {
  from { box-shadow: 0 0 4px #ffd60a; }
  to   { box-shadow: 0 0 25px #ffd60a; }
}
```


**Pikselbilde:** lag bildet med kode i stedet for å skrive det for hånd, f.eks. en funksjon med løkke som lager en ramme eller et speilvendt mønster. Gi funksjonen nummeret ditt i navnet (`lagBilde07`), så den ikke kolliderer med andres.


---

## Feilsøking

- **Pynten vises ikke:** sjekk at du bruker `.pynt-07` med ditt nummer og to sifre.
- **Pikselbildet er feil:** åpne F12 → Console. Tavla sier ifra hvis en rad ikke har 10 tegn eller du bruker en ukjent fargekode.
- **Ingenting vises i det hele tatt:** sjekk at `07.js` ikke har skrivefeil (manglende komma o.l). 

## Personvern

Med tanke på at vi bruker GitHub til dette prosjektet skal det ikke deles navn eller annen form for personinformasjon i prosjektet. 
