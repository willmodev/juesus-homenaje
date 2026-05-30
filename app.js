/* =============================================================
   "Mar eterno" — lógica de audio
   JS vanilla mínimo. Sin librerías.
   El audio con sonido no puede sonar en móvil sin un gesto del
   usuario: por eso una pantalla de entrada captura ese primer
   toque, inicia la música y revela la página.
   ============================================================= */
(function () {
  "use strict";

  const audio = document.getElementById("homage-audio");
  const btn = document.getElementById("audio-btn");
  const intro = document.getElementById("intro");
  if (!audio || !btn) return;

  // Refleja el estado de reproducción en la UI (ecualizador, aria).
  function setPlayingUI(isPlaying) {
    btn.classList.toggle("is-playing", isPlaying);
    btn.setAttribute("aria-pressed", String(isPlaying));
    btn.setAttribute("aria-label", isPlaying ? "Pausar homenaje" : "Reproducir homenaje");
  }

  // Inicia la reproducción. Debe llamarse dentro de un gesto del usuario.
  function startPlayback() {
    const p = audio.play();
    if (p && typeof p.then === "function") {
      return p.then(function () { setPlayingUI(true); });
    }
    setPlayingUI(true);
    return Promise.resolve();
  }

  // Oculta la pantalla de entrada con un fundido suave.
  function hideIntro() {
    if (!intro) return;
    intro.classList.add("hide");
    window.setTimeout(function () {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
    }, 850);
  }

  // ----- Pantalla de entrada: primer toque = sonido + revelar -----
  if (intro) {
    intro.addEventListener("click", function () {
      startPlayback().catch(function () {});
      hideIntro();
    });
  }

  // Por si el navegador permite autoplay (escritorio): suena y oculta la intro.
  startPlayback().then(hideIntro).catch(function () {
    /* bloqueado: esperamos el toque en la pantalla de entrada */
  });

  // ----- Botón inferior: pausar / reanudar -----
  btn.addEventListener("click", function () {
    if (audio.paused) {
      startPlayback().catch(function () {});
    } else {
      audio.pause();
    }
  });

  // Sincroniza la UI con los eventos reales del elemento de audio.
  audio.addEventListener("play", function () { setPlayingUI(true); });
  audio.addEventListener("pause", function () { setPlayingUI(false); });
  audio.addEventListener("ended", function () { setPlayingUI(false); });
})();
