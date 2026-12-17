
export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
  { texto: "Contacto", href: "/contacto" },
];

export function esActivo(href, rutaActual) {
  if (href === "/") {
    return rutaActual === "/";
  }

  if (href === "/productos") {
    return (
      rutaActual.startsWith("/productos") ||
      rutaActual.startsWith("/producto/") ||
      rutaActual.startsWith("/categoria/")
    );
  }

  return rutaActual.startsWith(href);
}
