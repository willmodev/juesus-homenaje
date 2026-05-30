/* =============================================================
   "Mar eterno" — lógica de audio
   JS vanilla mínimo. Sin librerías. Nunca autoplay.
   ============================================================= */
(function () {
  "use strict";

  const audio = document.getElementById("homage-audio");
  const btn = document.getElementById("audio-btn");
  if (!audio || !btn) return;

  const hint = btn.querySelector(".audio-hint");

  // Refleja el estado de reproducción en la UI (clase glow, aria, texto).
  function setPlayingUI(isPlaying) {
    btn.classList.toggle("is-playing", isPlaying);
    btn.setAttribute("aria-pressed", String(isPlaying));
    if (hint) hint.textContent = isPlaying ? "Reproduciendo…" : "Toca para reproducir";
  }

  // Alterna play / pausa. El play() requiere gesto del usuario (este click).
  btn.addEventListener("click", function () {
    if (audio.paused) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(function () { setPlayingUI(true); })
          .catch(function () {
            // El navegador bloqueó la reproducción o falta el archivo.
            setPlayingUI(false);
            if (hint) hint.textContent = "No se pudo reproducir";
          });
      } else {
        setPlayingUI(true);
      }
    } else {
      audio.pause();
    }
  });

  // Sincroniza la UI con eventos reales del elemento de audio.
  audio.addEventListener("play", function () { setPlayingUI(true); });
  audio.addEventListener("pause", function () { setPlayingUI(false); });
  audio.addEventListener("ended", function () { setPlayingUI(false); });
})();
