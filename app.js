const pages = [...document.querySelectorAll(".page")];
const navButtons = [...document.querySelectorAll(".nav-btn")];

function openPage(id) {
  pages.forEach(page => page.classList.toggle("active", page.id === id));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.page === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
navButtons.forEach(button => button.addEventListener("click", () => openPage(button.dataset.page)));
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => openPage(button.dataset.open)));

const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");
const commands = {
  HELP: "AVAILABLE COMMANDS\nHELP, STATUS, SHADOW, INFINITE, LORE, FILES, SECRET, ABOUT, CLEAR",
  STATUS: "SYSTEM: ONLINE\nDATABASE: ACTIVE\nARCHIVE VERSION: 2.1.0\nACCESS: VISITOR",
  SHADOW: "FILE 001\nNAME: SHADOW THE HEDGEHOG\nCLASSIFICATION: ULTIMATE LIFE FORM\nKNOWN ABILITY: CHAOS CONTROL",
  INFINITE: "FILE 002\nNAME: INFINITE\nKNOWN POWER SOURCE: PHANTOM RUBY\nORIGIN: SONIC FORCES",
  LORE: "UNIVERSE: INFINADOW\nTYPE: FAN INTERPRETATION\nTHEME: AN UNEXPECTED ALLIANCE\nOpen the UNIVERSE tab for the story.",
  FILES: "4 ARCHIVE DOCUMENTS AVAILABLE.\nOpen the ARCHIVE tab to inspect them.",
  SECRET: "HIDDEN FILE DETECTED.\nOpen the SECRET tab. Hint: the name of the Phantom Ruby user.",
  ABOUT: "INFINADOW FAN ARCHIVE\nVERSION 2.1.0\nUNOFFICIAL FAN PROJECT.",
};
function runCommand(raw) {
  const command = raw.trim().toUpperCase();
  if (!command) return;
  if (command === "CLEAR") {
    terminalOutput.textContent = "INFINADOW OS [Version 2.1.0]\nTerminal cleared.\n\nvisitor@infinadow:~$";
    return;
  }
  const answer = commands[command] || `COMMAND NOT FOUND: ${command}\nType HELP for available commands.`;
  terminalOutput.textContent += ` ${command}\n${answer}\n\nvisitor@infinadow:~$`;
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
document.getElementById("terminal-form").addEventListener("submit", event => {
  event.preventDefault();
  runCommand(terminalInput.value);
  terminalInput.value = "";
});
document.querySelectorAll("[data-command]").forEach(button => button.addEventListener("click", () => runCommand(button.dataset.command)));

const documents = {
  shadow: ["FILE 001", "Shadow the Hedgehog", "Официальный персонаж серии Sonic. Известен как Ultimate Life Form. Среди его способностей — Chaos Control. Отличается серьёзным и независимым характером."],
  infinite: ["FILE 002", "Infinite", "Персонаж Sonic Forces. Бывший наёмник, использующий силу Phantom Ruby. Его образ связан с темами силы, иллюзии и амбиций."],
  project: ["FILE 003", "Project Infinadow", "Фанатская концепция, объединяющая Shadow и Infinite в отдельной истории. Это самостоятельная интерпретация, не официальный сюжет SEGA."],
  encounter: ["FILE 004", "Unknown Encounter", "Вымышленная запись о встрече двух персонажей при необычных обстоятельствах. Этот материал относится к авторской фанатской линии."]
};
const documentView = document.getElementById("document-view");
document.querySelectorAll("[data-document]").forEach(button => {
  button.addEventListener("click", () => {
    const data = documents[button.dataset.document];
    document.getElementById("document-code").textContent = data[0];
    document.getElementById("document-title").textContent = data[1];
    document.getElementById("document-body").textContent = data[2];
    documentView.hidden = false;
    documentView.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
document.getElementById("close-document").addEventListener("click", () => documentView.hidden = true);

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-kind]").forEach(tile => {
      tile.hidden = filter !== "all" && tile.dataset.kind !== filter;
    });
  });
});

document.getElementById("secret-form").addEventListener("submit", event => {
  event.preventDefault();
  const valid = document.getElementById("secret-code").value.trim().toUpperCase() === "INFINITE";
  const message = document.getElementById("secret-message");
  message.textContent = valid ? "ACCESS GRANTED. DOCUMENT DECRYPTED." : "ACCESS DENIED. INVALID CODE.";
  message.style.color = valid ? "#8ce4ae" : "#e77b9e";
  document.getElementById("secret-file").hidden = !valid;
});


// Unique-browser counter. This counts browsers, not verified individual people.
// The site owner can permanently exclude their browser with ?counter=off.
const visitorCount = document.getElementById("visitor-count");
const visitorStorageKey = "infinadow_unique_visitor_v2";
const visitorOptOutKey = "infinadow_counter_owner_optout_v1";

async function loadVisitorCount() {
  if (!visitorCount) return;
  const base = "https://abacus.jasoncameron.dev";
  const namespace = "infinadow-m627jygzch-pixel-v2";
  const key = "unique-browsers";

  try {
    // Opening the opt-out URL saves the exclusion for future visits on this browser.
    if (new URLSearchParams(window.location.search).get("counter") === "off") {
      localStorage.setItem(visitorOptOutKey, "1");
      window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
    }

    const ownerOptedOut = localStorage.getItem(visitorOptOutKey) === "1";
    const alreadyCounted = localStorage.getItem(visitorStorageKey) === "1";
    const shouldCount = !ownerOptedOut && !alreadyCounted;
    const action = shouldCount ? "hit" : "get";

    const response = await fetch(`${base}/${action}/${namespace}/${key}`, {
      method: "GET",
      mode: "cors",
      cache: "no-store"
    });
    if (!response.ok) throw new Error("Counter service unavailable");

    const data = await response.json();
    const total = Number(data.value);
    if (!Number.isFinite(total)) throw new Error("Invalid counter response");

    if (shouldCount) localStorage.setItem(visitorStorageKey, "1");
    visitorCount.textContent = new Intl.NumberFormat("ru-RU").format(total);
  } catch (_) {
    visitorCount.textContent = "UNAVAILABLE";
    const dot = document.querySelector(".counter-dot");
    if (dot) dot.style.background = "#d99a65";
  }
}
loadVisitorCount();
