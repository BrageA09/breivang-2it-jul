// Lærerens fil. Elevene endrer ikke denne.
// Laster elever/01.js ... elever/24.js og elever/01.css ... elever/24.css
// og setter dem sammen til juletreet og mosaikken.

const ANTALL = 24;

// Fargekodene elevene bruker i pikselbildet
const FARGER = {
  ".": null,       // tom
  "r": "#d62828",  // rød
  "g": "#52b788",  // grønn
  "m": "#1b4332",  // mørkegrønn
  "h": "#ffffff",  // hvit
  "y": "#ffd60a",  // gul
  "b": "#7f4f24",  // brun
  "s": "#111111",  // svart
  "l": "#4895ef",  // blå
  "o": "#f77f00",  // oransje
  "p": "#ff8fab",  // rosa
  "a": "#adb5bd"   // grå
};

const deltakere = {};

// Elevfilene kaller denne funksjonen
function leggTil(elev) {
  if (typeof elev !== "object" || typeof elev.nr !== "number") {
    console.warn("leggTil fikk noe som ikke er et elev-objekt:", elev);
    return;
  }
  deltakere[elev.nr] = elev;
}

function tosifret(nr) {
  return String(nr).padStart(2, "0");
}

function lastScript(fil) {
  return new Promise((ferdig) => {
    const script = document.createElement("script");
    script.src = fil;
    script.onload = ferdig;
    script.onerror = () => {
      console.warn("Fant ikke " + fil);
      ferdig();
    };
    document.body.appendChild(script);
  });
}

function lastCss(fil) {
  const lenke = document.createElement("link");
  lenke.rel = "stylesheet";
  lenke.href = fil;
  document.head.appendChild(lenke);
}

function erTatt(elev) {
  return elev && typeof elev.navn === "string" && elev.navn.trim() !== "";
}

// Fordeler plassene i rader nedover treet: 2, 3, 4, 4, 5, 6 = 24
function plasseringer(antall) {
  const rader = [2, 3, 4, 4, 5, 6];
  const plasser = [];
  rader.forEach((iRaden, rad) => {
    const y = 0.24 + rad * 0.14;      // andel ned i treet
    const halvBredde = 0.5 * y * 0.85; // treet er bredere lenger ned
    for (let j = 0; j < iRaden; j++) {
      const x = 0.5 + halvBredde * (((j + 0.5) / iRaden) * 2 - 1);
      // Litt forskyvning annenhver rad så det ser mindre stivt ut
      const forskyvning = rad % 2 === 0 ? 0.01 : -0.01;
      plasser.push({ x: x + forskyvning, y: y });
    }
  });
  return plasser.slice(0, antall);
}

function tegnTre() {
  const lag = document.querySelector("#pyntLag");
  const plasser = plasseringer(ANTALL);

  for (let nr = 1; nr <= ANTALL; nr++) {
    const elev = deltakere[nr];
    const plass = plasser[nr - 1];

    const pynt = document.createElement("div");
    pynt.className = "pynt pynt-" + tosifret(nr);
    if (!erTatt(elev)) pynt.classList.add("ledig");
    pynt.style.left = plass.x * 100 + "%";
    pynt.style.top = plass.y * 100 + "%";

    const lapp = document.createElement("span");
    lapp.className = "lapp";
    lapp.textContent = erTatt(elev) ? elev.navn.slice(0, 15) : String(nr);
    pynt.appendChild(lapp);

    lag.appendChild(pynt);
  }
}

function tegnPiksler(elev, beholder) {
  const rader = Array.isArray(elev && elev.piksler) ? elev.piksler : [];

  for (let rad = 0; rad < 10; rad++) {
    const linje = typeof rader[rad] === "string" ? rader[rad] : "";
    if (erTatt(elev) && linje.length !== 10) {
      console.warn("Nr " + elev.nr + ", rad " + (rad + 1) + " har " + linje.length + " tegn, skal ha 10.");
    }
    for (let kol = 0; kol < 10; kol++) {
      const kode = linje[kol] || ".";
      const farge = FARGER[kode];
      if (farge === undefined) {
        console.warn("Nr " + elev.nr + " bruker ukjent fargekode: " + kode);
      }
      const piksel = document.createElement("div");
      if (farge) piksel.style.backgroundColor = farge;
      beholder.appendChild(piksel);
    }
  }
}

function tegnMosaikk() {
  const mosaikk = document.querySelector("#mosaikk");

  for (let nr = 1; nr <= ANTALL; nr++) {
    const elev = deltakere[nr];

    const flis = document.createElement("div");
    flis.className = "flis";
    if (!erTatt(elev)) flis.classList.add("ledig");

    const piksler = document.createElement("div");
    piksler.className = "piksler";
    if (erTatt(elev)) tegnPiksler(elev, piksler);

    // textContent, ikke innerHTML: teksten kommer fra andres filer (sikkerhet)
    const navn = document.createElement("p");
    navn.className = "flis-navn";
    navn.textContent = erTatt(elev) ? elev.navn.slice(0, 15) : "Nr " + nr + " ledig";

    const hilsen = document.createElement("p");
    hilsen.className = "flis-hilsen";
    hilsen.textContent = erTatt(elev) && typeof elev.hilsen === "string" ? elev.hilsen.slice(0, 40) : "";

    flis.append(piksler, navn, hilsen);
    mosaikk.appendChild(flis);
  }
}

async function start() {
  const lasting = [];
  for (let nr = 1; nr <= ANTALL; nr++) {
    lastCss("elever/" + tosifret(nr) + ".css");
    lasting.push(lastScript("elever/" + tosifret(nr) + ".js"));
  }
  await Promise.all(lasting);

  tegnTre();
  tegnMosaikk();

  let tatt = 0;
  for (let nr = 1; nr <= ANTALL; nr++) {
    if (erTatt(deltakere[nr])) tatt++;
  }
  document.querySelector("#teller").textContent =
    tatt + " av " + ANTALL + " har hengt opp pynt";
}

start();

// Legg ?live=60 bak adressen for å laste siden på nytt hvert 60. sekund
const live = new URLSearchParams(location.search).get("live");
if (live) setTimeout(() => location.reload(), Number(live) * 1000 || 60000);
