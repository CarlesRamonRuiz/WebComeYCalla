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
