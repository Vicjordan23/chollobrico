import type { PreguntaFrecuente } from "@/core";

/**
 * Guía propia de cada categoría del menú lateral (/comparativas/<id>): qué es, para qué sirve, compatibilidad,
 * uso, qué mirar al comprar y preguntas frecuentes. Regla: nada de pruebas propias, notas ni cifras inventadas.
 * Lo que depende del fabricante o del manual de la máquina se dice así.
 */
export interface GuiaCategoria {
  titulo: string;
  descripcion: string;
  queEs: string[];
  paraQue: string[];
  compatibilidad: string;
  /** Orientativo: si vale para quien empieza o pide práctica. */
  dificultad: string;
  pasos: string[];
  /** Advertencia destacada (seguridad, normativa, manual de la máquina). */
  aviso?: string;
  queMirar: string[];
  preguntas: PreguntaFrecuente[];
  /** Otras categorías relacionadas (ids de comparativas). */
  relacionadas: string[];
  /** Guías relacionadas (slugs de /guias). */
  guias: string[];
  fuentes?: { texto: string; url: string }[];
}

export const GUIAS_CATEGORIA: Record<string, GuiaCategoria> = {
  "taladros": {
    titulo: "Taladro a batería o con cable: percutor, atornillador o SDS, cuál comprar",
    descripcion: "Qué taladro comprar para casa: diferencias entre atornillador, percutor y martillo SDS, qué par y batería necesitas y comparativa con precios de Amazon.es.",
    queEs: [
      "Con el nombre de «taladro» se venden tres máquinas distintas. El taladro atornillador gira y sirve para madera, metal, plástico y tornillos. El percutor añade un golpeteo rápido y corto para ladrillo y bloque. El martillo perforador, con brocas SDS-Plus, golpea con mucha más energía y es el que perfora hormigón sin sufrir.",
      "Si solo vas a tener una máquina, lo más versátil para una casa es un taladro atornillador con percusión de 18 V. Si tu casa tiene muros o techos de hormigón y vas a hacer muchos agujeros, un martillo SDS ahorra tiempo y esfuerzo."
    ],
    paraQue: [
      "Colgar estanterías, lámparas, cortinas y muebles de cocina.",
      "Perforar madera y metal con la broca adecuada.",
      "Montar muebles y atornillar, con el par regulado.",
      "Hacer agujeros en ladrillo (percutor) u hormigón (martillo SDS)."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. Las brocas SDS-Plus solo entran en martillos SDS; las de vástago redondo, en portabrocas normales.",
    dificultad: "Fácil: es la primera máquina de casi todo el mundo",
    pasos: [
      "Comprueba con un detector que no pasan tubos ni cables por la zona, sobre todo encima y debajo de enchufes y grifos.",
      "Pon la broca del material y activa la percusión solo para ladrillo u hormigón, nunca para azulejo, madera o metal.",
      "Marca el punto, empieza despacio y sube la velocidad cuando la broca no resbale.",
      "Para atornillar, baja el selector de par y súbelo si el tornillo se queda corto."
    ],
    aviso: "Usa gafas y protección para los oídos, y mascarilla si levantas polvo. Desconecta la batería o el enchufe antes de cambiar el accesorio.",
    queMirar: [
      "Par máximo en Nm: indica la fuerza al atornillar. Para montar muebles sobra con poco; para tirafondos largos interesa más.",
      "Portabrocas de 13 mm si quieres usar brocas gruesas; los de 10 mm son más ligeros.",
      "Qué incluye: número de baterías, amperios hora (Ah), cargador y maletín.",
      "Motor sin escobillas (brushless): aprovecha mejor la batería y no tiene escobillas que cambiar.",
      "En los martillos SDS, la energía de impacto en julios (J)."
    ],
    preguntas: [
      {
        pregunta: "¿Qué taladro necesito para hormigón?",
        respuesta: "Un martillo perforador con brocas SDS-Plus. Un percutor puede hacer algún agujero pequeño en hormigón, pero va lento y se calienta. Para ladrillo y bloque sí basta el percutor."
      },
      {
        pregunta: "¿Taladro de batería o con cable?",
        respuesta: "El de batería es más cómodo y suficiente para casa. El de cable no se queda sin energía y suele costar menos: tiene sentido si lo usas poco o durante mucho rato seguido."
      },
      {
        pregunta: "¿Cuántos Ah necesito?",
        respuesta: "Con 2 Ah tienes para trabajos sueltos y la máquina pesa menos. Con 4 o 5 Ah aguanta más sin recargar."
      },
      {
        pregunta: "¿Sirve un taladro para atornillar?",
        respuesta: "Sí, si tiene velocidad variable y regulador de par. Los percutores con cable sin regulador de par no son cómodos para atornillar."
      }
    ],
    relacionadas: [
      "atornilladores",
      "brocas-discos",
      "baterias"
    ],
    guias: [
      "como-elegir-taladro-percutor",
      "taladro-percutor-o-atornillador-diferencias",
      "que-plataforma-de-bateria-elegir"
    ]
  },
  "atornilladores": {
    titulo: "Atornillador eléctrico, de impacto o llave de impacto: cuál comprar",
    descripcion: "Diferencias entre atornillador, atornillador de impacto y llave de impacto, qué par (Nm) necesitas y comparativa de modelos con su precio en Amazon.es.",
    queEs: [
      "El atornillador eléctrico normal gira sin golpear y es el más preciso y ligero. El atornillador de impacto lleva portapuntas hexagonal de 1/4 y da golpes de giro cuando el tornillo se resiste. La llave de impacto trabaja con vasos (cuadradillo de 1/2 o similar) y está pensada para tuercas y tornillos grandes.",
      "No son lo mismo que un taladro percutor: el impacto va en el giro, no hacia delante, así que un atornillador de impacto no sirve para perforar hormigón."
    ],
    paraQue: [
      "Montar muebles y cambiar tornillos (atornillador ligero de 3,6 a 12 V).",
      "Tirafondos largos, tarimas, pérgolas y estructuras de madera (atornillador de impacto).",
      "Tuercas de rueda y mecánica (llave de impacto)."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. El portapuntas de 1/4 admite cualquier punta hexagonal estándar; con impacto conviene usar puntas marcadas como «impact».",
    dificultad: "Fácil",
    pasos: [
      "Elige la punta exacta (PZ y PH se parecen, pero no son iguales) para no redondear la cabeza.",
      "Apoya la máquina recta y empieza despacio.",
      "En madera dura, haz antes un pretaladro más fino que el tornillo.",
      "Con llave de impacto en ruedas, termina siempre el apriete con una llave dinamométrica al par que indique el manual del coche."
    ],
    aviso: "Usa gafas y protección para los oídos, y mascarilla si levantas polvo. Desconecta la batería o el enchufe antes de cambiar el accesorio.",
    queMirar: [
      "Par en Nm: es el dato que separa un atornillador de muebles de una llave para ruedas.",
      "Peso y tamaño del cabezal, si trabajas en huecos o por encima de la cabeza.",
      "Velocidades o modos: ayudan a no pasarse con tornillos pequeños.",
      "Si incluye baterías y cargador o es «solo cuerpo»."
    ],
    preguntas: [
      {
        pregunta: "¿Un atornillador de impacto sustituye al taladro?",
        respuesta: "No del todo. Atornilla mejor, pero para agujeros limpios, brocas cilíndricas o ladrillo sigue haciendo falta un taladro."
      },
      {
        pregunta: "¿Qué par hace falta para aflojar las ruedas del coche?",
        respuesta: "Depende del coche y de cómo estén las tuercas. Para apretar, el manual da el par exacto; para aflojar, la llave tiene que superarlo con margen, porque las tuercas viejas se resisten más."
      },
      {
        pregunta: "¿Puedo usar puntas normales con impacto?",
        respuesta: "Encajan, pero se rompen antes. Las puntas para impacto están hechas para absorber los golpes."
      },
      {
        pregunta: "¿Vale para montar muebles?",
        respuesta: "Para muebles de tablero va mejor un atornillador pequeño con par bajo: el de impacto puede pasar el tornillo de rosca."
      }
    ],
    relacionadas: [
      "taladros",
      "brocas-discos",
      "kits-herramientas"
    ],
    guias: [
      "como-elegir-atornillador-electrico",
      "taladro-vs-llave-de-impacto",
      "atornillador-o-destornillador"
    ]
  },
  "amoladoras": {
    titulo: "Amoladora de 115 o 125 mm, con cable o batería: cuál comprar",
    descripcion: "Qué amoladora (radial) comprar: diferencia entre 115, 125 y 230 mm, disco para cada material, seguridad y comparativa con precios de Amazon.es.",
    queEs: [
      "La amoladora angular, o radial, hace girar un disco a mucha velocidad para cortar, desbastar, lijar o pulir. El tamaño se mide por el diámetro del disco: 115 y 125 mm para una mano y trabajos de casa, 230 mm para cortes profundos en obra.",
      "La de 125 mm corta algo más hondo que la de 115 mm y hay mucha variedad de discos para las dos. La de 115 mm es un poco más manejable."
    ],
    paraQue: [
      "Cortar metal, varilla, tubo y perfiles.",
      "Cortar azulejo, ladrillo y piedra con disco de diamante.",
      "Quitar óxido, soldadura o pintura con el disco adecuado."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. El disco debe ser del diámetro de tu máquina y soportar sus revoluciones: nunca pongas un disco más grande quitando el protector.",
    dificultad: "Media: hay que respetarla y practicar",
    pasos: [
      "Lee en el disco el diámetro, el material y las revoluciones máximas, y comprueba que no está golpeado ni caducado.",
      "Con la máquina desenchufada, monta el disco y orienta el protector entre el disco y tú.",
      "Sujeta la pieza con mordazas y la máquina con las dos manos y la empuñadura lateral.",
      "Déjala llegar a su velocidad antes de tocar el material y no fuerces el corte de lado."
    ],
    aviso: "Es una de las máquinas con más accidentes en casa. Gafas o pantalla facial, guantes, protección auditiva y nada inflamable cerca de las chispas. Nunca la uses sin protector.",
    queMirar: [
      "Diámetro: 115 o 125 mm para casa.",
      "Rearranque protegido y freno: si se va la luz o sueltas el botón, la máquina no arranca sola y para antes.",
      "Regulación de velocidad si vas a pulir o a trabajar plásticos.",
      "Potencia en vatios (cable) o amperios hora de la batería: es una máquina que gasta mucho.",
      "Peso y grosor del cuerpo: se nota en trabajos largos."
    ],
    preguntas: [
      {
        pregunta: "¿Amoladora de 115 o 125 mm?",
        respuesta: "Para uso general, la de 125 mm corta algo más hondo y pesa casi lo mismo. Si tienes la mano pequeña o vas a hacer trabajos ligeros, la de 115 mm es más cómoda."
      },
      {
        pregunta: "¿Qué disco uso para cada material?",
        respuesta: "Disco fino de corte de metal o inoxidable para acero, disco de diamante para cerámica y piedra, y disco grueso de desbaste para rebajar. No uses un disco de corte para desbastar de lado."
      },
      {
        pregunta: "¿Se puede cortar madera con la radial?",
        respuesta: "No es la herramienta para eso: los discos dentados de madera en una amoladora pueden provocar rebotes muy peligrosos. Usa una sierra circular, de calar o de sable."
      },
      {
        pregunta: "¿Con cable o de batería?",
        respuesta: "Para muchos cortes seguidos, con cable. La de batería gana en obra, en el exterior o para cortes sueltos."
      }
    ],
    relacionadas: [
      "brocas-discos",
      "sierras",
      "lijadoras"
    ],
    guias: [
      "como-elegir-amoladora",
      "amoladora-mejores-marcas"
    ]
  },
  "sierras": {
    titulo: "Sierra circular, de calar o de sable: cuál comprar según el corte",
    descripcion: "Diferencias entre sierra circular, de calar, de sable e ingletadora, qué hoja usar con cada material y comparativa con precios de Amazon.es.",
    queEs: [
      "Cada sierra está hecha para un corte. La circular corta tableros en línea recta y rápido. La de calar sigue curvas y hace huecos, como el de un fregadero. La de sable corta a lo bruto en derribos y poda. La ingletadora hace cortes a ángulo repetidos, como los de un rodapié.",
      "Para una casa donde se hacen muebles sencillos, la primera suele ser la de calar. Si vas a cortar tableros grandes o tarima, la circular."
    ],
    paraQue: [
      "Cortar tableros, baldas y tarima (circular).",
      "Hacer curvas, encajes y huecos (de calar).",
      "Podar, cortar tubo o desmontar palés (de sable).",
      "Rodapiés y marcos (ingletadora)."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. Las hojas de calar más comunes son de vástago en T. En la circular mira el diámetro del disco y del agujero central.",
    dificultad: "Media",
    pasos: [
      "Marca el corte y sujeta la pieza a una mesa con sargentos.",
      "Pon la hoja del material: diente grueso para cortar rápido, fino para dejar buen canto.",
      "En la circular, regula la profundidad para que el disco sobresalga solo un poco por debajo del tablero.",
      "Deja que la sierra coja velocidad antes de entrar y no la saques hasta que pare."
    ],
    aviso: "Usa gafas y protección para los oídos, y mascarilla si levantas polvo. Desconecta la batería o el enchufe antes de cambiar el accesorio.",
    queMirar: [
      "Profundidad de corte en madera, a 90 y a 45 grados.",
      "Diámetro del disco o recorrido de la hoja.",
      "Conexión para aspirador: levantan mucho serrín.",
      "Velocidad variable y movimiento pendular en las de calar.",
      "Freno y protector que vuelva solo a su sitio en las circulares."
    ],
    preguntas: [
      {
        pregunta: "¿Qué sierra compro si solo quiero una?",
        respuesta: "Si harás curvas, huecos y cortes sueltos, una de calar. Si vas a cortar tableros rectos, una circular. La de calar es la más fácil para empezar."
      },
      {
        pregunta: "¿Cómo corto recto con una sierra de calar?",
        respuesta: "Con una guía: sujeta un listón recto paralelo a la línea y apoya la base de la sierra en él. Avanza sin empujar de lado."
      },
      {
        pregunta: "¿Por qué se astilla el tablero?",
        respuesta: "Suele ser por una hoja de diente grueso o gastada. Usa hoja fina, corta por la cara que no se ve y pon cinta de carrocero sobre la línea."
      },
      {
        pregunta: "¿Sirve una sierra de sable para podar?",
        respuesta: "Sí, con hoja de poda y para ramas moderadas. Para troncos gruesos hace falta una motosierra."
      }
    ],
    relacionadas: [
      "brocas-discos",
      "amoladoras",
      "lijadoras"
    ],
    guias: [
      "como-elegir-sierra-circular",
      "mejores-amoladoras-y-sierras-para-bricolaje"
    ]
  },
  "lijadoras": {
    titulo: "Lijadora orbital, excéntrica o de banda: cuál comprar",
    descripcion: "Qué lijadora comprar para madera, puertas o paredes: tipos, granos de lija y comparativa de modelos con su precio en Amazon.es.",
    queEs: [
      "La orbital vibra y es la más sencilla para superficies planas. La excéntrica (o rotorbital) gira y vibra a la vez, lija más rápido y deja pocas marcas: es la más versátil para muebles y puertas. La de banda come mucha madera y sirve para desbastar. La delta o de detalle entra en esquinas.",
      "Para pladur y techos hay lijadoras de mango largo, pensadas para conectarse a un aspirador."
    ],
    paraQue: [
      "Quitar barniz o pintura vieja.",
      "Preparar madera para barnizar o pintar.",
      "Igualar tableros y cantos.",
      "Lijar pladur, con la máquina adecuada y aspiración."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. La lija debe tener la forma y los agujeros de tu plato: los más comunes en excéntricas son de 125 y 150 mm.",
    dificultad: "Fácil",
    pasos: [
      "Empieza con un grano que quite el material (60 a 80) y sube poco a poco (120, 180, 240).",
      "Mueve la lijadora despacio y sin apretar: el peso de la máquina basta.",
      "Lija a favor de la veta con las orbitales y de banda.",
      "Limpia el polvo entre un grano y el siguiente."
    ],
    aviso: "El polvo de lijar es malo para los pulmones. Usa mascarilla con filtro de partículas y aspiración. Si la pintura es muy antigua puede contener plomo: no la lijes sin comprobarlo.",
    queMirar: [
      "Tipo de lijadora según el trabajo: es más importante que los vatios.",
      "Bolsa de polvo o conexión para aspirador.",
      "Velocidad regulable para no quemar barnices ni plásticos.",
      "Tamaño de plato y facilidad para encontrar lijas.",
      "Peso, si vas a lijar en vertical."
    ],
    preguntas: [
      {
        pregunta: "¿Orbital o excéntrica?",
        respuesta: "Para casi todo, la excéntrica: es más rápida y deja mejor acabado. La orbital cuadrada llega mejor a los bordes rectos y suele costar menos."
      },
      {
        pregunta: "¿Qué grano uso para quitar barniz?",
        respuesta: "Empieza con 60 u 80 para levantarlo y sigue con 120 y 180 antes de volver a barnizar."
      },
      {
        pregunta: "¿Sirve para paredes?",
        respuesta: "Una lijadora normal levanta demasiado polvo y es incómoda en pared. Para pladur o gotelé hay modelos de mango largo con aspiración."
      },
      {
        pregunta: "¿Por qué deja marcas circulares?",
        respuesta: "Casi siempre por apretar demasiado, por saltarse granos o por usar una lija gastada."
      }
    ],
    relacionadas: [
      "aspiradores-taller",
      "sierras",
      "multiherramientas"
    ],
    guias: [
      "como-elegir-lijadora-electrica"
    ]
  },
  "multiherramientas": {
    titulo: "Multiherramienta oscilante o rotativa (tipo Dremel): cuál comprar",
    descripcion: "En qué se diferencian la multiherramienta oscilante y la rotativa tipo Dremel, para qué sirve cada una y comparativa con precios de Amazon.es.",
    queEs: [
      "Hay dos familias que se venden con el mismo nombre. La oscilante mueve una cuchilla de lado a lado muy rápido y corta a ras de la pared o en sitios donde no cabe otra sierra. La rotativa, tipo Dremel, gira a muchas revoluciones con accesorios pequeños para grabar, pulir y cortar piezas menudas.",
      "No compiten: la oscilante es para reformas y la rotativa para detalle y manualidades."
    ],
    paraQue: [
      "Cortar un rodapié o el marco de una puerta sin desmontarlo (oscilante).",
      "Quitar juntas de azulejo, silicona o cola (oscilante).",
      "Grabar, pulir, afilar y cortar piezas pequeñas (rotativa)."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. En las oscilantes mira el anclaje: Starlock y los universales de varios agujeros no siempre son intercambiables. En las rotativas, el diámetro del vástago (lo habitual es 3,2 mm).",
    dificultad: "Fácil",
    pasos: [
      "Elige la hoja del material: las de madera se estropean al tocar un clavo; las bimetálicas aguantan mejor.",
      "Arranca la máquina antes de tocar la pieza.",
      "Avanza poco a poco, moviendo la hoja, para que no se queme.",
      "Para cortar a ras, apoya la hoja plana sobre la superficie."
    ],
    aviso: "Usa gafas y protección para los oídos, y mascarilla si levantas polvo. Desconecta la batería o el enchufe antes de cambiar el accesorio.",
    queMirar: [
      "Velocidad variable: la madera, el plástico y el metal piden ritmos distintos.",
      "Cambio de accesorio sin llave.",
      "Accesorios incluidos y precio de los recambios.",
      "Vibración y ruido: en trabajos largos se notan."
    ],
    preguntas: [
      {
        pregunta: "¿Oscilante o Dremel?",
        respuesta: "Si haces reformas y cortes a ras, oscilante. Si haces maquetas, joyería, grabado o arreglos pequeños, rotativa."
      },
      {
        pregunta: "¿Sustituye a una sierra?",
        respuesta: "No. Corta donde otras no llegan, pero es lenta para cortes largos."
      },
      {
        pregunta: "¿Valen los accesorios de otras marcas?",
        respuesta: "Muchos sí, si comparten anclaje. Compruébalo en la ficha antes de comprar hojas."
      }
    ],
    relacionadas: [
      "sierras",
      "lijadoras",
      "brocas-discos"
    ],
    guias: [
      "que-multiherramienta-comprar",
      "mejores-herramientas-dremel"
    ]
  },
  "baterias": {
    titulo: "Baterías de herramientas de 18 V: cuál es compatible con la tuya",
    descripcion: "Qué batería comprar para Makita, Bosch, DeWalt, Einhell, Parkside y otras: compatibilidad, Ah, originales frente a compatibles y precios de Amazon.es.",
    queEs: [
      "La batería es lo que une todas las herramientas de una marca. Cada plataforma tiene su forma y sus contactos, así que una batería de Makita LXT no entra en una máquina Bosch aunque las dos sean de 18 V.",
      "Los voltios indican el sistema y los amperios hora (Ah), cuánto dura. Los 20 V de Parkside, Worx o Stanley FatMax son la tensión máxima recién cargada: trabajan a unos 18 V, como las demás."
    ],
    paraQue: [
      "Tener una de repuesto cargando mientras trabajas con la otra.",
      "Sustituir una batería vieja que ya no aguanta.",
      "Aprovechar las ofertas de máquinas «solo cuerpo»."
    ],
    compatibilidad: "Tiene que coincidir la plataforma exacta, no solo la marca. Ojo con Makita: la serie G y la LXT son de 18 V y no son compatibles. En Bosch, la línea verde de bricolaje y la azul Professional tampoco comparten batería. En Milwaukee, M12 y M18 son distintas.",
    dificultad: "Fácil",
    pasos: [
      "Mira el nombre de la plataforma en la batería que ya tienes.",
      "Carga la batería nueva antes del primer uso, con el cargador de su sistema.",
      "Guárdala a medio cargar y lejos del calor y del frío fuerte si no la vas a usar en meses."
    ],
    aviso: "No uses baterías golpeadas, hinchadas o mojadas, ni las dejes cargando sobre algo que pueda arder. Las gastadas van al punto limpio, nunca a la basura.",
    queMirar: [
      "Plataforma exacta y modelo admitido por tu máquina y tu cargador.",
      "Ah según el uso: 2 Ah pesa poco, 4 a 5 Ah es el punto medio, más de 5 Ah para sierras y amoladoras.",
      "Original o compatible: la compatible cuesta menos, pero no tiene la garantía de la marca y puede no llevar la misma protección electrónica.",
      "Indicador de carga."
    ],
    preguntas: [
      {
        pregunta: "¿Todas las baterías de 18 V son iguales?",
        respuesta: "No. Además de la tensión tienen que coincidir el anclaje y la electrónica de la plataforma."
      },
      {
        pregunta: "¿Puedo usar una batería de más Ah?",
        respuesta: "Sí, si es de la misma plataforma. Durará más y pesará más; no daña la máquina."
      },
      {
        pregunta: "¿Merecen la pena las baterías compatibles?",
        respuesta: "Son más baratas, pero la capacidad y la protección dependen del fabricante. Si las compras, mira quién vende, la garantía y que nombre tu modelo exacto."
      },
      {
        pregunta: "¿18 V y 20 V son lo mismo?",
        respuesta: "En la práctica, sí: 20 V es la tensión máxima y 18 V la nominal. Eso no significa que las baterías de dos marcas sean intercambiables."
      }
    ],
    relacionadas: [
      "cargadores",
      "kits-herramientas",
      "taladros"
    ],
    guias: [
      "que-plataforma-de-bateria-elegir",
      "herramientas-bateria-calidad-precio"
    ]
  },
  "cargadores": {
    titulo: "Cargador de batería para herramientas: rápido, doble y compatible",
    descripcion: "Qué cargador necesitas para tus baterías de 18 V, cuánto tarda en cargar según los amperios y comparativa con precios de Amazon.es.",
    queEs: [
      "Cada plataforma tiene su cargador. La velocidad depende de los amperios que entrega: uno de 2 A tarda más o menos el doble que uno de 4 A con la misma batería.",
      "Los dobles cargan dos baterías; algunos a la vez y otros una detrás de otra, así que conviene leerlo en la ficha."
    ],
    paraQue: [
      "Sustituir un cargador perdido o roto.",
      "Cargar antes con uno rápido.",
      "Tener dos baterías listas con uno doble."
    ],
    compatibilidad: "Debe ser de tu plataforma y admitir la tensión de tu batería. Algunos cargadores de marca valen para dos sistemas suyos, por ejemplo 12 y 18 V, y lo dicen en la ficha.",
    dificultad: "Fácil",
    pasos: [
      "Deja enfriar la batería si acaba de trabajar.",
      "Colócala hasta que haga clic y mira el piloto.",
      "Carga en un sitio ventilado y a temperatura ambiente."
    ],
    queMirar: [
      "Amperios de carga: divide los Ah de tu batería entre los A del cargador y tendrás una idea del tiempo en horas.",
      "Si es doble, si carga las dos a la vez.",
      "Ventilador o control de temperatura en los rápidos.",
      "Enchufe europeo: algunos importados llevan clavija de otro país."
    ],
    preguntas: [
      {
        pregunta: "¿Cuánto tarda en cargarse una batería de 4 Ah?",
        respuesta: "Con un cargador de 2 A, unas dos horas; con uno de 4 A, alrededor de una. Es orientativo: al final la carga va más despacio."
      },
      {
        pregunta: "¿Un cargador rápido estropea la batería?",
        respuesta: "Si es el de su plataforma, el propio sistema controla corriente y temperatura. El calor continuo sí acorta la vida de cualquier batería."
      },
      {
        pregunta: "¿Vale un cargador de otra marca?",
        respuesta: "Solo si está hecho para tu plataforma y lo dice la ficha."
      }
    ],
    relacionadas: [
      "baterias",
      "kits-herramientas"
    ],
    guias: [
      "que-plataforma-de-bateria-elegir"
    ]
  },
  "kits-herramientas": {
    titulo: "Kit de herramientas a batería: cuándo compensa y cuál comprar",
    descripcion: "Kits y combos de herramientas de 18 V: qué máquinas y baterías deben traer, cuándo salen más baratos que por separado y precios de Amazon.es.",
    queEs: [
      "Un kit o combo junta dos o más máquinas de la misma plataforma con baterías, cargador y bolsa o maletín. Es la forma habitual de empezar con una marca.",
      "Lo que decide si es buena compra son las baterías: un kit con dos baterías de 4 o 5 Ah vale bastante más que otro igual con dos de 1,5 o 2 Ah."
    ],
    paraQue: [
      "Empezar una plataforma desde cero.",
      "Equipar una casa nueva o un taller pequeño.",
      "Hacer un regalo completo que se pueda usar el mismo día."
    ],
    compatibilidad: "Todo lo que compres después tendrá que ser de esa plataforma para compartir baterías, así que mira antes su catálogo de máquinas.",
    dificultad: "Fácil",
    pasos: [
      "Haz la lista de trabajos que harás este año.",
      "Busca un kit que traiga esas máquinas, aunque sean solo dos.",
      "Suma lo que costarían por separado, baterías incluidas, y compara."
    ],
    queMirar: [
      "Qué máquinas trae y si usarás todas.",
      "Número y Ah de las baterías, y tipo de cargador.",
      "Motores con o sin escobillas.",
      "Maletín o bolsa: no es lo mismo para guardar que para transportar."
    ],
    preguntas: [
      {
        pregunta: "¿Qué kit compro para empezar?",
        respuesta: "Taladro percutor y atornillador de impacto con dos baterías cubre la mayoría de trabajos de casa. Añade después sierra o amoladora en versión «solo cuerpo»."
      },
      {
        pregunta: "¿Sale más barato que comprar suelto?",
        respuesta: "Casi siempre si necesitas todo lo que trae, porque baterías y cargador sueltos son caros. Si solo usarás una máquina, no."
      },
      {
        pregunta: "¿Puedo ampliar el kit?",
        respuesta: "Sí, con máquinas «solo cuerpo» de la misma plataforma."
      }
    ],
    relacionadas: [
      "baterias",
      "taladros",
      "atornilladores"
    ],
    guias: [
      "que-kit-de-herramientas-comprar",
      "herramientas-basicas-para-el-hogar",
      "que-plataforma-de-bateria-elegir"
    ]
  },
  "aspiradores-taller": {
    titulo: "Aspirador de taller, de agua y polvo o de batería: cuál comprar",
    descripcion: "Qué aspirador comprar para taller, garaje u obra: litros, filtro, toma para herramientas y comparativa con precios de Amazon.es.",
    queEs: [
      "Un aspirador de taller está hecho para lo que rompería uno de casa: serrín, virutas, yeso, agua. Los de seco y húmedo aspiran también líquidos, cambiando o quitando el filtro según indique el manual.",
      "Los de batería de tu misma plataforma van bien para el coche y para recoger rápido; los de cable con depósito grande, para trabajar conectado a una sierra o lijadora."
    ],
    paraQue: [
      "Aspirar serrín y escombro pequeño.",
      "Recoger agua de una fuga.",
      "Limpiar el coche.",
      "Conectarlo a la herramienta para no llenar todo de polvo."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. Para conectarlo a una máquina mira el diámetro de la manguera y si trae adaptador.",
    dificultad: "Fácil",
    pasos: [
      "Pon el filtro que toca: el de polvo fino para yeso y el de espuma para agua, según el manual.",
      "Vacía el depósito antes de aspirar líquidos.",
      "Limpia o sacude el filtro cuando notes que aspira menos."
    ],
    aviso: "No aspires cenizas calientes, líquidos inflamables ni polvo de amianto. Para polvo de obra fino mira la clase de filtro (L, M o H).",
    queMirar: [
      "Capacidad del depósito en litros.",
      "Toma de corriente para la herramienta, con arranque automático.",
      "Función de soplado.",
      "Precio de bolsas y filtros de recambio."
    ],
    preguntas: [
      {
        pregunta: "¿Puedo aspirar yeso o cemento?",
        respuesta: "Solo con filtro para polvo fino y, mejor, con bolsa. Sin ella el filtro se atasca enseguida."
      },
      {
        pregunta: "¿Cuántos litros necesito?",
        respuesta: "Para coche y casa bastan 10 a 20 litros. Para taller con sierra o lijadora, 20 a 30."
      },
      {
        pregunta: "¿Sirve uno de batería para el taller?",
        respuesta: "Para recoger, sí. Para aspirar mientras lijas durante un buen rato, mejor con cable."
      }
    ],
    relacionadas: [
      "lijadoras",
      "sierras",
      "cajas-herramientas"
    ],
    guias: [
      "mejor-aspirador-taller",
      "mejores-herramientas-karcher"
    ]
  },
  "linternas-trabajo": {
    titulo: "Foco LED de trabajo recargable: lúmenes, batería y cuál comprar",
    descripcion: "Qué foco LED de trabajo comprar: cuántos lúmenes necesitas, recargable USB o con batería de herramienta, protección IP y precios de Amazon.es.",
    queEs: [
      "Son luces pensadas para trabajar: iluminan una zona amplia, aguantan golpes y tienen gancho, imán o pie. Los hay recargables por USB y otros que usan la batería de 18 V de tus herramientas.",
      "Los lúmenes miden cuánta luz da en total. Más no siempre es mejor: en un espacio pequeño, un foco muy potente deslumbra."
    ],
    paraQue: [
      "Reformas en habitaciones sin luz.",
      "Mirar el motor del coche.",
      "Garaje, trastero, camping o un apagón."
    ],
    compatibilidad: "Los que se venden «solo cuerpo» necesitan una batería de su plataforma. Los USB funcionan solos y también los puede cargar una batería externa.",
    dificultad: "Fácil",
    pasos: [
      "Coloca el foco de lado, no a tu espalda, para no taparte con tu sombra.",
      "Baja la intensidad para alargar la autonomía.",
      "Cárgalo cada pocos meses aunque no lo uses."
    ],
    queMirar: [
      "Lúmenes: unos cientos para trabajar de cerca, mil o más para una habitación.",
      "Autonomía en cada nivel de brillo, no solo en el más bajo.",
      "Protección IP si va a la calle: la segunda cifra es la del agua.",
      "Imán, gancho o rosca para trípode."
    ],
    preguntas: [
      {
        pregunta: "¿Cuántos lúmenes necesito para una reforma?",
        respuesta: "Entre 1.000 y 3.000 suelen bastar para una habitación. Mejor dos focos medianos que uno enorme: quitan sombras."
      },
      {
        pregunta: "¿USB o batería de herramienta?",
        respuesta: "Si ya tienes baterías de 18 V, las usas también aquí. Si no, uno USB es más barato y ligero."
      },
      {
        pregunta: "¿Son reales los lúmenes de los modelos muy baratos?",
        respuesta: "Algunas fichas anuncian cifras muy altas para su tamaño y batería. Desconfía si no indican autonomía ni potencia en vatios."
      }
    ],
    relacionadas: [
      "baterias",
      "cajas-herramientas"
    ],
    guias: [
      "herramientas-para-el-coche-y-la-moto"
    ]
  },
  "cajas-herramientas": {
    titulo: "Caja de herramientas, maletín o carro: cuál comprar",
    descripcion: "Qué caja de herramientas comprar: vacía o con herramientas, apilable, con ruedas o metálica, tamaños y precios de Amazon.es.",
    queEs: [
      "Aquí se mezclan dos productos: la caja vacía para guardar lo tuyo y el maletín que ya trae herramientas de mano. Lee bien el título, porque se parecen mucho en la foto.",
      "Los sistemas apilables (TSTAK, PACKOUT, PRO-STACK, L-BOXX, metaBOX) encajan entre sí, pero solo dentro de su propio sistema."
    ],
    paraQue: [
      "Tener lo básico localizado en casa.",
      "Mover las herramientas en el coche.",
      "Montar un juego completo de una vez."
    ],
    compatibilidad: "Las cajas apilables solo encajan con las de su sistema. Mide también tus máquinas: muchos maletines no admiten un taladro con la batería puesta.",
    dificultad: "Fácil",
    pasos: [
      "Mide la herramienta más larga que quieras guardar.",
      "Pon lo pesado abajo y las bandejas con piezas pequeñas arriba.",
      "Etiqueta los compartimentos."
    ],
    queMirar: [
      "Medidas interiores, no solo exteriores.",
      "Cierres y asa: es lo primero que se rompe.",
      "Junta contra polvo y agua si va en el coche o a la obra.",
      "En maletines con herramientas, el material: el acero cromo-vanadio (Cr-V) es el habitual en llaves y vasos."
    ],
    preguntas: [
      {
        pregunta: "¿Qué debe llevar una caja básica?",
        respuesta: "Martillo, destornilladores planos y de estrella, alicates, llave inglesa, juego de llaves Allen, metro, nivel, cúter y cinta aislante."
      },
      {
        pregunta: "¿Plástico o metal?",
        respuesta: "El plástico pesa menos y no se oxida. El metal aguanta más peso y golpes en un taller fijo."
      },
      {
        pregunta: "¿Compensa un maletín de 200 piezas?",
        respuesta: "Si empiezas de cero, puede. Mira qué piezas son: muchas suelen ser puntas pequeñas."
      }
    ],
    relacionadas: [
      "herramientas-manuales",
      "brocas-discos",
      "kits-herramientas"
    ],
    guias: [
      "que-caja-de-herramientas-comprar",
      "herramientas-basicas-para-el-hogar"
    ]
  },
  "brocas-discos": {
    titulo: "Brocas, discos y puntas: cuál usar en cada material",
    descripcion: "Qué broca o disco usar para hormigón, azulejo, metal o madera, cómo distinguirlos y comparativa de juegos con precios de Amazon.es.",
    queEs: [
      "El accesorio es lo que de verdad corta. Una broca de widia para pared resbala en metal, y una de metal se quema en hormigón.",
      "Se reconocen por la punta: la de madera tiene un pincho central, la de pared lleva una plaquita más ancha que el cuerpo y la de metal acaba en cono."
    ],
    paraQue: [
      "Perforar cada material sin quemar la broca.",
      "Cortar metal, cerámica o madera con el disco adecuado.",
      "Reponer puntas de atornillar gastadas."
    ],
    compatibilidad: "El vástago tiene que encajar: cilíndrico o hexagonal para portabrocas normal, SDS-Plus para martillos SDS. En discos, mira diámetro, agujero central y revoluciones máximas.",
    dificultad: "Fácil",
    pasos: [
      "Pared de ladrillo u hormigón: broca de widia, con percusión.",
      "Azulejo: broca de vidrio o de diamante, sin percusión y despacio, con cinta de carrocero en el punto.",
      "Metal: broca HSS (o HSS-Co para inoxidable), despacio y con una gota de aceite.",
      "Madera: broca de tres puntas para agujeros limpios y de pala para los grandes."
    ],
    aviso: "Usa gafas y protección para los oídos, y mascarilla si levantas polvo. Desconecta la batería o el enchufe antes de cambiar el accesorio.",
    queMirar: [
      "Que indique el material, no solo «multiuso».",
      "Medidas que usas de verdad: 5, 6, 8 y 10 mm cubren casi todos los tacos.",
      "Vástago compatible con tu máquina.",
      "Estuche con las medidas marcadas."
    ],
    preguntas: [
      {
        pregunta: "¿Qué broca uso para un taco de 6?",
        respuesta: "Una de 6 mm para pared. La broca lleva el mismo número que el taco."
      },
      {
        pregunta: "¿Cómo sé si una broca es de metal o de pared?",
        respuesta: "Mira la punta: si tiene una plaquita soldada más ancha, es de pared. Si es todo el mismo acero acabado en cono, es de metal."
      },
      {
        pregunta: "¿Por qué se pone negra la broca?",
        respuesta: "Por calor: demasiada velocidad, broca gastada o material equivocado."
      },
      {
        pregunta: "¿Sirven las brocas SDS en un taladro normal?",
        respuesta: "No, el vástago SDS solo entra en martillos con ese portabrocas."
      }
    ],
    relacionadas: [
      "taladros",
      "amoladoras",
      "sierras"
    ],
    guias: [
      "mejor-juego-de-brocas"
    ]
  },
  "niveles-laser": {
    titulo: "Nivel láser autonivelante: líneas, verde o rojo y cuál comprar",
    descripcion: "Qué nivel láser comprar para casa u obra: 2, 3 o 4 planos, láser verde o rojo, alcance, precisión y comparativa con precios de Amazon.es.",
    queEs: [
      "Un nivel láser proyecta líneas rectas en la pared para no tener que marcar con regla. Los autonivelantes se corrigen solos si la base está un poco inclinada.",
      "Los de línea cruzada pintan una horizontal y una vertical. Los de 3 o 4 planos de 360 grados (12 o 16 líneas) rodean toda la habitación: son para alicatar, poner techos o tabiques."
    ],
    paraQue: [
      "Colgar cuadros, estanterías y muebles altos alineados.",
      "Alicatar y poner rodapié o papel pintado.",
      "Montar techos y tabiques de pladur."
    ],
    compatibilidad: "Casi todos tienen rosca de trípode de 1/4 o 5/8 de pulgada: comprueba cuál si ya tienes uno.",
    dificultad: "Fácil",
    pasos: [
      "Ponlo en una superficie estable o en el trípode y suelta el bloqueo del péndulo.",
      "Espera a que las líneas dejen de moverse; si parpadean, está demasiado inclinado.",
      "Marca con lápiz sobre la línea antes de moverlo."
    ],
    aviso: "No mires al haz ni lo apuntes a los ojos. En casa, elige láser de clase 2 o inferior.",
    queMirar: [
      "Número de planos: línea cruzada para casa, 360 grados para reformas.",
      "Color: el verde se ve mejor con luz que el rojo.",
      "Precisión en mm por metro; cuanto más baja la cifra, mejor.",
      "Alcance y si admite receptor para exterior.",
      "Batería recargable, trípode y soporte incluidos."
    ],
    preguntas: [
      {
        pregunta: "¿Verde o rojo?",
        respuesta: "El ojo ve mejor el verde, así que se distingue más con luz. El rojo suele gastar menos batería y costar menos."
      },
      {
        pregunta: "¿Se ve un nivel láser a pleno sol?",
        respuesta: "A simple vista, no. Para exterior hace falta un modelo con modo pulso y un receptor."
      },
      {
        pregunta: "¿Cómo compruebo si es preciso?",
        respuesta: "Marca una línea en la pared, gira el nivel 180 grados en el mismo sitio y vuelve a marcar. Si no coinciden dentro de lo que dice la ficha, está descalibrado."
      }
    ],
    relacionadas: [
      "taladros",
      "herramientas-manuales"
    ],
    guias: [
      "que-nivel-laser-comprar"
    ]
  },
  "compresores": {
    titulo: "Compresor de aire: portátil para ruedas o de taller para pintar",
    descripcion: "Qué compresor comprar: diferencia entre inflador portátil y compresor con calderín, litros, bares y caudal, con precios de Amazon.es.",
    queEs: [
      "Aquí conviven dos productos muy distintos. El compresor portátil o inflador hincha ruedas, balones y bicis; no tiene depósito y no mueve herramientas. El de taller lleva calderín y alimenta pistolas de pintar, soplar o clavar.",
      "Si solo quieres revisar la presión de las ruedas, el portátil basta y cabe en el maletero."
    ],
    paraQue: [
      "Hinchar ruedas de coche, moto y bici (portátil).",
      "Pintar a pistola, soplar y clavar (con calderín)."
    ],
    compatibilidad: "Para herramientas neumáticas compara el caudal que pide la herramienta con el que entrega el compresor, no solo los bares. Revisa también el tipo de enchufe rápido.",
    dificultad: "Fácil el portátil; media el de taller",
    pasos: [
      "Portátil: fija la presión que marca el coche (en la puerta o en el manual) y mide con las ruedas frías.",
      "Con calderín: purga el agua del depósito al terminar.",
      "Deja descansar el motor si vas a hinchar varias ruedas seguidas."
    ],
    aviso: "No superes la presión del neumático ni la del depósito, y no apuntes el aire a la piel ni a los ojos.",
    queMirar: [
      "Caudal en litros por minuto: manda más que los litros del depósito.",
      "Presión máxima en bares.",
      "Capacidad del calderín: con más litros el motor arranca menos veces.",
      "Ruido en dB si vives en un piso.",
      "En portátiles, si se para solo al llegar a la presión y la longitud del cable."
    ],
    preguntas: [
      {
        pregunta: "¿Vale un compresor portátil para pintar?",
        respuesta: "No. Da muy poco caudal. Para pistola hace falta uno con depósito y el caudal que pida la pistola."
      },
      {
        pregunta: "¿Cuántos litros necesito para pintar?",
        respuesta: "Para muebles y trabajos pequeños suelen usarse 24 a 50 litros, pero lo que decide es que el caudal real supere al de la pistola."
      },
      {
        pregunta: "¿Con aceite o sin aceite?",
        respuesta: "Sin aceite hay menos mantenimiento y aire más limpio. Con aceite suelen hacer menos ruido y aguantar más horas, a cambio de revisarlos."
      }
    ],
    relacionadas: [
      "aspiradores-taller",
      "atornilladores"
    ],
    guias: [
      "que-compresor-comprar-para-pintar",
      "herramientas-para-el-coche-y-la-moto"
    ]
  },
  "jardin-limpieza": {
    titulo: "Hidrolimpiadoras, sopladores y podadoras: cuál comprar",
    descripcion: "Hidrolimpiadoras Kärcher, sopladores de hojas, cortasetos y podadoras de batería: qué mirar y comparativa con precios de Amazon.es.",
    queEs: [
      "Máquinas para el exterior de la casa. La hidrolimpiadora limpia con agua a presión, el soplador mueve hojas y polvo, y el cortasetos y la podadora mantienen a raya las plantas.",
      "Muchas usan la misma batería que tus herramientas de taller, así que conviene mirar primero en tu plataforma."
    ],
    paraQue: [
      "Limpiar terraza, muebles de jardín, bici o coche.",
      "Recoger hojas.",
      "Recortar setos y ramas."
    ],
    compatibilidad: "Si es de batería, la máquina solo funciona con las baterías de su plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR, Einhell Power X-Change…). Si ya tienes una, compra la versión «solo cuerpo» de la misma. En hidrolimpiadoras, los accesorios dependen de la marca y de la serie.",
    dificultad: "Fácil",
    pasos: [
      "Hidrolimpiadora: abre el agua y deja salir el aire antes de encenderla.",
      "Empieza lejos de la superficie y acércate poco a poco: a poca distancia levanta pintura y juntas.",
      "Con sopladores y cortasetos, aleja a niños y animales."
    ],
    aviso: "Nunca apuntes el agua a presión a personas, animales o enchufes. En la podadora y el cortasetos, quita la batería antes de tocar la cuchilla.",
    queMirar: [
      "Hidrolimpiadora: caudal en l/h además de los bares, y longitud de manguera.",
      "Soplador: velocidad y caudal de aire, y peso.",
      "Cortasetos: longitud de la espada y separación entre dientes.",
      "Ruido y si trae batería."
    ],
    preguntas: [
      {
        pregunta: "¿Qué hidrolimpiadora necesito para el coche?",
        respuesta: "Una de gama básica basta. Usa boquilla de abanico y mantén distancia con la pintura y las gomas."
      },
      {
        pregunta: "¿K2, K3 o K4?",
        respuesta: "En Kärcher el número sube con la potencia y el uso previsto: K2 para limpiezas ocasionales y pequeñas, K3 y K4 para terrazas y uso más frecuente."
      },
      {
        pregunta: "¿Aspirador de hojas o soplador?",
        respuesta: "El soplador es más rápido para amontonar. El que aspira y tritura ahorra bolsas, pero pesa más."
      }
    ],
    relacionadas: [
      "aspiradores-taller",
      "baterias"
    ],
    guias: [
      "mejores-herramientas-karcher"
    ]
  },
  "herramientas-manuales": {
    titulo: "Herramientas de mano: llaves, alicates y destornilladores",
    descripcion: "Juegos de llaves, vasos, alicates, destornilladores y formones: qué necesitas en casa, qué mirar y precios de Amazon.es.",
    queEs: [
      "Son las que no necesitan enchufe: destornilladores, alicates, llaves, vasos, formones, mordazas y guías. Las usarás más que cualquier máquina.",
      "Marcas como Bahco, Irwin, wolfcraft o Silverline venden tanto piezas sueltas como juegos."
    ],
    paraQue: [
      "Montar y ajustar muebles.",
      "Fontanería y mecánica ligera.",
      "Carpintería: marcar, sujetar y rebajar."
    ],
    compatibilidad: "Las llaves pueden ser métricas (mm) o en pulgadas: en España casi todo es métrico. En los vasos mira el cuadradillo de la carraca: 1/4, 3/8 o 1/2.",
    dificultad: "Fácil",
    pasos: [
      "Usa la medida exacta: una llave holgada redondea la tuerca.",
      "Tira de la llave hacia ti en lugar de empujar.",
      "Guarda los formones con funda y afílalos a menudo."
    ],
    aviso: "Para trabajar cerca de electricidad usa herramienta aislada marcada para 1.000 V y corta antes la corriente.",
    queMirar: [
      "Material: acero cromo-vanadio (Cr-V) en llaves y vasos.",
      "Mango cómodo y con agarre.",
      "Que el juego traiga las medidas que usas, no solo muchas piezas.",
      "Garantía del fabricante."
    ],
    preguntas: [
      {
        pregunta: "¿Qué herramientas de mano necesito en casa?",
        respuesta: "Destornilladores planos y de estrella, alicates universales, llave inglesa, llaves Allen, martillo, metro, nivel y cúter."
      },
      {
        pregunta: "¿Phillips o Pozidriv?",
        respuesta: "Se parecen, pero el Pozidriv (PZ) tiene cuatro rayas finas entre las aspas. Usar la punta equivocada come la cabeza del tornillo."
      },
      {
        pregunta: "¿Juego de llaves o llave inglesa?",
        respuesta: "La inglesa saca de un apuro. Para apretar fuerte sin estropear la tuerca, la llave fija de su medida."
      }
    ],
    relacionadas: [
      "cajas-herramientas",
      "niveles-laser",
      "atornilladores"
    ],
    guias: [
      "mejores-herramientas-bahco",
      "mejores-herramientas-irwin",
      "mejores-herramientas-wolfcraft"
    ]
  }
};
