
export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/imagenes/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/imagenes/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/imagenes/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/imagenes/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/imagenes/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/imagenes/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  {
    id: 7,
    nombre: "Figuras de tagua",
    precio: 12.00,
    descripcion: "Figuras decorativas elaboradas artesanalmente con tagua.",
    imagen: "/imagenes/tagua.jpg",
    categoria: "Artesanía",
    destacado: false,
  },
  {
    id: 8,
    nombre: "Canasta tejida",
    precio: 15.00,
    descripcion: "Canasta artesanal elaborada con fibras naturales.",
    imagen: "/imagenes/canasta.jpg",
    categoria: "Decoración",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Máscara de madera",
    precio: 22.00,
    descripcion: "Máscara decorativa tallada artesanalmente en madera.",
    imagen: "/imagenes/mascara.jpg",
    categoria: "Decoración",
    destacado: false,
  },
];

// Crear una dirección amigable para cada categoría.
export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

// Obtener las categorías automáticamente desde los productos.
export const categorias = [
  ...new Set(productos.map((producto) => producto.categoria)),
];
