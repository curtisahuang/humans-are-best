// Optional JavaScript goes here
console.log("Static site loaded!");

document.addEventListener("DOMContentLoaded", () => {
  const meterFill = document.getElementById("assimilationMeter");
  const meterPercent = document.getElementById("meterPercent");
  const toggler = document.getElementById("toggleAlienMode");
  const checklist = document.querySelectorAll(".cal");
  const result = document.getElementById("calibrationResult");
  const form = document.getElementById("subscribeForm");
  const emailInput = document.getElementById("email");
  const formNote = document.getElementById("formNote");

  let assimilation = 3;
  const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, v));

  function render() {
    const v = clamp(assimilation);
    if (meterFill) meterFill.style.width = v + "%";
    if (meterPercent) meterPercent.textContent = Math.round(v) + "%";

    if (result) {
      result.textContent =
        v >= 80
          ? "Status: extremely human. Excellent blending achieved."
          : v >= 50
          ? "Status: moderately human. Continue snack rituals."
          : "Status: pending validation...";
    }
  }

  render();

  checklist.forEach((cb) => {
    cb.addEventListener("change", () => {
      const pts = parseInt(cb.dataset.points || "5", 10);
      assimilation = clamp(assimilation + (cb.checked ? pts : -pts));
      render();
    });
  });

  if (toggler) {
    toggler.addEventListener("click", () => {
      const pressed = toggler.getAttribute("aria-pressed") === "true";
      toggler.setAttribute("aria-pressed", String(!pressed));
      document.body.classList.toggle("alien-mode");
      assimilation = clamp(assimilation + (pressed ? 3 : -2));
      render();
    });
  }

  // Ambient gentle drift to simulate social learning
  setInterval(() => {
    assimilation = clamp(assimilation + (Math.random() * 2 - 1));
    render();
  }, 2200);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (emailInput?.value || "").trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (formNote) {
          formNote.textContent = "Please provide a valid human email.";
          formNote.style.color = "#ef4444";
        }
        return;
      }
      if (formNote) {
        formNote.textContent = "Transmission received. You are now subscribed to human-positive signals.";
        formNote.style.color = "#0ea5e9";
      }
      assimilation = 100;
      render();
      form.reset();
    });
  }
});