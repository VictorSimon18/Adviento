// Contenido editable de cada día. "foto" = ruta de la imagen; "lista" = elementos (puede ir vacía).
// Opcional: "texto" = mensaje.
const DIAS = {
  10: {
    foto: "img/dia-01.jpg",
    texto: [
      "Este regalo no tendría que hacértelo, pero veo que o lo hago yo o no lo vas a hacer tú.",
      "Faltarán cosas que tendremos que comprar, pero voy a poner lo necesario.",
      "Mira en la guantera."
    ],
    lista: []
  },
  4: {
    foto: "img/dia-02.jpg",
    cubrir: true,
    texto: [
      "Esta app no sé si te va a molar, pero me quedaba sin ideas.",
      "En principio este regalo iba a ser un vale como el de ayer, pero para una cena basura; pero como no necesitamos un vale para cenar 3 veces en el McDonald's a la semana, lo he querido cambiar.",
      "Este es el enlace para usarlo en Google directamente. Cuando lo veas, avísame y te ayudo a instalarlo bien."
    ],
    enlace: { url: "https://victorsimon18.github.io/AppGordos/", texto: "Abrir la app" },
    lista: []
  },
  9: {
    foto: "img/dia-03.jpg",
    cubrir: "center 70%",
    texto: [
      "Este regalo me ha costado pensar cómo hacerlo. La idea original la tenía desde el principio, pero justo ayer di con la tecla para que el regalo estuviera guay.",
      "Me ha costado hacerlo y espero que me haya quedado bien.",
      "Creo que va a estar bien para decorar el coche."
    ],
    lista: []
  },
  5: {
    foto: "img/dia-04.jpg",
    texto: [
      "Este regalo creo que me va a servir más a mí que a ti.",
      "Es un regalo para llevar en el coche y seguro que te pone de buen humor en esas noches que no tenemos nada que hacer y te me quedas medio dormida o te pones de mal humor.",
      "Cuando te pase a buscar, busca en el maletero."
    ],
    lista: []
  },
  20: {
    foto: "img/dia-05.jpg",
    vale: { ruta: "img/vale.svg", archivo: "vale-cervezas.png", alt: "Vale por varias cervezas o tintos (un solo uso, bueno, o varios)" },
    texto: [
      "Hoy es domingo y coincide con que hacemos 9 putos meses, así que ¿qué mejor regalo que irnos a echar unas cervezas o unos tintos para celebrarlo?",
      "Pulsa el botón para descargarte el vale."
    ],
    lista: []
  },
  13: {
    foto: "img/dia-06.jpg",
    texto: [
      "Según tú yo no quería esto, pero me parece bastante guay.",
      "Es un regalo de un solo uso, pero yo creo que nos durará un buen rato y nos va a provocar más de un enfado.",
      "A ver si estas Navidades podemos usarlo."
    ],
    lista: []
  },
  1: {
    foto: "img/dia-07.jpg",
    texto: [
      "Empezamos el calendario con este regalo que creo que me va a gustar más a mí que a ti.",
      "Sé que es una frikada, pero hacer 24 regalos sin gastarme 2000 euros no es fácil, y para algo me tiene que servir saber programar.",
      "Así que cuando nos veamos me dejas el móvil un momento y te enseñaré tu primer regalo."
    ],
    lista: []
  },
  18: {
    foto: "img/dia-08.jpg",
    texto: "Seguimos con los regalos de comida. Hace poco me hiciste una tú y la quiero intentar mejorar, a ver si adivinas el sabor.",
    lista: []
  },
  14: {
    foto: "img/dia-09.jpg",
    texto: [
      "Este es un regalo para que estés entretenida un ratico.",
      "Además, como idea, es algo que si me lo regalas a mí me molaría bastante; igual no el que vas a recibir tú, pero otro sí."
    ],
    lista: []
  },
  3: {
    foto: "img/dia-10.jpg",
    cubrir: "center 10%",
    vale: { ruta: "img/vale-peli.svg", archivo: "vale-peli.png", alt: "Vale por una peli, para cuando salga una peli guapa en el cine" },
    texto: "Hoy no creo que nos veamos, así que el regalo es más chill. Guárdatelo para cuando salga una peli guapa en el cine.",
    lista: []
  },
  11: {
    foto: "img/dia-11.jpg",
    texto: [
      "El regalo de hoy te va a servir mucho en esos días de coche en los que te me quedas medio dormida.",
      "Pega mucho con una cosa que compramos hace poco.",
      "Cuando nos veamos lo pruebas, que además hoy es un buen día para usarlo."
    ],
    lista: []
  },
  12: {
    foto: "img/dia-12.jpg",
    texto: [
      "Hacer 24 regalos es jodido y he tenido que pensar muchas tonterías.",
      "El de hoy es de esos que vas a abrir y te vas a descojonar pensando «¿para qué compro eso?», pero yo creo que te va a molar tajo.",
      "Como te dije ayer, también pega para las noches frías en el coche, pero también en casa."
    ],
    lista: []
  },
  6: {
    foto: "img/dia-13.jpg",
    texto: [
      "Ya se me escapó el domingo pasado que era un juego de mesa, pero bueno, a ver si podemos probarlo hoy.",
      "Me disculpo de antemano por todos los enfados que te vas a pillar por perder todo el rato."
    ],
    lista: []
  },
  7: {
    foto: "img/dia-14.jpg",
    texto: "En algún momento te tendrás que acabar la colección, y como con el bono cultural no te lo compraste, te lo regalo yo.",
    lista: []
  },
  15: {
    foto: "img/dia-15.jpg",
    vale: { ruta: "img/vale-cena-sushi.svg", archivo: "vale-cena-sushi.png", alt: "Vale por una cena de sushi, para canjear el viernes si quieres, viniendo a casa" },
    texto: [
      "Cambio de planes, hoy vas a tener este vale.",
      "Me vas a hacer sufrir un poco, pero yo creo que si me acostumbro a comer de esto te va a hacer feliz.",
      "Te lo doy hoy y así lo puedes canjear el viernes (si quieres) si vienes a casa."
    ],
    lista: []
  },
  16: {
    foto: "img/dia-16.jpg",
    cubrir: "center 30%",
    texto: "Abre el juego a ver si hay alguna actualización.",
    lista: []
  },
  17: {
    foto: "img/dia-17.jpg",
    texto: [
      "Esta app le vamos a dar buen uso yo creo.",
      "Mírala y a ver si te mola.",
      "Te tendré que ayudar a configurar la sincronización 🤓☝️"
    ],
    enlace: { url: "https://victorsimon18.github.io/AppPelis/?v=2", texto: "Abrir la app" },
    lista: []
  },
  8: {
    foto: "img/dia-18.jpg",
    texto: [
      "Luego, cuando acabemos de cenar y estemos tranquilos, te lo doy.",
      "Lo tengo hace un par de días y lo estoy pasando mal viéndolo y no pudiendo dártelo."
    ],
    lista: []
  },
  19: {
    foto: "img/dia-19.jpg",
    texto: [
      "Ya te regalé una de estas para tu cumple. Esta vez viene sin mensaje ñoño por detrás para que no te dé lache ponerla en tu habitación.",
      "Es una de mis fotos favoritas contigo."
    ],
    lista: []
  },
  2: {
    foto: "img/dia-20.jpg",
    texto: [
      "Cuando empecé a salir contigo dejé la ludopatía, pero este regalo tiene que ver con ella (en mayor o menor medida).",
      "Nos hemos dejado mucho dinero en esto (casi todo yo) y no se podía quedar así.",
      "Después del entreno nos vemos y te lo doy."
    ],
    lista: []
  },
  21: {
    foto: "img/dia-21.jpg",
    cubrir: "center 15%",
    texto: "Como sigo sin ser un experto en maquillaje, aunque cada vez sé más, prefiero regalarte esto, ya iremos un día a gastarla.",
    lista: []
  },
  22: {
    foto: "img/dia-22.jpg",
    cubrir: "center 10%",
    texto: [
      "El regalo de hoy es algo que se me hace difícil regalarte porque me da mucha vergüenza. Espero que nos podamos ver esta tarde y te lo pueda dar, si no otro día.",
      "Cuando estés en el coche abre el maletero y lo tendrás."
    ],
    lista: []
  },
  23: {
    foto: "img/dia-23.jpg",
    vale: { ruta: "img/vale-sushi.svg", archivo: "vale-sushi.png", alt: "Vale por sushi, a ver si consigues que me guste y no me ponga malo otra vez" },
    texto: [
      "Igual este es uno de los regalos que más ilusión te hace, pero yo tengo poca gana, pero por ti lo que sea.",
      "Úsalo y un día vamos al Carrefour, al Costco o a algún buffet y a ver si consigues que me guste y no me ponga malo otra vez."
    ],
    lista: []
  },
  24: {
    foto: "img/dia-24.jpg",
    texto: [
      "Último regalo del año, quería que fuera algo especial que te recordase a mí, espero poder verte hoy y dártelo.",
      "Te amo."
    ],
    lista: []
  }
};
