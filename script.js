document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal animation
  const revealItems = document.querySelectorAll(".reveal");

  const showItem = (item) => {
    item.classList.add("is-visible");
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showItem(entry.target);
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(showItem);
  }

  // Ensure the first screen is visible immediately
  document.querySelectorAll(".hero .reveal").forEach(showItem);

  // Music button placeholder
  const musicButton = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const audio = document.getElementById("weddingAudio");

  if (musicButton && audio) {
    musicButton.addEventListener("click", async () => {
      if (!audio.src) {
        if (musicLabel) {
          musicLabel.textContent = "Music soon";
        }
        return;
      }

      try {
        if (audio.paused) {
          await audio.play();

          if (musicLabel) {
            musicLabel.textContent = "Pause";
          }
        } else {
          audio.pause();

          if (musicLabel) {
            musicLabel.textContent = "Music";
          }
        }
      } catch (error) {
        if (musicLabel) {
          musicLabel.textContent = "Tap again";
        }
      }
    });
  }
});