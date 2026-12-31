// Project category filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = target === "all" || card.dataset.category === target;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Copy email helper
const copyEmailBtn = document.getElementById("copyEmailHero");
const toast = document.getElementById("toast");

if (copyEmailBtn && toast) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("gavinjariwala97@gmail.com");
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2200);
    } catch {
      window.location.href = "mailto:gavinjariwala97@gmail.com";
    }
  });
}
