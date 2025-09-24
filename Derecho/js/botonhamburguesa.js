// /js/menu.js
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu-hamburguesa");

  if (!toggle || !menu) return;

  // abrir / cerrar
  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    menu.classList.toggle("open");
  });

  // evitar que al hacer click dentro del menú se cierre
  menu.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  // cerrar al hacer click fuera
  document.addEventListener("click", function () {
    if (menu.classList.contains("open")) {
      menu.classList.remove("open");
    }
  });

  // cerrar con Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      menu.classList.remove("open");
    }
  });
});
