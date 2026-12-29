const games = [];

const icons = {
  car: '<svg viewBox="0 0 100 100"><path d="M18 58 25 41q2-5 8-6l26-4q6-1 10 4l13 15 8 4q4 2 4 6v9H7v-7q0-4 4-5z" fill="rgba(246,244,221,.94)"/><path d="m35 40-7 15h42L59 37z" fill="#3d5b70"/><path d="M10 63h82" stroke="#172432" stroke-width="4"/><circle cx="27" cy="72" r="8" fill="#172432"/><circle cx="73" cy="72" r="8" fill="#172432"/><circle cx="27" cy="72" r="3" fill="#c7f36b"/><circle cx="73" cy="72" r="3" fill="#c7f36b"/></svg>',
  moon: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="31" fill="#f4d8a0"/><circle cx="64" cy="38" r="30" fill="#52648d"/><path d="M22 73q15-18 27-1 11-15 29-4" fill="none" stroke="#d7efbd" stroke-width="5" stroke-linecap="round"/><path d="m22 28 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM73 65l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff3d6"/><circle cx="37" cy="56" r="3" fill="#f4d8a0"/><circle cx="70" cy="25" r="2" fill="#d7efbd"/></svg>',
  circuit: '<svg viewBox="0 0 100 100"><path d="M23 22h20v20H23zM57 22h20v20H57zM23 58h20v20H23zM57 58h20v20H57z" fill="none" stroke="#e8dfc5" stroke-width="4"/><path d="M43 32h14M33 42v16m34-16v16M43 68h14" fill="none" stroke="#c7f36b" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#f3a974"/><path d="M50 45v-8m5 13h9m-19 0h-9m14 5v8" stroke="#f3a974" stroke-width="3"/></svg>'
};

const coverStyles = [
  "linear-gradient(135deg, #235b68 0%, #25425d 49%, #633e73 100%)",
  "linear-gradient(145deg, #7777ab 0%, #394a70 53%, #243849 100%)",
  "linear-gradient(140deg, #ba7654 0%, #7c5154 44%, #393a5f 100%)"
];
const artNames = Object.keys(icons);
const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#search");
const emptyState = document.querySelector("#empty-state");
const catalogError = document.querySelector("#catalog-error");
const filterButtons = [...document.querySelectorAll(".filter")];
const dialog = document.querySelector("#game-dialog");
let currentFilter = "all";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function normalizeRepoUrl(value, index) {
  if (value === undefined || value === "") return "";
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`El enlace del juego ${index + 1} no es una URL válida de GitHub.`);
  }
  if (url.protocol !== "https:" || url.hostname !== "github.com" ||
      !/^\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(url.pathname)) {
    throw new Error(`El enlace del juego ${index + 1} debe tener el formato https://github.com/usuario/repositorio.`);
  }
  return `https://github.com${url.pathname.replace(/\/$/, "")}`;
}

function normalizeGame(game, index) {
  if (!game || typeof game !== "object" || Array.isArray(game)) {
    throw new Error(`El juego ${index + 1} debe ser un objeto en games.json.`);
  }
  const repo = normalizeRepoUrl(game.repo, index);
  const repositoryName = repo.split("/").pop();
  const title = typeof game.title === "string" && game.title.trim()
    ? game.title.trim()
    : repositoryName
      ? repositoryName.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
      : `Nuevo juego ${index + 1}`;
  const id = typeof game.id === "string" && game.id.trim()
    ? game.id.trim()
    : `${repo.split("/").slice(-2).join("-") || `game-${index + 1}`}`;

  return {
    id,
    title,
    type: game.type === "Experimento" ? "Experimento" : "Juego",
    genre: typeof game.genre === "string" && game.genre.trim() ? game.genre.trim() : "Proyecto en GitHub",
    status: typeof game.status === "string" && game.status.trim() ? game.status.trim() : "Repositorio",
    description: typeof game.description === "string" && game.description.trim()
      ? game.description.trim()
      : `Explora el repositorio de ${repositoryName || title} en GitHub.`,
    art: artNames.includes(game.art) ? game.art : artNames[index % artNames.length],
    cover: typeof game.cover === "string" && game.cover.trim() ? game.cover.trim() : coverStyles[index % coverStyles.length],
    repo
  };
}

function renderGames() {
  grid.innerHTML = games.map((game, index) => `
    <article class="game-card" data-id="${escapeHtml(game.id)}" data-type="${game.type === "Juego" ? "games" : "experiments"}" style="--cover:${escapeHtml(game.cover)}">
      <div class="cover">
        <span class="cover-number">OL / 0${index + 1}</span>
        <div class="cover-art" aria-hidden="true">${icons[game.art]}</div>
        <span class="cover-tag">${escapeHtml(game.status)}</span>
      </div>
      <div class="card-info">
        <div class="card-topline"><span class="card-type">${escapeHtml(game.type)}</span><span class="card-status">${escapeHtml(game.status)}</span></div>
        <h3>${escapeHtml(game.title)}</h3>
        <p class="card-description">${escapeHtml(game.description)}</p>
        <div class="card-bottom">
          <span>${escapeHtml(game.genre)}</span>
          <div class="card-actions">
            ${game.repo ? `<a class="repo-link" href="${escapeHtml(game.repo)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
            <button class="open-card" type="button" data-open="${escapeHtml(game.id)}" aria-label="Ver detalles de ${escapeHtml(game.title)}">Detalles <span aria-hidden="true">↗</span></button>
          </div>
        </div>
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
  link.hidden = !game.repo;
  if (game.repo) link.href = game.repo;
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

async function loadGames() {
  try {
    const response = await fetch("./games.json");
    if (!response.ok) throw new Error(`No se pudo cargar games.json (${response.status}).`);
    const catalog = await response.json();
    if (!Array.isArray(catalog)) throw new Error("games.json debe contener una lista de juegos.");
    games.push(...catalog.map(normalizeGame));
    renderGames();
  } catch (error) {
    console.error("No se pudo cargar el catálogo:", error);
    catalogError.hidden = false;
    catalogError.textContent = `No se pudo cargar el catálogo: ${error.message}`;
    document.querySelector("#game-count").textContent = "—";
  }
}
loadGames();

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
