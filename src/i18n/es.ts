import type { Dict } from "./en";

export const es: Dict = {
  meta: {
    homeTitle: "Impuestos a los multimillonarios de Florida: simulador interactivo",
    homeDescription:
      "Mira cómo un impuesto a los multimillonarios de Florida podría pagar escuelas, salud y vivienda. Prueba el simulador y reparte el dinero.",
    homeOgDescription:
      "Elige una tasa de impuesto a la riqueza de los multimillonarios de Florida, mira cuánto recauda y repártelo entre educación temprana, salud, vivienda y protección contra huracanes.",
  },
  nav: {
    menu: "MENÚ",
    home: "Inicio",
    richest: "Las personas más ricas de Florida",
    close: "Cerrar el menú",
    open: "Abrir el menú",
    language: "Idioma",
  },
  hero: {
    lines: [
      { text: "IMPUESTOS", font: "poster", size: "clamp(2rem,9.8vw,5.8rem)" },
      { text: "FLORIDA", script: "en", font: "poster", size: "clamp(2.6rem,12.8vw,7.5rem)", sun: true, sunLeft: "81%" },
      { text: "MULTIMILLONARIOS", script: "a los", font: "display", size: "clamp(1.75rem,8.5vw,5rem)" },
      { text: "NUESTRO FUTURO", script: "para", font: "display", size: "clamp(1.7rem,7.8vw,4.3rem)" },
    ],
    moved: "Más de una docena se mudó a Florida en los últimos años.",
    combined: "Su riqueza combinada:",
    wealthSuffix: "",
    wealthUnit: "billones",
    source: "Fuente",
    question: "¿Cómo podría un impuesto a 100 multimillonarios pagar el futuro de Florida?",
    cta: "VER MÁS →",
    scroll: "o desliza para explorar",
  },
  cards: {
    heading: { first: "CONOCE", script: "a los", second: "QUE EVITAN IMPUESTOS", secondSize: "clamp(1.8rem,8.1vw,4.5rem)" },
    from: (place, year) => `De ${place} (${year})`,
    fromFlorida: "¡De verdad es de Florida!",
    seeMore: "VER MÁS",
    more: (n) => `${n} más`,
    showMore: (n) => `Mostrar ${n} multimillonarios más`,
    cta: "AHORA A COBRARLES IMPUESTOS →",
  },
  tax: {
    heading: { first: "FIJA", script: "la", second: "TASA" },
    intro:
      "Si Florida cobrara un impuesto anual modesto a la riqueza de sus multimillonarios, ¿cuánto podría recaudar?",
    annual: "impuesto anual a la riqueza",
    sliderLabel: "Tasa anual del impuesto a la riqueza",
    revenue: "Posible recaudación anual",
    presets: ["Modesto: 1%", "Sugerencia de Warren Buffett: 2%", "Audaz: 5%", "Ambicioso: 10%"],
    spend: (amount) => `GASTAR ${amount} →`,
  },
  spend: {
    heading: { first: "GASTA", script: "el", second: "DINERO" },
    spent: "GASTADO:",
    left: "QUEDA:",
    shareMine: "Compartir mi presupuesto",
    shareMineShort: "Compartir",
    allocated: (percent) => `${percent}% asignado`,
    introBefore: "Tienes ",
    introAfter: (rate) => ` de un impuesto a la riqueza de ${rate}%.`,
    introQuestion: "¿Cómo lo invertirías en Florida?",
    startOver: "Empezar de nuevo",
    per: (cost, unit) => `${cost} por ${unit}`,
    decrease: (name, n) => `Quitar ${n} de ${name}`,
    increase: (name, n) => `Agregar ${n} a ${name}`,
    shareHelp: "Comparte tu presupuesto, copia el enlace o guarda la imagen.",
  },
  impact: {
    title: "La Florida que tú financiaste",
    allocated: "asignado",
    ofBudget: "del presupuesto usado",
    fundedBefore: "Pagado con un ",
    fundedTax: (rate) => `impuesto anual a la riqueza de ${rate}%`,
    fundedMiddle: " a 100 multimillonarios de Florida que se mudaron para ",
    fundedAvoid: "evitar",
    fundedAfter: " impuestos.",
  },
  poster: {
    top: "IMPUESTOS",
    topSize: 33,
    script: "a los",
    scriptSize: 24,
    second: "MULTIMILLONARIOS",
    secondSize: 36,
    to: "para",
    toRoom: 205,
    rate: (rate) => `${rate}% al año`,
    putToWork: (money) => `${money} invertidos`,
    andMore: (n) => `y ${n} más`,
    doYours: "Haz el tuyo en",
  },
  share: {
    share: "Compartir",
    sharing: "Compartiendo…",
    copy: "Copiar enlace",
    copied: "Copiado",
    save: "Guardar imagen",
    saving: "Guardando…",
    copyPrompt: "Copia este enlace",
    text: (rate, money, goesTo) =>
      `Yo les cobraría a los multimillonarios de Florida un impuesto de ${rate}% al año y pondría ${money} en ${goesTo}. ¿Qué pagarías tú?`,
  },
  shared: {
    title: "El presupuesto de alguien para Florida",
    before: (rate) => `Un impuesto anual de ${rate}% a los multimillonarios de Florida, con `,
    after: " invertidos.",
    makeOwn: "Haz el tuyo",
    change: "Cambia este",
  },
  community: {
    title: "Ideas de la comunidad",
    suggest: "Sugiere algo",
    suggestHint: "¿Qué más debería pagar este dinero?",
    join: "Únete a la lucha",
    joinText: "¿Quieres seguir exigiendo que los multimillonarios rindan cuentas en Florida? Deja tu correo.",
    keep: "Seguir en contacto",
    already: "¡Ya estás en la lista! ✊",
    youreIn: "¡Listo! ✊",
    modalTitle: "SUGIERE UNA IDEA DE GASTO",
    thanks: "¡Gracias por tu idea!",
    review: "La revisaremos para próximas actualizaciones.",
    question: "¿Qué debería pagar este dinero? *",
    placeholder: "Ej.: ampliar el transporte público, crear una línea estatal de salud mental...",
    yourEmail: "Tu correo",
    optional: "(opcional)",
    emailPlaceholder: "tu@correo.com",
    updates: "Recibe noticias de la lucha para que los multimillonarios rindan cuentas en Florida.",
    submitting: "Enviando...",
    submit: "Enviar idea",
    errors: {
      check: "Revisa lo que escribiste e inténtalo de nuevo.",
      many: "Demasiados intentos. Espera un momento.",
      failed: "No se pudo enviar. Inténtalo más tarde.",
    },
  },
  footer: {
    disclaimer: "Solo con fines educativos y de entretenimiento.",
    sourcedFrom: "Datos de",
    and: "y",
    forbes: "Cifras de patrimonio de Forbes a enero de 2026.",
    madeBy: "Hecho con ❤️ por un floridano.",
  },
  notFound: {
    message: "No encontramos esta página",
    home: "Volver al inicio",
  },
  richest: {
    title: (top26) =>
      top26
        ? "Las 26 personas más ricas de Florida (2026): lista de multimillonarios"
        : "Las personas más ricas de Florida (2026): lista de multimillonarios y fortunas",
    description: (top26) =>
      top26
        ? "Las 26 personas más ricas de Florida ordenadas por fortuna: multimillonarios de Florida, el origen de su riqueza y dónde viven."
        : "Conoce a la persona más rica de Florida y la lista completa de multimillonarios de Florida ordenados por fortuna, de dónde se mudó cada uno y los impuestos que dejaron atrás.",
    h1: (top26) => (top26 ? "LAS 26 PERSONAS MÁS RICAS DE FLORIDA" : "LAS PERSONAS MÁS RICAS DE FLORIDA"),
    crumb: (top26) => (top26 ? "Las 26 personas más ricas de Florida" : "Las personas más ricas de Florida"),
    listName: (top26) => (top26 ? "Las 26 personas más ricas de Florida" : "Las personas más ricas de Florida"),
    listDescription: (top26) =>
      top26
        ? "Lista de los 26 multimillonarios más ricos de Florida, ordenados por fortuna."
        : "Lista de los multimillonarios más ricos de Florida, ordenados por fortuna, con el lugar de donde se mudó cada uno.",
    home: "Inicio",
    introBefore: (n) => `Los ${n} residentes más ricos de Florida controlan cerca de `,
    introAfter: (moved, n) =>
      ` en patrimonio. ${moved} de estos ${n} multimillonarios se mudaron aquí desde otro estado o país. Florida no cobra impuesto sobre la renta, impuesto sucesorio ni impuesto sobre herencias.`,
    stats: {
      tracked: "Multimillonarios en la lista",
      combined: "Riqueza combinada",
      moved: "Llegaron de fuera del estado",
      incomeTax: "Impuesto estatal sobre la renta",
    },
    listHeading: "LISTA DE MULTIMILLONARIOS DE FLORIDA, ORDENADOS POR FORTUNA",
    source: "Origen",
    city: "Ciudad",
    movedFrom: "Se mudó de",
    bornInFlorida: "Nació en Florida",
    caption:
      "Multimillonarios de Florida ordenados por fortuna, con el origen de su riqueza, su ciudad y el lugar de donde se mudaron.",
    columns: { name: "Nombre", netWorth: "Fortuna", source: "Origen de la riqueza", city: "Ciudad en Florida" },
    whyHeading: "POR QUÉ FLORIDA NO COBRA NADA DE ESTA RIQUEZA",
    why1:
      "Florida no tiene impuesto sobre la renta personal, impuesto sucesorio ni impuesto sobre herencias. Eso tienen en común las mudanzas de la lista: fortunas de fondos de inversión y de tecnología hechas en California, Nueva York, Illinois y Connecticut, que cambiaron su domicilio a Miami y Palm Beach cuando llegó la cuenta de impuestos.",
    why2:
      "El resultado es un estado que corteja a los multimillonarios mientras sus escuelas públicas están casi al fondo del país en salario de maestros, en el puesto 47 de 50, y los distritos siguen cerrando escuelas y recortando fondos para las aulas. Un pequeño cobro anual sobre la riqueza de esta lista podría ayudar a revertir esa falta de inversión.",
    tryCta: "PRUEBA EL SIMULADOR →",
    faqHeading: "PREGUNTAS FRECUENTES",
    footnote:
      "Las cifras de patrimonio son aproximadas, vienen de listas públicas de multimillonarios y cambian con los mercados.",
    q1: () => "¿Quién es la persona más rica de Florida?",
    a1: (p) =>
      `${p.name} es la persona más rica de Florida, con cerca de $${p.worth} mil millones de ${p.source}. ${p.name} se mudó a ${p.city} desde ${p.from} en ${p.year}.`,
    q2: "¿Cuántos multimillonarios viven en Florida?",
    a2: (n, total) =>
      `Forbes contó 138 multimillonarios viviendo en Florida en octubre de 2026. Los ${n} de esta lista suman cerca de ${total} en patrimonio.`,
    q3: "¿Por qué tantos multimillonarios se mudan a Florida?",
    a3: "Florida no tiene impuesto estatal sobre la renta, impuesto sucesorio ni impuesto sobre herencias. De los residentes más ricos de esta lista, solo uno hizo su fortuna en el estado. El resto llegó de estados con impuestos más altos.",
    q4: "¿Dónde viven los multimillonarios de Florida?",
    a4: "La mayoría vive en Miami, Miami Beach, Palm Beach y en islas como Indian Creek y Bal Harbour.",
  },
};
