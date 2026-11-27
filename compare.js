document.querySelectorAll("[data-compare]").forEach((comparison) => {
  const slider = comparison.querySelector(".comparison-slider");

  const render = () => {
    const inputShare = slider.valueAsNumber;
    comparison.style.setProperty("--split", `${inputShare}%`);
    slider.setAttribute("aria-valuetext", `${inputShare}% input, ${100 - inputShare}% LensBridge`);
  };

  slider.addEventListener("input", render);
  render();
  comparison.classList.add("interactive");
});

const resultsGallery = document.querySelector(".results-section");
if (resultsGallery) {
  const filters = [...resultsGallery.querySelectorAll("[data-system-filter]")];
  const systems = [...resultsGallery.querySelectorAll("[data-result-system]")];
  const count = resultsGallery.querySelector(".result-count");

  function showResults(selected) {
    filters.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === selected));
    });
    systems.forEach((system) => {
      system.hidden = system.dataset.resultSystem !== selected.dataset.systemFilter;
    });
    const active = document.getElementById(selected.getAttribute("aria-controls"));
    count.textContent = `${selected.textContent}: ${active.querySelectorAll("[data-compare]").length} comparisons`;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => showResults(button));
  });
  showResults(filters[0]);
  resultsGallery.classList.add("filter-ready");
}
