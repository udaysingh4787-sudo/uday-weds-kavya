document.addEventListener("DOMContentLoaded", () => {
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const audio = document.getElementById("weddingAudio");
  const button = document.getElementById("musicToggle");
  const label = document.getElementById("musicLabel");
  if (button && audio) {
    button.addEventListener("click", async () => {
      if (!audio.src) {
        label.textContent = "Music soon";
        return;
      }
      try {
        if (audio.paused) {
          await audio.play();
          label.textContent = "Pause";
        } else {
          audio.pause();
          label.textContent = "Music";
        }
      } catch (error) {
        label.textContent = "Tap again";
      }
    });
  }
});
