// Marca en el menú la categoría que se está viendo
const enlaces = [...document.querySelectorAll(".categorias a")];
if (enlaces.length) {
  const barra = document.querySelector(".categorias");
  const secciones = enlaces.map(a => document.getElementById(a.hash.slice(1)));
  let ultima = null;
  const marcar = () => {
    let i = 0;
    secciones.forEach((s, n) => { if (s.getBoundingClientRect().top <= 180) i = n; });
    if (enlaces[i] === ultima) return;
    ultima?.removeAttribute("aria-current");
    ultima = enlaces[i];
    ultima.setAttribute("aria-current", "true");
    barra.scrollTo({ left: ultima.offsetLeft - 40 });
  };
  addEventListener("scroll", marcar, { passive: true });
  marcar();
}

// Efectos: cada bloque aparece cuando llega a la pantalla
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const bloques = document.querySelectorAll(".ancho h1, .ancho h2, .estrella, .plato, .lista, .cierre > *");
  const vigia = new IntersectionObserver(vistos => {
    vistos.filter(v => v.isIntersecting).forEach((v, i) => {
      v.target.style.setProperty("--d", Math.min(i, 4) * 0.09 + "s");
      v.target.classList.add("ver");
      vigia.unobserve(v.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  bloques.forEach(b => { b.classList.add("aparece"); vigia.observe(b); });
  document.documentElement.classList.add("fx");
}
