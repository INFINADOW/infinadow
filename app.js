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


// Unique-browser counter. A browser is counted once, even after refreshes or later visits.
// This is an approximate unique-visitor count, not a count of verified individual people.
const visitorCount = document.getElementById("visitor-count");
const visitorStorageKey = "infinadow_unique_visitor_v2";
async function loadVisitorCount() {
  if (!visitorCount) return;
  const base = "https://abacus.jasoncameron.dev";
  // A new namespace/key starts the public counter from zero.
  const namespace = "infinadow-m627jygzch-pixel-v2";
  const key = "unique-browsers";
  try {
    let alreadyCounted;
    try {
      alreadyCounted = localStorage.getItem(visitorStorageKey) === "1";
    } catch (_) {
      // If persistent storage is blocked, do not inflate the counter.
      throw new Error("Persistent browser storage unavailable");
    }
    const action = alreadyCounted ? "get" : "hit";
    const response = await fetch(`${base}/${action}/${namespace}/${key}`, {
      method: "GET",
      mode: "cors",
      cache: "no-store"
    });
    if (!response.ok) throw new Error("Counter service unavailable");
    const data = await response.json();
    const total = Number(data.value);
    if (!Number.isFinite(total)) throw new Error("Invalid counter response");
    if (!alreadyCounted) localStorage.setItem(visitorStorageKey, "1");
    visitorCount.textContent = new Intl.NumberFormat("ru-RU").format(total);
  } catch (_) {
    visitorCount.textContent = "UNAVAILABLE";
    const dot = document.querySelector(".counter-dot");
    if (dot) dot.style.background = "#d99a65";
  }
}
loadVisitorCount();
