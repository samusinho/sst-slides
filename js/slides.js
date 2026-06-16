window.SLIDES = [
  {
    id: "portada",
    type: "title",
    title: "Pausas Activas",
    subtitle: "Salud y Seguridad en el Trabajo",
    company: "Grafitplast S.A.S.",
    slogan: "Peque\u00f1as pausas, grandes cambios",
    image: "assets/mascot.jpeg",
  },
  {
    id: "frecuencia",
    type: "frequency",
    title: "\u00bfCada cu\u00e1nto realizarlas?",
    items: [
      {
        icon: "\u23f1",
        text: "Realiza pausas activas de 5 a 10 minutos cada 2 horas de trabajo continuo.",
      },
      {
        icon: "\u{1f4a7}",
        text: "Hidr\u00e1tate constantemente durante tu jornada.",
      },
      {
        icon: "\u{1f9cd}",
        text: "Mant\u00e9n una postura correcta y usa ropa c\u00f3moda.",
      },
      {
        icon: "\u270b",
        text: "Evita movimientos bruscos y participa activamente.",
      },
    ],
    image: "assets/mascot.jpeg",
  },
  {
    id: "act-01",
    type: "exercise",
    number: 1,
    title: "Pausa Visual",
    tagline: "Cuida tus ojos",
    icon: "\u{1f441}",
    image: "assets/slides/act-01/act-01.PNG",
    video: "assets/slides/act-01/act-01.mp4",
    steps: [
      {
        name: "Regla 20-20-20",
        instruction:
          "Cada 20 minutos, mira un objeto a 6 metros de distancia durante 20 segundos.",
        reps: "Repetir durante la jornada",
        timer: { seconds: 20, label: "Mirar lejos" },
      },
      {
        name: "Movimiento lateral",
        instruction:
          "Mueve los ojos a la derecha y a la izquierda sin mover la cabeza.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Movimiento circular",
        instruction:
          "Realiza c\u00edrculos lentos con los ojos en ambas direcciones.",
        reps: "Repetir 5 veces",
      },
      {
        name: "Parpadeo consciente",
        instruction: "Parpadea lentamente para lubricar los ojos.",
        reps: "Repetir 15 veces",
      },
    ],
  },
  {
    id: "act-02",
    type: "exercise",
    number: 2,
    title: "Pausa de Cuello",
    tagline: "Libera la tensi\u00f3n",
    icon: "\u{1f504}",
    image: "assets/slides/act-02/act-02.PNG",
    video: [
      "assets/slides/act-02/act-02.mp4",
      "assets/slides/act-02/act-02-01.mp4",
    ],
    steps: [
      {
        name: "Inclinaci\u00f3n lateral",
        instruction: "Inclina la cabeza hacia cada hombro de forma suave.",
        reps: "Mantener 10 segundos por lado",
        timer: { seconds: 10, label: "Mantener" },
      },
      {
        name: "Flexi\u00f3n adelante y atr\u00e1s",
        instruction:
          "Lleva la barbilla al pecho y luego inclina la cabeza hacia atr\u00e1s lentamente.",
        reps: "Repetir 5 veces",
      },
      {
        name: "Rotaci\u00f3n cervical",
        instruction: "Gira la cabeza lentamente hacia cada lado.",
        reps: "Repetir 5 veces por lado",
      },
    ],
  },
  {
    id: "act-03",
    type: "exercise",
    number: 3,
    title: "Hombros y Brazos",
    tagline: "Alivia la tensi\u00f3n",
    icon: "\u{1f4aa}",
    image: "assets/slides/act-03/act-03.PNG",
    video: "assets/slides/act-03/act-03.mp4",
    steps: [
      {
        name: "Elevaci\u00f3n de hombros",
        instruction:
          "Eleva los hombros hacia las orejas y b\u00e1jalos lentamente.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Rotaci\u00f3n de hombros",
        instruction: "Rota los hombros hacia adelante y hacia atr\u00e1s.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Estiramiento de brazos",
        instruction:
          "Estira un brazo al frente y ay\u00fadate con la otra mano tirando suavemente.",
        reps: "Mantener 15 segundos por brazo",
        timer: { seconds: 15, label: "Estirar" },
      },
    ],
  },
  {
    id: "act-04",
    type: "exercise",
    number: 4,
    title: "Manos, Mu\u00f1ecas y Dedos",
    tagline: "Previene lesiones",
    icon: "\u270b",
    image: "assets/slides/act-04/act-04.PNG",
    video: [
      "assets/slides/act-04/act-04.mp4",
      "assets/slides/act-04/act-04-01.mp4",
    ],
    steps: [
      {
        name: "Rotaci\u00f3n de mu\u00f1ecas",
        instruction:
          "Rota las mu\u00f1ecas en c\u00edrculos hacia adentro y hacia afuera.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Apertura y cierre",
        instruction: "Abre y cierra las manos lentamente.",
        reps: "Repetir 15 veces",
      },
      {
        name: "Estiramiento de dedos",
        instruction:
          "Con la otra mano, tira suavemente de los dedos hacia atr\u00e1s.",
        reps: "Mantener 10 segundos",
        timer: { seconds: 10, label: "Estirar" },
      },
      {
        name: "Presi\u00f3n de palmas",
        instruction: "Une las palmas frente al pecho y presiona suavemente.",
        reps: "Mantener 10 segundos",
        timer: { seconds: 10, label: "Presionar" },
      },
    ],
  },
  {
    id: "act-05",
    type: "exercise",
    number: 5,
    title: "Espalda y Postura",
    tagline: "Mejora tu postura",
    icon: "\u{1fa91}",
    image: "assets/slides/act-05/act-05.PNG",
    video: "assets/slides/act-05/act-05.mp4",
    steps: [
      {
        name: "Rotaci\u00f3n de tronco",
        instruction:
          "Sentado, gira el torso a la derecha y a la izquierda sin mover los pies.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Estiramiento lateral",
        instruction:
          "Levanta un brazo y flexiona el torso hacia el lado opuesto.",
        reps: "Mantener 15 segundos por lado",
        timer: { seconds: 15, label: "Estirar" },
      },
      {
        name: "Encogimiento de espalda",
        instruction:
          "Encorva la espalda hacia adelante y ender\u00e9zate lentamente.",
        reps: "Repetir 10 veces",
      },
    ],
  },
  {
    id: "act-06",
    type: "exercise",
    number: 6,
    title: "Miembros Inferiores",
    tagline: "Activa tus piernas",
    icon: "\u{1f9b5}",
    image: "assets/slides/act-06/act-06.PNG",
    video: "assets/slides/act-06/act-06.mp4",
    steps: [
      {
        name: "Elevaci\u00f3n de rodillas",
        instruction: "Eleva las rodillas alternadamente.",
        reps: "10 veces cada pierna",
      },
      {
        name: "Sentadillas suaves",
        instruction: "Realiza sentadillas de forma lenta y controlada.",
        reps: "Repetir 10 veces",
      },
      {
        name: "Estiramiento de piernas",
        instruction:
          "Apoya el tal\u00f3n en una silla y estira la pierna hacia adelante.",
        reps: "Mantener 15 segundos cada pierna",
        timer: { seconds: 15, label: "Estirar" },
      },
      {
        name: "Rotaci\u00f3n de tobillos",
        instruction: "Rota los tobillos en c\u00edrculos en ambas direcciones.",
        reps: "10 veces por lado en cada pie",
      },
    ],
  },
  {
    id: "act-07",
    type: "rumba",
    number: 7,
    title: "Rumbaterapia",
    tagline: "\u00a1Mu\u00e9vete y disfruta!",
    icon: "\u{1f3b5}",
    image: "assets/slides/act-07/act-07.PNG",
    video: "assets/slides/act-07/act-07.mp4",
    description:
      "Baila al ritmo de tu m\u00fasica favorita durante 5 a 10 minutos.",
    benefits: [
      "Mejora el estado de \u00e1nimo",
      "Reduce el estr\u00e9s",
      "Activa tu energ\u00eda",
      "Fortalece el trabajo en equipo",
    ],
    timer: { seconds: 300, label: "Bailar" },
  },
  {
    id: "act-08",
    type: "mental",
    number: 8,
    title: "Juegos Mentales",
    tagline: "Activa tu mente",
    icon: "\u{1f9e9}",
    image: "assets/slides/act-08/act-08.PNG",
    video: "assets/slides/act-08/act-08.mp4",
    description:
      "Realiza din\u00e1micas breves para estimular la concentraci\u00f3n, la memoria y la creatividad.",
    activities: [
      "Dise\u00f1a en 1 minuto",
      "M\u00edmica publicitaria",
      "Encuentra el error",
      "Sopa de letras",
      "Retos de colores",
    ],
    benefits: [
      "Mejora la concentraci\u00f3n",
      "Fortalece la memoria",
      "Estimula la creatividad",
    ],
  },
  {
    id: "act-09",
    type: "relaxation",
    number: 9,
    title: "Relajaci\u00f3n y Meditaci\u00f3n",
    tagline: "Respira, relaja y recarga tu mente",
    icon: "\u{1f9d8}",
    image: "assets/slides/act-09/act-09.PNG",
    video: [
      "assets/slides/act-09/act-09.mp4",
      "assets/slides/act-09/act-09-01.mp4",
    ],
    steps: [
      {
        name: "Respiraci\u00f3n consciente",
        instruction: "Inhala 4 seg, ret\u00e9n 4 seg, exhala 4 seg.",
        reps: "Repetir 5 veces",
        breathing: true,
      },
      {
        name: "M\u00fasica relajante",
        instruction:
          "Escucha m\u00fasica suave durante 5 minutos y relaja tu cuerpo.",
        reps: "5 minutos",
        timer: { seconds: 300, label: "Relajar" },
      },
      {
        name: "Aromaterapia",
        instruction:
          "Usa aromas como lavanda, vainilla o c\u00edtricos para relajar la mente.",
        reps: "Durante la pausa",
      },
    ],
  },
  {
    id: "recomendaciones",
    type: "recommendations",
    title: "Recomendaciones Generales",
    slogan: "\u00a1Peque\u00f1as pausas, grandes cambios!",
    image: "assets/slides/recommendations.PNG",
    items: [
      "Realiza pausas de 5 a 10 minutos cada 2 horas.",
      "Hidr\u00e1tate constantemente.",
      "Mant\u00e9n una postura correcta.",
      "Usa ropa c\u00f3moda.",
      "Evita movimientos bruscos.",
      "Participa activamente.",
    ],
    benefits: [
      { icon: "\u{2764}\uFE0F", text: "Mejora tu salud f\u00edsica y mental" },
      { icon: "\u{1f4c8}", text: "Aumenta tu productividad" },
      { icon: "\u{1f6e1}\ufe0f", text: "Previene lesiones y enfermedades" },
      { icon: "\u{1f91d}", text: "Mejora el clima laboral" },
      { icon: "\u{1f4a1}", text: "Aumenta tu creatividad" },
    ],
  },
];
