/* ============================================================
   Pamasko — script.js
   ============================================================ */

(function () {
  "use strict";

  const CONFIG = {
    recipient: "Mabuting Puso",
    sender: "Antonio F. Tepace",
    qrLabel: "GCash / QR Pamasko",
    accountName: "Antonio F. Tepace",
    accountNumber: "09975720381",
    qrSrc: "qr%20image/gcash-qr.jpg",
    musicVolume: 0.45
  };

  const envelope      = document.getElementById("envelope");
  const letter        = document.getElementById("letter");
  const openBtn       = document.getElementById("openBtn");
  const replayBtn     = document.getElementById("replayBtn");
  const recipientEl   = document.getElementById("recipientName");
  const senderEl      = document.getElementById("senderName");
  const qrLabelEl     = document.getElementById("qrLabel");
  const accountNameEl = document.getElementById("accountName");
  const accountNumEl  = document.getElementById("accountNumber");
  const qrImage       = document.getElementById("qrImage");
  const copyBtn       = document.getElementById("copyBtn");
  const ambient       = document.getElementById("ambient");

  const bgMusic       = document.getElementById("bgMusic");
  const musicBtn      = document.getElementById("musicBtn");
  const musicIcon     = document.getElementById("musicIcon");
  const musicLabel    = document.getElementById("musicLabel");

  /* Optional URL personalization: ?to=Ate%20Maria&from=Antonio */
  const params   = new URLSearchParams(window.location.search);
  const toName   = params.get("to")   || CONFIG.recipient;
  const fromName = params.get("from") || CONFIG.sender;

  if (recipientEl)   recipientEl.textContent   = toName;
  if (senderEl)      senderEl.textContent      = fromName;
  if (qrLabelEl)     qrLabelEl.textContent     = CONFIG.qrLabel;
  if (accountNameEl) accountNameEl.textContent = CONFIG.accountName;
  if (accountNumEl)  accountNumEl.textContent  = CONFIG.accountNumber;
  if (qrImage)       qrImage.src               = CONFIG.qrSrc;

  /* ---------- MUSIC CONTROLS ---------- */
  function updateMusicUI(isPlaying) {
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-playing", isPlaying);
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
    if (musicIcon)  musicIcon.textContent  = isPlaying ? "♫" : "♪";
    if (musicLabel) musicLabel.textContent = isPlaying ? "Kanta: On" : "Kanta: Off";
  }

  async function playMusic() {
    if (!bgMusic) return;
    try {
      bgMusic.volume = CONFIG.musicVolume;
      await bgMusic.play();
      updateMusicUI(true);
    } catch (err) {
      updateMusicUI(false);
    }
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    updateMusicUI(false);
  }

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", function () {
      if (bgMusic.paused) {
        playMusic();
      } else {
        pauseMusic();
      }
    });
  }

  /* Warm floating lanterns / embers */
  if (ambient && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const count = 28;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      const size = 4 + Math.random() * 10;
      dot.style.width = size + "px";
      dot.style.height = size + "px";
      dot.style.left = Math.random() * 100 + "%";
      dot.style.animationDuration = 11 + Math.random() * 14 + "s";
      dot.style.animationDelay = -Math.random() * 20 + "s";
      dot.style.setProperty("--drift-x", (Math.random() * 120 - 60) + "px");
      dot.style.opacity = 0.35 + Math.random() * 0.5;
      ambient.appendChild(dot);
    }
  }

  /* Toast helper */
  let toastEl = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* Open envelope + start music */
  if (openBtn && envelope && letter) {
    openBtn.addEventListener("click", function () {
      playMusic(); // user click unlocks audio playback

      envelope.classList.add("is-closing");
      setTimeout(function () {
        envelope.hidden = true;
        envelope.classList.remove("is-closing");
        letter.hidden = false;
        letter.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 360);
    });
  }

  /* Close / replay */
  if (replayBtn && envelope && letter) {
    replayBtn.addEventListener("click", function () {
      letter.hidden = true;
      envelope.hidden = false;
      envelope.classList.add("is-closing");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          envelope.classList.remove("is-closing");
        });
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Copy GCash number */
  if (copyBtn && accountNumEl) {
    copyBtn.addEventListener("click", async function () {
      const text = accountNumEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast("Nakopya ang numero: " + text);
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("Nakopya ang numero: " + text);
        } catch (e) {
          showToast("Pindutin nang matagal upang kopyahin.");
        }
        document.body.removeChild(ta);
      }
    });
  }
})();