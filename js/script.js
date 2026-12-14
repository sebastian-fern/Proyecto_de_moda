document.querySelectorAll(".detail-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const details = button.closest(".product-card").querySelector(".product-details");
    const expanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!expanded));
    details.classList.toggle("open", !expanded);

    button.innerHTML = expanded
      ? "Ver detalles <span>＋</span>"
      : "Ocultar detalles <span>−</span>";
  });
});

document.querySelectorAll("#menu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#menu");

    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});