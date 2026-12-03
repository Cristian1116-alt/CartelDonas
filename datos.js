/* =====================================================================
   DATOS Y TEXTOS EDITABLES DE TODO EL SITIO
   Cambia aquí números, textos, precios y fotos. Todas las páginas leen
   este archivo. Lo que diga [PENDIENTE: ...] se muestra tal cual en la
   página (resaltado en amarillo) hasta que lo reemplaces.
   ===================================================================== */

// WhatsApp de pedidos (solo números, con 57 adelante).
const WHATSAPP_PEDIDOS = "573052227062";
const WHATSAPP_PEDIDOS_VISIBLE = "+57 305 222 7062";

// WhatsApp para "Únete al Cartel" (quienes quieren ayudar a vender).
const WHATSAPP_UNETE = "573148765567";

const INSTAGRAM = "elcarteldelasdonas_";

const PRECIO = 5000;

// Aviso de atención y entregas.
const AVISO_ATENCION = "Atención 24/7";
const AVISO_ENTREGAS = "Pide tu domicilio el día anterior, antes de las 2:00 p. m., para confirmar disponibilidad.";
const DOMICILIO = "Domicilio: $3.000 en Cali, Palmira y Yumbo.";

// Medios de pago.
const PAGOS_TEXTO = "Efectivo y Nequi.";
const PAGOS_PENDIENTE = ""; // deja "" cuando esté confirmado

// Menú (el mismo en todas las páginas).
const MENU = [
  { href: "index.html", texto: "Inicio" },
  { href: "cajas.html", texto: "Catálogo" },
  { href: "puntos.html", texto: "Puntos físicos" },
  { href: "universidades.html", texto: "Universidades" },
  { href: "donaciones.html", texto: "Nuestra labor" },
  { href: "unete.html", texto: "Únete" }
];

// Puntos físicos.
// direccion: la dirección exacta. Se muestra con un botón "Cómo llegar" que abre Google Maps.
// mapa: (opcional) lo que se busca en Google Maps si no hay dirección exacta.
const PUNTOS = [
  { nombre: "El Limonar", direccion: "Carrera 66a # 11-71", horario: "9:00 a. m. a 2:00 p. m., sábados", detalle: "" },
  { nombre: "Piscinas Alberto Galindo", mapa: "Piscinas Olímpicas Alberto Galindo", horario: "9:00 a. m. a 2:00 p. m., sábados", detalle: "" },
  { nombre: "Parque del Ingenio", direccion: "Carrera 83 con Calle 14", horario: "9:00 a. m. a 2:00 p. m., domingos", detalle: "Por el semáforo." }
];
const DOMIS_FINDE = "Sábados y domingos hacemos domicilios hasta las 4:00 p. m.";

// Universidades donde venden.
const UNIVERSIDADES = [
  "Universidad Santiago de Cali", "Universidad del Valle", "IUPC", "Universidad Camacho",
  "Bellas Artes", "ICESI", "Javeriana"
];

// Los dos botones de la página de universidades.
const UNIVERSIDADES_BOTONES = {
  vender: {
    titulo: "¿Y tú dónde quieres vender?",
    texto: "Sé parte del Cartel de las Donas.",
    boton: "Quiero vender"
  },
  domi: {
    titulo: "Domi en la U",
    texto: "Escríbenos y te decimos qué día vendemos en tu universidad.",
    boton: "Escríbenos",
    mensaje: "Hola, ¿qué día venden en mi universidad? Estudio en: "
  }
};

// Únete al Cartel.
const UNETE = {
  titulo: "Únete al Cartel",
  texto: "¿Quieres emprender y no sabes cómo empezar? Sé parte del Cartel de las Donas. ¡Escríbenos!",
  // Viñetas (tomadas del volante "¿Quieres generar ingresos?").
  puntos: [
    "Emprende mientras estudias",
    "Donas frescas e irresistibles",
    "No necesitas experiencia: te enseñamos cómo vender",
    "Tú eliges tu horario",
    "Fácil, rápido y rentable"
  ],
  mensaje: "Hola, quiero emprender y ser parte del Cartel de las Donas.",
  pendiente: "" // si hay algo por confirmar, escríbelo aquí como "[PENDIENTE: ...]"
};

// Nuestra labor (donaciones.html). Solo muestra la labor: sin botones ni cifras.
const LABOR = {
  titulo: "Nuestra labor",
  texto: [
    "En El Cartel también compramos donas para donarlas. Creemos que compartir algo dulce es una forma sencilla de acompañar a otros.",
    "Aquí guardamos algunos momentos de esa labor."
  ]
};

// Fotos de la labor: pon los archivos en img/ con estos nombres.
// IMPORTANTE: nunca fotos con rostros de niños ni de beneficiarios, ni fotos
// que muestren la situación de alguien de forma humillante. Mejor manos, cajas, donas.
// Mientras una foto no exista, se ve un recuadro con el aviso de pendiente.
const FOTOS_LABOR = [
  { img: "img/donacion-1.jpg", pie: "Dona donas, con mucho amor" },
  { img: "img/donacion-2.jpg", pie: "Una caja llena para compartir" },
  { img: "img/donacion-3.jpg", pie: "Algo dulce para cada uno" }
];
// Video corto de la labor (sin sonido). Deja video: "" para no mostrarlo.
const VIDEO_LABOR = { video: "img/labor-video.mp4", poster: "img/labor-video.jpg", pie: "Una tarde de donas compartidas" };
const AVISO_FOTOS_LABOR = "[PENDIENTE: fotos de la labor]";

// Donas por sabor. Para poner la foto de un sabor, agrégala en FOTOS, por ejemplo: Arequipe: "img/arequipe.jpg".
const FOTOS = {
  Arequipe: "img/arequipe.jpg",
  Chantilly: "img/chantilly.jpg",
  Chocobruce: "img/chocobruce.jpg",
  Chocochantilly: "img/chocochantilly.jpg",
  Chocolate: "img/chocolate.jpg",
  "ChocoManí": "img/chocomani.jpg",
  Chocopepitas: "img/chocopepitas.jpg",
  Fresa: "img/fresa.jpg",
  "Maracuyá": "img/maracuya.jpg",
  Mora: "img/mora.jpg"
};
const SABORES = ["Arequipe", "Chantilly", "Chocobruce", "Chocochantilly", "Chocolate", "ChocoManí", "Chocopepitas", "Fresa", "Maracuyá", "Mora"];

const PASTELES = [
  { id: "pastel-pollo", nombre: "Pastel de pollo", desc: "Hojaldre dorado relleno de pollo.", img: "img/pasteles.jpg" },
  { id: "pastel-jyq", nombre: "Pastel de jamón y queso", desc: "Hojaldre dorado relleno de jamón y queso.", img: "img/pasteles.jpg" }
];

// Cajas: se piden directo por WhatsApp, fuera del carrito.
const CAJAS = [
  { nombre: "CAJA x 6", precio: 30000, desc: "6 donas para antojarse.", img: "img/caja-x6.jpg" },
  { nombre: "CAJA x 22", precio: 100000, desc: "22 donas para la oficina o la familia.", img: "img/caja-x22.jpg" },
  { nombre: "CAJA x 30", precio: 135000, desc: "30 donas para la fiesta.", img: "img/caja-x30.jpg" },
  { nombre: "CAJA Pasteles y Donas", precio: 100000, desc: "Lo dulce y lo salado en una sola caja.", img: "img/caja-pasteles-donas.jpg" },
  { nombre: "DONATÓN x 100", precio: 430000, desc: "50 donas y 50 pasteles para eventos grandes.", img: "img/donaton-x100.jpg", destacada: true }
];
