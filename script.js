const body = document.body;
const screenEl = document.getElementById("screen");
const dropBtn = document.getElementById("dropBtn");
const dropCountEl = document.getElementById("dropCount");
const degaussBtn = document.getElementById("degaussBtn");
const statusLog = document.getElementById("statusLog");
const signalReadout = document.getElementById("signalReadout");
const channelBadge = document.getElementById("channelBadge");
const scanlinesToggle = document.getElementById("scanlinesToggle");
const powerToggle = document.getElementById("powerToggle");
const clockEl = document.getElementById("clock");
const phosphorButtons = document.querySelectorAll("[data-set-phosphor]");

let drops = 0;
let powerOn = true;

function logMessage(message) {
  statusLog.textContent = `> ${message}`;
}

function updateReadout() {
  const mode = (body.dataset.phosphor || "green").toUpperCase();
  const scanlines = (body.dataset.scanlines || "on").toUpperCase();
  signalReadout.textContent = `MODE: ${mode} // SCANLINES: ${scanlines}`;
}

dropBtn.addEventListener("click", () => {
  drops += 1;
  dropCountEl.textContent = String(drops);
  const channelNum = String(((drops - 1) % 3) + 1).padStart(2, "0");
  channelBadge.textContent = `CH-${channelNum}`;
  logMessage(`KANPAI! SAKE BOMB #${drops} DROPPED — TUNED TO CH-${channelNum}.`);
});

degaussBtn.addEventListener("click", () => {
  screenEl.classList.remove("degaussing");
  void screenEl.offsetWidth;
  screenEl.classList.add("degaussing");
  logMessage("DEGAUSS COIL FIRED. CRT FIELD STABILIZED.");
});

phosphorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.setPhosphor;
    body.dataset.phosphor = mode;
    phosphorButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
    updateReadout();
    logMessage(`PHOSPHOR PROFILE SWITCHED TO ${mode.toUpperCase()}.`);
  });
});

scanlinesToggle.addEventListener("click", () => {
  const isOn = body.dataset.scanlines !== "off";
  body.dataset.scanlines = isOn ? "off" : "on";
  scanlinesToggle.textContent = isOn ? "Scanlines: OFF" : "Scanlines: ON";
  scanlinesToggle.classList.toggle("active", !isOn);
  updateReadout();
  logMessage(`SCANLINE OVERLAY ${isOn ? "DISABLED" : "ENABLED"}.`);
});

powerToggle.addEventListener("click", () => {
  powerOn = !powerOn;
  body.classList.toggle("power-off", !powerOn);
  powerToggle.textContent = powerOn ? "Power: ON" : "Power: STANDBY";
  powerToggle.classList.toggle("active", !powerOn);
  logMessage(powerOn ? "DISPLAY POWER RESTORED." : "DISPLAY ENTERED STANDBY MODE.");
});

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], { hour12: false });
}

updateReadout();
updateClock();
setInterval(updateClock, 1000);
