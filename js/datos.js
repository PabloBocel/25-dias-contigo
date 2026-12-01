export const CONFIG = {
  nombreNovia: "mi amor",
  firmaPorDefecto: "Con todo mi amor, Pablo Bocel",
  tituloPrincipal: "25 días contigo",
  subtituloPrincipal: "Pequeños sobres con recuerdos, juegos y sorpresas hechos para ti",
  telefonoWhatsApp: "",
  bloquearPorFecha: true,
  mesObjetivo: 11,
  anioObjetivo: 2026,
  fechaBaseDias: "2026-11-30",
  diasEnFechaBase: 966
};

export const MENSAJES_BLOQUEO = [
  "Todavía no toca abrir este sobre, tenme un poquito de paciencia",
  "Qué curiosa eres, este recuerdo se abre hasta su día",
  "Casi lo intentas, mejor guarda la sorpresa para cuando toque",
  "Este sobre sigue dormido, regresa cuando sea su fecha"
];

export const DIAS_ADVIENTO = [
  {
    dia: 1,
    tipo: "vale",
    temaSobre: "bosque",
    foto: "assets/fotos/foto-01.jpg",
    pieFoto: "Tu suéter crema, el mío verde y esa risa frente al espejo",
    titulo: "Empieza nuestro mes",
    carta: "Hoy arranca diciembre y quise armarte este rincón solo para nosotros. Ya llevamos 2 años y 8 meses juntos, esta foto es la primera que nos tomamos ya como pareja y me da tanta alegría verla, espero que a ti también te encante. Abre un sobre cada día y disfruta cada sorpresa.",
    firma: "Con todo mi amor, Pablo Bocel",
    vale: {
      titulo: "Vale por un abrazo largo de los que reinician el día",
      detalle: "Puedes cobrarlo en cualquier momento, sin prisa y con ganas",
      mensajeWhatsApp: "Amor, hoy quiero cobrar mi vale del día 1 por un abrazo largo de los que reinician el día"
    }
  },
  {
    dia: 2,
    tipo: "recuerdo",
    temaSobre: "salvia",
    foto: "assets/fotos/foto-02.jpg",
    pieFoto: "Tus ojitos chinitos cuando te ríes así",
    titulo: "Mi sonido favorito en el mundo",
    carta: "Esta foto me encanta porque no tiene pose ni filtro, somos simplemente nosotros riéndonos por alguna tontería. Recuerdo que fue un día que nos quedamos en el parqueo de la u, creo que nos quedamos bien dormidos esa vez. Me encanta pasar mi tiempo contigo porque siempre encontramos algo por qué reirnos.",
    spotifyUrl: "https://open.spotify.com/track/1sQrCwV8vvtYLqa0KQlwE9",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 3,
    tipo: "juego",
    subtipoJuego: "puzzle",
    temaSobre: "crema",
    foto: "assets/fotos/foto-08.jpg",
    fotoJuego: "assets/fotos/foto-08.jpg",
    instruccionJuego: "Toca 2 piezas para cambiarlas de lugar hasta armar nuestra foto",
    pieFoto: "Con la camisola de Guate y ese beso que lo dice todo",
    titulo: "Arma este momento nuestro",
    carta: "Lo lograste. Esta foto es de mis favoritas, la tengo como perfil en mis destacadas porque siento que salimos hermosos.",
    firma: "Te amo muchísimo, Pablo Bocel"
  },
  {
    dia: 4,
    tipo: "juego",
    subtipoJuego: "receta",
    temaSobre: "oliva",
    foto: "assets/fotos/foto-04.jpg",
    instruccionJuego: "Toca los 4 ingredientes para mezclar nuestra receta y abrir el recuerdo",
    recetaIngredientes: [
      "2 tazas de risas en cualquier lugar",
      "1 pizca de paciencia cuando toca improvisar",
      "Ganas de probar siempre cosas nuevas juntos",
      "Todo el cariño del mundo al gusto"
    ],
    pieFoto: "Llenos de harina pero orgullosos de nuestra pasta",
    titulo: "Cocinar contigo sabe mejor",
    carta: "Todavía me da risa acordarme de nosotros sosteniendo esas tiras de pasta como si fuéramos chefs expertos. Nuestra primera vez cocinando pasta fresca y nos quedó buenísima, además de que nos divertimos un montón. Me encanta que podamos hacer cosas nuevas juntos y que siempre nos salga algo bonito.",
    firma: "Con todo el corazón, Pablo"
  },
  {
    dia: 5,
    tipo: "vale",
    temaSobre: "menta",
    foto: "assets/fotos/foto-03.jpg",
    pieFoto: "En el sillón sin hacer nada y pasándola increíble",
    titulo: "Nuestro plan favorito no ocupa mucho",
    carta: "No nos hace falta un plan carísimo para pasarla bien. Sentarnos en un sillón a platicar y descansar pegaditos ya hace que valga la pena toda la semana.",
    firma: "Tuyo siempre, el amor de tu vida",
    vale: {
      titulo: "Vale por elegir película o serie sin reclamos",
      detalle: "Tú mandas en el control hoy y yo pongo las chucherías",
      mensajeWhatsApp: "Amor, hoy cobro mi vale del día 5 para elegir la película o serie que yo quiera"
    }
  },
  {
    dia: 6,
    tipo: "recuerdo",
    subtipoEspecial: "polaroidFlip",
    temaSobre: "bosque",
    foto: "assets/fotos/foto-06.jpg",
    pieFoto: "Toca la foto para ver la nota de atrás",
    notaAtras: "Si algún día nos volvemos viejitos, ojalá sigamos tomándonos fotos igual de chistosas sin que nos importe nada. Te amo muchísimo.",
    titulo: "Cero poses, pura confianza",
    carta: "Si alguien revisa nuestra galería no va a entender por qué tenemos fotos tan alocadas, pero a mí me encanta que podamos ser nosotros mismos y reírnos de lo que sea. Gracias por dejarme ser así contigo y por hacerme sentir tan cómodo.",
    firma: "Con todo mi amor, Pablo Bocel"
  },
  {
    dia: 7,
    tipo: "juego",
    subtipoJuego: "memoria",
    temaSobre: "salvia",
    foto: null,
    fotosMemoria: [
      "assets/fotos/foto-01.jpg",
      "assets/fotos/foto-02.jpg",
      "assets/fotos/foto-04.jpg",
      "assets/fotos/foto-08.jpg",
      "assets/fotos/foto-09.jpg",
      "assets/fotos/foto-13.jpg"
    ],
    instruccionJuego: "Encuentra las 6 parejas de nuestras fotos para abrir la carta",
    pieFoto: "6 pedacitos de nuestra historia",
    titulo: "Memoria de nuestros momentos",
    carta: "Qué bonita colección hemos ido juntando. Cada pareja que encontraste ahí tiene detrás una plática larga, risas, fotos repetidas 10 veces y momentos que no cambiaría por nada.",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 8,
    tipo: "recuerdo",
    subtipoEspecial: "buzon",
    temaSobre: "crema",
    foto: "assets/fotos/foto-05.jpg",
    pieFoto: "Tu carita probando lo que cocinamos juntos",
    titulo: "Al final sí nos quedó buenísima",
    carta: "Esta es la segunda parte del día de la pasta, ya sentados disfrutando lo que preparamos. Me encanta cómo te brillan los ojos cuando la comida está rica y cómo disfrutamos cada cosa nueva que probamos juntos.",
    buzonPregunta: "Qué otra cosa deberíamos cocinar juntos la próxima vez",
    buzonOpciones: [
      "Pizza casera desde cero",
      "Un postre de chocolate",
      "Sushi hecho por nosotros"
    ],
    firma: "Te ama muchísimo, Pablo Bocel"
  },
  {
    dia: 9,
    tipo: "recuerdo",
    temaSobre: "oliva",
    foto: "assets/fotos/foto-09.jpg",
    pieFoto: "Nuestro primer concierto juntos",
    titulo: "Contigo en el concierto de Álvaro Díaz",
    carta: "Ir contigo a ver a Álvaro Díaz, caminar entre tanta gente y saber que solo con voltear a verte ya estoy en mi lugar favorito es algo que guardo con muchísimo cariño. Ojalá sigamos cantando juntos en mil conciertos más.",
    cancion: {
      letra: "Un atardecer contigo no lo cambio por ninguno. Este es el amor del cual mi abuelito me hablaba, querer estar a tu lado hasta que el pelo esté lleno de canas.",
      autor: "Yoko, Álvaro Díaz"
    },
    spotifyUrl: "https://open.spotify.com/track/6dlZryuz7NIz20faRoZV4k",
    firma: "Con todo el corazón, Pablo"
  },
  {
    dia: 10,
    tipo: "rasca",
    temaSobre: "bosque",
    foto: "assets/fotos/foto-07.jpg",
    pieFoto: "Esa comida deliciosa con vista linda y tú guapísima",
    titulo: "10 días de diciembre juntos",
    carta: "Hoy llegamos al día 10 y no quería esperar hasta Navidad para darte algo especial. Quiero que vayamos juntos a buscar ese detalle que te encante y pasemos un rato bonito eligiéndolo. Raspa la tarjeta dorada de abajo con tu dedo.",
    firma: "Con todo mi amor, Pablo Bocel",
    vale: {
      titulo: "Vale especial para tu regalo",
      detalle: "Vamos juntos antes de Navidad para que escojas el regalo que tú quieras y te haga más feliz",
      mensajeWhatsApp: "Amor, acabo de raspar el día 10 y ya quiero coordinar cuándo vamos por mi regalo"
    }
  },
  {
    dia: 11,
    tipo: "juego",
    subtipoJuego: "frasco",
    temaSobre: "menta",
    foto: "assets/fotos/foto-22.jpg",
    frascoNotas: [
      "Cómo arrugas la nariz cuando algo te da mucha risa",
      "Tu manera tan bonita de cuidar a las personas y perritos que quieres",
      "Que contigo hasta ir a hacer un mandado se siente como cita",
      "Lo valiente y dedicada que eres con tus metas",
      "La paz inmediata que siento cada vez que me abrazas fuerte"
    ],
    instruccionJuego: "Toca el frasco 5 veces para sacar 5 razones reales por las que me encantas",
    pieFoto: "Tu suéter verde y tu ternura con los perritos",
    titulo: "El frasco de cosas que amo de ti",
    carta: "Podría llenar 10 frascos más y todavía me faltarían cosas por escribir. Ver la ternura con la que das cariño me enamora cada vez más, gracias por ser así conmigo.",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 12,
    tipo: "recuerdo",
    temaSobre: "salvia",
    foto: "assets/fotos/foto-11.jpg",
    pieFoto: "Abrigaditos de noche y con frío pero sonriendo",
    titulo: "Cuando cae la noche contigo",
    carta: "Me gustan muchísimo nuestras fotos de noche, sin producción, solo con sudadera y ganas de seguir platicando 5 minutitos más antes de despedirnos.",
    spotifyUrl: "https://open.spotify.com/track/3weNRklVDqb4Rr5MhKBR3D",
    firma: "Con todo el corazón, Pablo"
  },
  {
    dia: 13,
    tipo: "recuerdo",
    subtipoEspecial: "contador",
    temaSobre: "crema",
    foto: "assets/fotos/foto-19.jpg",
    pieFoto: "Tu brazo en mi hombro, mi lugar seguro",
    titulo: "979 días sumando recuerdos",
    carta: "Si hacemos cuentas exactas, llevamos 2 años y 8 meses sumando días que se pasaron rapidísimo y al mismo tiempo están llenos de historia. Muy pronto llegamos a los 1000 días y yo sigo igual de enamorado que al principio.",
    firma: "Tuyo siempre, el amor de tu vida"
  },
  {
    dia: 14,
    tipo: "juego",
    subtipoJuego: "revelar",
    temaSobre: "oliva",
    foto: "assets/fotos/foto-10.jpg",
    instruccionJuego: "Toca la foto borrosa 7 veces como una Polaroid hasta revelarla completa",
    pieFoto: "Qué guapos nos veíamos ese día elegante",
    titulo: "Cuarto oscuro Polaroid",
    carta: "Poco a poco se fue revelando una de las fotos donde más guapa te ves, aunque la verdad es que para mí te ves preciosa todos los días. Qué orgullo llegar a cualquier lugar tomado de tu mano.",
    firma: "Con todo mi amor, Pablo Bocel"
  },
  {
    dia: 15,
    tipo: "juego",
    subtipoJuego: "ruleta",
    temaSobre: "bosque",
    foto: null,
    ruletaOpciones: [
      {
        titulo: "Vale por un masaje relajante de pies o manos",
        detalle: "Para consentirte después de un día pesado",
        mensajeWhatsApp: "Hola amor, giré la ruleta del día 15 y me tocó un masaje de pies o manos"
      },
      {
        titulo: "Vale por 10 besos donde tú escojas",
        detalle: "Sin apuros y con derecho a repetir",
        mensajeWhatsApp: "Amor, la ruleta del día 15 dijo que me debes 10 besos donde yo escoja"
      },
      {
        titulo: "Vale por cumplir un antojo nocturno",
        detalle: "Lo que se te ocurra comer o tomar hoy, yo me encargo",
        mensajeWhatsApp: "Mi amor, en la ruleta del día 15 gané cumplir un antojo nocturno"
      },
      {
        titulo: "Vale por desayuno rico hecho o invitado por mí",
        detalle: "Con tu bebida favorita para arrancar bien el día",
        mensajeWhatsApp: "Hola amor, me gané en la ruleta del día 15 un desayuno rico"
      }
    ],
    instruccionJuego: "Gira la ruleta verde para descubrir qué vale te toca hoy",
    pieFoto: "La suerte está de tu lado hoy",
    titulo: "Ruleta de consentimientos",
    carta: "A mitad de mes tocaba ponerle un poco de emoción al calendario. Cualquiera que te haya tocado en la ruleta ya quedó guardado en tu billetera para cuando lo quieras cobrar.",
    firma: "Te ama muchísimo, Pablo Bocel"
  },
  {
    dia: 16,
    tipo: "recuerdo",
    temaSobre: "menta",
    foto: "assets/fotos/foto-16.jpg",
    pieFoto: "Compartiendo postre y sonrisas en nuestra cita",
    titulo: "Citas bonitas contigo",
    carta: "Me encantó esa salida nuestra comiendo postre con vista linda, tú tan guapa con esa blusita blanca y los 2 sonriendo sin prisa. Además faltan solo 2 días para empacar maletas e irnos a recorrer Izabal.",
    spotifyUrl: "https://open.spotify.com/track/3Rfav5b8YtiRLg5WgILSqM",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 17,
    tipo: "juego",
    subtipoJuego: "trivia",
    temaSobre: "salvia",
    foto: "assets/fotos/foto-17.jpg",
    triviaPreguntas: [
      {
        pregunta: "Con cuántos días juntos cerramos noviembre antes de empezar este calendario",
        opciones: ["966 días", "600 días", "1500 días"],
        correcta: 0
      },
      {
        pregunta: "Qué cocinamos juntos desde cero en nuestras fotos de delantal negro",
        opciones: ["Pizza dulce", "Pasta fresca", "Tacos al pastor"],
        correcta: 1
      },
      {
        pregunta: "Hacia dónde salimos de viaje mañana 18 de diciembre",
        opciones: ["Antigua", "Izabal", "Petén"],
        correcta: 1
      }
    ],
    instruccionJuego: "Responde estas 3 preguntas de nosotros para abrir tu sorpresa de antes del viaje",
    pieFoto: "Tarde soleada juntos y tu Pokébola en la mano",
    titulo: "Mini trivia de nosotros",
    carta: "Sabía que te las sabías todas. Mañana salimos temprano rumbo a Izabal a recorrer varios lugares juntos, descansa rico esta noche porque nos espera un viaje buenísimo.",
    firma: "Con todo el corazón, Pablo"
  },
  {
    dia: 18,
    tipo: "izabal",
    temaSobre: "izabal",
    foto: "assets/fotos/foto-12.jpg",
    pieFoto: "Del sol de Xetulhá a nuestra nueva ruta por Izabal",
    titulo: "Rumbo a Izabal contigo",
    carta: "Por fin llegó el día. Hoy arrancamos nuestro viaje recorriendo varios lugares de Izabal, y viendo esta foto nuestra bajo el sol me emociona pensar en todas las fotos nuevas que vamos a traer de regreso. Disfrutemos cada kilómetro juntos.",
    firma: "Con todo mi amor, Pablo Bocel",
    vale: {
      titulo: "Vale por tus snacks y bebidas favoritas en ruta",
      detalle: "Todo lo que se te antoje para el camino y el primer brindis al llegar",
      mensajeWhatsApp: "Amor, ya estamos en modo Izabal y cobro mi vale del día 18 de antojos para el viaje"
    }
  },
  {
    dia: 19,
    tipo: "izabal",
    temaSobre: "izabal",
    foto: "assets/fotos/foto-13.jpg",
    pieFoto: "Agua, cielo abierto y tú abrazada a mí",
    titulo: "Un día entero para nosotros en Izabal",
    carta: "Verte disfrutar el agua, el calorcito y todo ese verde alrededor me hace sentir el hombre más afortunado. Viajar contigo y mirar cómo te emocionas con cada paisaje es de mis cosas favoritas en el mundo.",
    spotifyUrl: "https://open.spotify.com/track/5WEF0icHWmAZBBMglBd599",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 20,
    tipo: "izabal",
    subtipoJuego: "sello",
    temaSobre: "izabal",
    foto: null,
    instruccionJuego: "Toca el botón dorado para sellar tu pasaporte de recuerdos de Izabal",
    pieFoto: "Pasaporte sellado en Izabal, diciembre juntos",
    titulo: "Gracias por este viaje tan bonito",
    carta: "Cerramos estos días recorriendo Izabal y me regreso con el corazón llenito de paisajes, risas y recuerdos contigo. Que este sea solo uno de muchísimos viajes más por delante.",
    firma: "Te ama muchísimo, Pablo Bocel",
    vale: {
      titulo: "Vale por un masaje relajante después del viaje",
      detalle: "Para consentirte al regresar y descansar después de tanto paseo",
      mensajeWhatsApp: "Mi amor, ya sellé mi pasaporte de Izabal y cobro el masaje relajante del día 20"
    }
  },
  {
    dia: 21,
    tipo: "juego",
    subtipoJuego: "estrellas",
    temaSobre: "crema",
    foto: "assets/fotos/foto-18.jpg",
    instruccionJuego: "Toca las 5 estrellas en orden del 1 al 5 para formar un corazón y abrir el recuerdo",
    pieFoto: "De noche y pegaditos frente a las hojas verdes",
    titulo: "Qué bien nos entendemos en todo",
    carta: "Hoy que repasamos lo vivido en Izabal me doy cuenta de lo fácil que es todo contigo hasta cuando toca madrugar o caminar bastante. Me encanta volver a casa y seguir abrazándote así de cerquita.",
    firma: "Con todo el corazón, Pablo"
  },
  {
    dia: 22,
    tipo: "juego",
    subtipoJuego: "atrapa",
    temaSobre: "oliva",
    foto: "assets/fotos/foto-14.jpg",
    instruccionJuego: "Atrapa 10 corazones navideños con tu dedo para desbloquear la foto del día",
    pieFoto: "Caras serias pero los cascanueces nos delatan",
    titulo: "Ya huele a Navidad en cada foto",
    carta: "Atrapaste los 10 corazones y desbloqueaste esta joya con los cascanueces atrás y nuestras caras de intentar vernos serios. Cada diciembre contigo se vuelve más especial que el anterior.",
    firma: "Con todo mi amor, Pablo Bocel"
  },
  {
    dia: 23,
    tipo: "juego",
    subtipoJuego: "deseos",
    temaSobre: "bosque",
    foto: "assets/fotos/foto-20.jpg",
    deseosLista: [
      {
        frente: "Promesa 1",
        reverso: "Seguir haciéndote reír hasta que te duelan los cachetes"
      },
      {
        frente: "Promesa 2",
        reverso: "Cuidarte, escucharte y apoyarte en cada sueño que tengas"
      },
      {
        frente: "Promesa 3",
        reverso: "Llevarte a muchos más lugares nuevos tomados de la mano"
      }
    ],
    instruccionJuego: "Toca las 3 tarjetas verdes para voltear mis deseos para nosotros",
    pieFoto: "Tu sonrisa hermosa entre pastel y perrito",
    titulo: "A 2 días de Navidad",
    carta: "Verte así de feliz rodeada de pastel, globos y perritos es lo que siempre quiero para ti. Más allá de cualquier fecha especial, lo que más valoro es tenerte en mi vida un martes cualquiera, platicando de cómo nos fue y soñando juntos.",
    firma: "Tuyo siempre, el amor de tu vida"
  },
  {
    dia: 24,
    tipo: "juego",
    subtipoJuego: "vela",
    temaSobre: "salvia",
    foto: "assets/fotos/foto-21.jpg",
    instruccionJuego: "Toca la velita para encender la luz de nuestra Nochebuena",
    pieFoto: "Tu sello de beso en mi cachete",
    titulo: "Feliz Nochebuena, mi vida",
    carta: "Llegamos al 24 y lo único que deseo esta noche es que tengas paz, alegría y que sientas cuánto te amo. Gracias por estar a mi lado y por dejarme marcas de besos que me alegran toda la noche.",
    firma: "Siempre tuyo, el amor de tu vida"
  },
  {
    dia: 25,
    tipo: "navidad",
    temaSobre: "navidad",
    foto: "assets/fotos/foto-15.jpg",
    pieFoto: "Acurrucados bajo la colcha navideña, mi lugar favorito",
    titulo: "Feliz Navidad, mi amor",
    carta: "Feliz Navidad. Esta foto abrazados bajo la colcha navideña es exactamente como me encanta estar contigo: calientito, en paz y sin querer soltarte. Espero de todo corazón que te haya gustado muchísimo tu regalo y cada uno de estos 25 sobres. Gracias por estos 991 días tan increíbles, te amo con toda el alma.",
    spotifyUrl: "https://open.spotify.com/track/14rZjW3RioG7WesZhYESso",
    firma: "Con todo mi amor, Pablo Bocel"
  }
];
