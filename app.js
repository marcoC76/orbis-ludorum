const games = [
  {
    id: "neon-drift",
    title: "Neón Drift",
    type: "Juego",
    genre: "Carreras · Arcade",
    status: "En desarrollo",
    description: "Cruza una ciudad eléctrica a toda velocidad y encuentra tu propia línea de carrera.",
    art: "car",
    cover: "linear-gradient(135deg, #235b68 0%, #25425d 49%, #633e73 100%)",
    link: ""
  },
  {
    id: "lumenvale",
    title: "Lumenvale",
    type: "Juego",
    genre: "Aventura · Exploración",
    status: "Prototipo",
    description: "Sigue pequeñas luces a través de un valle olvidado y descubre qué las mantiene encendidas.",
    art: "moon",
    cover: "linear-gradient(145deg, #7777ab 0%, #394a70 53%, #243849 100%)",
    link: ""
  },
  {
    id: "circuito-cero",
    title: "Circuito Cero",
    type: "Experimento",
    genre: "Puzzle · Lógica",
    status: "Experimento",
    description: "Conecta una red de energía con movimientos limitados y cambia las reglas del tablero.",
    art: "circuit",
    cover: "linear-gradient(140deg, #ba7654 0%, #7c5154 44%, #393a5f 100%)",
    link: ""
  }
];

const icons = {
  car: '<svg viewBox="0 0 100 100"><path d="M18 58 25 41q2-5 8-6l26-4q6-1 10 4l13 15 8 4q4 2 4 6v9H7v-7q0-4 4-5z" fill="rgba(246,244,221,.94)"/><path d="m35 40-7 15h42L59 37z" fill="#3d5b70"/><path d="M10 63h82" stroke="#172432" stroke-width="4"/><circle cx="27" cy="72" r="8" fill="#172432"/><circle cx="73" cy="72" r="8" fill="#172432"/><circle cx="27" cy="72" r="3" fill="#c7f36b"/><circle cx="73" cy="72" r="3" fill="#c7f36b"/></svg>',
  moon: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="31" fill="#f4d8a0"/><circle cx="64" cy="38" r="30" fill="#52648d"/><path d="M22 73q15-18 27-1 11-15 29-4" fill="none" stroke="#d7efbd" stroke-width="5" stroke-linecap="round"/><path d="m22 28 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM73 65l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff3d6"/><circle cx="37" cy="56" r="3" fill="#f4d8a0"/><circle cx="70" cy="25" r="2" fill="#d7efbd"/></svg>',
  circuit: '<svg viewBox="0 0 100 100"><path d="M23 22h20v20H23zM57 22h20v20H57zM23 58h20v20H23zM57 58h20v20H57z" fill="none" stroke="#e8dfc5" stroke-width="4"/><path d="M43 32h14M33 42v16m34-16v16M43 68h14" fill="none" stroke="#c7f36b" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#f3a974"/><path d="M50 45v-8m5 13h9m-19 0h-9m14 5v8" stroke="#f3a974" stroke-width="3"/></svg>'
};

const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#search");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter")];
const dialog = document.querySelector("#game-dialog");
let currentFilter = "all";

function renderGames() {
  grid.innerHTML = games.map((game, index) => `
    <article class="game-card" data-id="${game.id}" data-type="${game.type === "Juego" ? "games" : "experiments"}" style="--cover:${game.cover}">
      <div class="cover">
        <span class="cover-number">OL / 0${index + 1}</span>
        <div class="cover-art" aria-hidden="true">${icons[game.art]}</div>
        <span class="cover-tag">${game.status}</span>
      </div>
      <div class="card-info">
        <div class="card-topline"><span class="card-type">${game.type}</span><span class="card-status">${game.status}</span></div>
        <h3>${game.title}</h3>
        <p class="card-description">${game.description}</p>
        <div class="card-bottom"><span>${game.genre}</span><button class="open-card" type="button" data-open="${game.id}" aria-label="Ver detalles de ${game.title}">Detalles <span aria-hidden="true">↗</span></button></div>
      </div>
    </article>
  `).join("");
  applyFilters();
}

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visible = 0;
  for (const card of grid.children) {
    const game = games.find((item) => item.id === card.dataset.id);
    const matchesType = currentFilter === "all" || card.dataset.type === currentFilter;
    const matchesQuery = `${game.title} ${game.genre} ${game.description}`.toLocaleLowerCase("es").includes(query);
    const show = matchesType && matchesQuery;
    card.hidden = !show;
    visible += Number(show);
  }
  document.querySelector("#game-count").textContent = `${visible.toString().padStart(2, "0")} / ${games.length.toString().padStart(2, "0")}`;
  emptyState.hidden = visible > 0;
}

function openGame(id) {
  const game = games.find((item) => item.id === id);
  if (!game) return;
  document.querySelector("#dialog-title").textContent = game.title;
  document.querySelector("#dialog-category").textContent = `PROYECTO / ${game.type.toUpperCase()}`;
  document.querySelector("#dialog-description").textContent = game.description;
  document.querySelector("#dialog-genre").textContent = game.genre;
  document.querySelector("#dialog-status").textContent = game.status;
  const art = document.querySelector("#dialog-art");
  art.style.setProperty("--cover", game.cover);
  art.innerHTML = `<div class="cover-art">${icons[game.art]}</div>`;
  const link = document.querySelector("#dialog-link");
  link.hidden = !game.link;
  if (game.link) link.href = game.link;
  dialog.showModal();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open]");
  if (button) openGame(button.dataset.open);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#explore-button").addEventListener("click", () => {
  document.querySelector("#library").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

const clock = document.querySelector("#clock");
function updateClock() {
  clock.textContent = new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}
updateClock();
setInterval(updateClock, 60_000);
document.querySelector("#year").textContent = new Date().getFullYear();
renderGames();

let installPrompt;
const installButton = document.querySelector("#install-button");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("No se pudo registrar el service worker:", error);
    });
  });
}
