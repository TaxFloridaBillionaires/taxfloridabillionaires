import type { Billionaire, SpendingItem } from "@/data/gameData";
import type { Lang } from "./lang";

type Other = Exclude<Lang, "en">;

interface ItemCopy {
  name: string;
  description: string;
  /** As it reads after "per": "aula", "100 familias". */
  unit: string;
  /** What gets counted in the results, for one and for several. */
  one: string;
  many: string;
  context?: string;
}

const item = (name: string, description: string, unit: string, one: string, many: string, context?: string): ItemCopy => ({
  name, description, unit, one, many, context,
});
/** Creole nouns do not change for the plural. */
const htItem = (name: string, description: string, unit: string, label: string, context?: string): ItemCopy =>
  item(name, description, unit, label, label, context);

export const itemCopy: Record<Other, Record<string, ItemCopy>> = {
  es: {
    prek_classroom: item("Aula de pre-K universal", "Paga un aula de pre-K para 20 niños por un año", "aula", "aula", "aulas", "Nueva York invirtió $400 M y Nuevo México $300 M en pre-K universal"),
    prek_teacher_salary: item("Salario de maestro de pre-K", "Paga a un educador de primera infancia por un año", "maestro de pre-K", "maestro de pre-K", "maestros de pre-K"),
    child_care_subsidy: item("Subsidios de cuidado infantil", "Subsidia el cuidado infantil de 100 familias de bajos ingresos por un año", "100 familias", "familia", "familias"),
    school_counselor: item("Consejeros escolares", "Contrata a un consejero escolar por un año", "consejero", "consejero", "consejeros"),
    medicaid_gap: item("Cubrir el hueco de Medicaid", "Cubre el hueco de $3 mil M que los recortes a Medicaid dejarían en la economía de Florida", "hueco de Medicaid cubierto", "hueco de Medicaid cubierto", "huecos de Medicaid cubiertos", "Los recortes propuestos podrían causar 33,000 despidos y una caída económica de $3 mil M, según el Commonwealth Fund"),
    medicaid_enrollee: item("Cobertura de Medicaid", "Cubre a una persona en Medicaid por un año (unos $8,400 en promedio)", "persona", "persona", "personas"),
    community_health_center: item("Centro de salud comunitario", "Construye y opera un centro de salud comunitario por un año", "centro", "centro", "centros"),
    nursing_home_staff: item("Personal de hogares de ancianos", "Paga el personal necesario en un hogar de ancianos por un año", "hogar", "hogar", "hogares"),
    save_healthcare_jobs: item("Salvar empleos de salud", "Evita despidos de trabajadores de salud (salario promedio de $55 mil)", "empleo salvado", "empleo salvado", "empleos salvados", "17,000 empleos de salud y otros 16,000 empleos en riesgo por los recortes a Medicaid"),
    save_teacher_jobs: item("Salvar a maestros de escuelas públicas", "Paga un puesto de maestro de escuela pública por un año (unos $55 mil)", "maestro de escuela pública", "maestro de escuela pública", "maestros de escuela pública"),
    first_responder_retention: item("Retener al personal de emergencia", "Evita que un bombero o paramédico se vaya por el bajo salario (unos $60 mil al año)", "bombero o paramédico", "bombero o paramédico", "bomberos o paramédicos"),
    park_rangers: item("Guardaparques estatales", "Paga un puesto de guardaparques estatal por un año (unos $45 mil)", "guardaparques", "guardaparques", "guardaparques"),
    local_tax_gap: item("Cubrir el hueco de ingresos locales", "Reemplaza los $177 M en impuestos locales que los recortes ponen en riesgo", "hueco de ingresos cubierto", "hueco de ingresos cubierto", "huecos de ingresos cubiertos", "$177 M en impuestos locales de Florida en riesgo, según un estudio del Commonwealth Fund"),
    public_transit: item("Más transporte público", "Paga una nueva ruta de autobús o tren para un área metropolitana", "ruta", "ruta", "rutas"),
    flood_resilience: item("Protección contra inundaciones y huracanes", "Construye muros de contención, drenajes y obras contra tormentas", "proyecto", "proyecto", "proyectos"),
    rural_broadband: item("Internet rural", "Lleva internet de alta velocidad a un condado de Florida con poco servicio", "condado", "condado", "condados"),
    school_repairs: item("Reparación de escuelas", "Arregla edificios de escuelas públicas en mal estado", "escuela", "escuela", "escuelas"),
    power_grid: item("Red eléctrica más resistente", "Protege contra tormentas la infraestructura eléctrica de una región", "región", "región", "regiones"),
    clean_water: item("Agua limpia", "Renueva los sistemas viejos de agua y alcantarillado de un municipio", "municipio", "municipio", "municipios"),
    affordable_housing: item("Viviendas asequibles", "Construye 10 viviendas asequibles", "10 viviendas", "vivienda", "viviendas"),
    homelessness_program: item("Prevención de la falta de vivienda", "Paga realojamiento rápido para 200 personas", "200 personas", "persona", "personas"),
    school_meals: item("Desayuno y almuerzo escolar gratis", "Da dos comidas al día a 1,000 estudiantes durante todo el año escolar", "1,000 estudiantes", "estudiante", "estudiantes", "Los distritos de Florida volvieron a subir el precio del almuerzo en 2026 por el aumento del costo de la comida"),
    summer_food: item("Ayuda de comida en verano", "Da a 10,000 niños $120 en ayuda para comida durante el verano", "10,000 niños", "niño", "niños", "Florida decidió no participar en SUN Bucks, el programa federal de ayuda para comida en verano"),
    college_tuition: item("Matrícula universitaria completa", "Cubre un año de matrícula y cuotas estatales para un estudiante (unos $6,400)", "estudiante", "estudiante", "estudiantes"),
    afterschool_site: item("Programa después de clases", "Opera un programa después de clases y de verano en una escuela por un año", "sede", "sede", "sedes"),
    mobile_crisis_team: item("Equipo móvil de crisis de salud mental", "Paga un equipo móvil de respuesta a crisis, disponible a toda hora, por un año", "equipo", "equipo", "equipos"),
    school_nurse: item("Enfermeras escolares", "Pon una enfermera a tiempo completo en una escuela pública por un año (unos $60 mil)", "enfermera", "enfermera", "enfermeras"),
    home_hardening: item("Ayudas para reforzar casas", "Protege 100 casas contra tormentas con ayudas de $10,000 contra daños por viento", "100 casas", "casa", "casas", "Las ayudas de My Safe Florida Home llegan hasta $10,000 y se quedan sin fondos cada año"),
    shelter_retrofit: item("Mejoras a refugios contra huracanes", "Adapta una escuela pública para que sirva como refugio certificado contra tormentas", "escuela", "escuela", "escuelas"),
    everglades_restoration: item("Everglades y calidad del agua", "Paga un proyecto de restauración de humedales o de tratamiento de aguas de lluvia", "proyecto", "proyecto", "proyectos"),
    electric_school_bus: item("Autobuses escolares eléctricos", "Reemplaza un autobús diésel por uno eléctrico con aire acondicionado", "autobús", "autobús", "autobuses"),
  },
  ht: {
    prek_classroom: htItem("Salklas pre-K pou tout timoun", "Peye yon salklas pre-K pou 20 timoun pandan yon ane", "salklas", "salklas", "Nouyòk envesti $400 M e Nouvo Meksik $300 M nan pre-K pou tout timoun"),
    prek_teacher_salary: htItem("Salè pwofesè pre-K", "Peye yon edikatè timoun piti pandan yon ane", "pwofesè pre-K", "pwofesè pre-K"),
    child_care_subsidy: htItem("Sibvansyon pou gadri", "Ede 100 fanmi ki pa gen anpil mwayen peye gadri pandan yon ane", "100 fanmi", "fanmi"),
    school_counselor: htItem("Konseye lekòl", "Anboche yon konseye lekòl pandan yon ane", "konseye", "konseye"),
    medicaid_gap: htItem("Bouche twou Medicaid la", "Kouvri twou $3 milya koupe nan Medicaid ta kite nan ekonomi Florid", "twou Medicaid bouche", "twou Medicaid bouche", "Koupe yo pwopoze yo ta ka lakòz 33,000 revokasyon ak yon pèt $3 milya nan ekonomi an, dapre Commonwealth Fund"),
    medicaid_enrollee: htItem("Kouvèti Medicaid", "Kouvri yon moun nan Medicaid pandan yon ane (anviwon $8,400 an mwayèn)", "moun", "moun"),
    community_health_center: htItem("Sant sante kominotè", "Bati epi fè yon sant sante kominotè mache pandan yon ane", "sant", "sant"),
    nursing_home_staff: htItem("Anplwaye mezon retrèt", "Peye ase anplwaye nan yon mezon retrèt pandan yon ane", "mezon retrèt", "mezon retrèt"),
    save_healthcare_jobs: htItem("Sove travay nan sante", "Anpeche revokasyon travayè sante (salè mwayèn $55 mil)", "travay sove", "travay sove", "17,000 travay nan sante ak 16,000 lòt travay an danje akòz koupe nan Medicaid"),
    save_teacher_jobs: htItem("Sove pwofesè lekòl piblik", "Peye yon pòs pwofesè lekòl piblik pandan yon ane (anviwon $55 mil)", "pwofesè lekòl piblik", "pwofesè lekòl piblik"),
    first_responder_retention: htItem("Kenbe sekouris yo", "Anpeche yon ponpye oswa yon anbilansye kite travay la akòz ti salè (anviwon $60 mil pa ane)", "sekouris", "sekouris"),
    park_rangers: htItem("Gad pak eta a", "Peye yon pòs gad pak eta a pandan yon ane (anviwon $45 mil)", "gad pak", "gad pak"),
    local_tax_gap: htItem("Bouche twou revni lokal yo", "Ranplase $177 M nan taks lokal koupe yo mete an danje", "twou revni bouche", "twou revni bouche", "$177 M nan taks lokal Florid an danje, dapre yon etid Commonwealth Fund"),
    public_transit: htItem("Plis transpò piblik", "Peye yon nouvo liy bis oswa tren pou yon gwo vil", "liy", "liy"),
    flood_resilience: htItem("Pwoteksyon kont inondasyon ak siklòn", "Bati mi bò lanmè, kanal drenaj ak travay pwoteksyon kont tanpèt", "pwojè", "pwojè"),
    rural_broadband: htItem("Entènèt nan zòn riral", "Mete entènèt rapid nan yon konte Florid ki manke sèvis", "konte", "konte"),
    school_repairs: htItem("Reparasyon lekòl", "Ranje bilding lekòl piblik k ap kraze", "lekòl", "lekòl"),
    power_grid: htItem("Rezo elektrik ki pi solid", "Pwoteje rezo elektrik yon rejyon kont tanpèt", "rejyon", "rejyon"),
    clean_water: htItem("Dlo pwòp", "Renove ansyen sistèm dlo ak egou yon minisipalite", "minisipalite", "minisipalite"),
    affordable_housing: htItem("Kay abòdab", "Bati 10 kay abòdab", "10 kay", "kay"),
    homelessness_program: htItem("Anpeche moun rete san kay", "Peye pou reloje 200 moun rapidman", "200 moun", "moun"),
    school_meals: htItem("Manje maten ak midi gratis nan lekòl", "Bay 1,000 elèv de repa pa jou pandan tout ane lekòl la", "1,000 elèv", "elèv", "Distri Florid yo te monte pri manje midi a ankò an 2026 paske manje vin pi chè"),
    summer_food: htItem("Èd manje pou ete", "Bay 10,000 timoun $120 pou achte manje pandan ete a", "10,000 timoun", "timoun", "Florid te chwazi pa patisipe nan SUN Bucks, pwogram federal èd manje pou ete a"),
    college_tuition: htItem("Tout frè inivèsite", "Peye yon ane frè inivèsite eta a pou yon etidyan (anviwon $6,400)", "etidyan", "etidyan"),
    afterschool_site: htItem("Pwogram apre lekòl", "Fè yon pwogram apre lekòl ak pwogram ete mache nan yon lekòl pandan yon ane", "sit", "sit"),
    mobile_crisis_team: htItem("Ekip mobil pou kriz sante mantal", "Peye yon ekip mobil ki reponn kriz 24 sou 24 pandan yon ane", "ekip", "ekip"),
    school_nurse: htItem("Enfimyè lekòl", "Mete yon enfimyè aplentan nan yon lekòl piblik pandan yon ane (anviwon $60 mil)", "enfimyè", "enfimyè"),
    home_hardening: htItem("Èd pou ranfòse kay", "Pwoteje 100 kay kont tanpèt ak èd $10,000 kont dega van", "100 kay", "kay", "Èd My Safe Florida Home yo pa depase $10,000 e lajan an fini chak ane"),
    shelter_retrofit: htItem("Amelyorasyon abri kont siklòn", "Adapte yon lekòl piblik pou l sèvi kòm abri sètifye kont tanpèt", "lekòl", "lekòl"),
    everglades_restoration: htItem("Everglades ak kalite dlo", "Peye yon pwojè pou retabli marekaj oswa trete dlo lapli", "pwojè", "pwojè"),
    electric_school_bus: htItem("Bis lekòl elektrik", "Ranplase yon bis dizèl ak yon bis elektrik ki gen èkondisyone", "bis", "bis"),
  },
};

export interface LocalItem {
  name: string;
  description: string;
  unit: string;
  context?: string;
}

/** A spending item's wording in the visitor's language; English comes from the item itself. */
export const itemText = (it: SpendingItem, lang: Lang): LocalItem => {
  const copy = lang === "en" ? undefined : itemCopy[lang][it.id];
  if (!copy) return { name: it.name, description: it.description, unit: it.unit, context: it.realWorldContext };
  return { name: copy.name, description: copy.description, unit: copy.unit, context: copy.context };
};

export const categoryCopy: Record<Other, Record<SpendingItem["category"], string>> = {
  es: {
    education: "Educación temprana",
    healthcare: "Salud y Medicaid",
    infrastructure: "Infraestructura e ingresos",
    housing: "Vivienda asequible",
    jobs: "Proteger empleos",
  },
  ht: {
    education: "Edikasyon timoun piti",
    healthcare: "Swen sante ak Medicaid",
    infrastructure: "Enfrastrikti ak revni",
    housing: "Lojman abòdab",
    jobs: "Pwoteje travay",
  },
};

type BudgetKind = SpendingItem["category"] | "mixed";
export const budgetCopy: Record<Other, Record<BudgetKind, { label: string; posterLines: [string, string]; goesTo: string }>> = {
  es: {
    education: { label: "Escuelas primero", posterLines: ["FINANCIAR", "LAS ESCUELAS"], goesTo: "escuelas y cuidado infantil" },
    healthcare: { label: "Salud primero", posterLines: ["FINANCIAR", "LA SALUD"], goesTo: "salud" },
    jobs: { label: "Empleos primero", posterLines: ["SALVAR", "EMPLEOS"], goesTo: "mantener en su puesto a maestros, enfermeras y personal de emergencia" },
    infrastructure: { label: "Reconstruir primero", posterLines: ["RECONSTRUIR", "FLORIDA"], goesTo: "transporte público, agua limpia y protección contra tormentas" },
    housing: { label: "Vivienda primero", posterLines: ["DAR TECHO", "A NUESTRA GENTE"], goesTo: "vivienda" },
    mixed: { label: "Un poco de todo", posterLines: ["FINANCIAR", "TODO"], goesTo: "escuelas, salud, vivienda y más" },
  },
  ht: {
    education: { label: "Lekòl an premye", posterLines: ["FINANSE", "LEKÒL YO"], goesTo: "lekòl ak gadri" },
    healthcare: { label: "Sante an premye", posterLines: ["FINANSE", "SWEN SANTE"], goesTo: "swen sante" },
    jobs: { label: "Travay an premye", posterLines: ["SOVE", "TRAVAY YO"], goesTo: "kenbe pwofesè, enfimyè ak sekouris nan travay yo" },
    infrastructure: { label: "Rebati an premye", posterLines: ["REBATI", "FLORID"], goesTo: "transpò piblik, dlo pwòp ak pwoteksyon kont tanpèt" },
    housing: { label: "Lojman an premye", posterLines: ["LOJE", "VWAZEN NOU YO"], goesTo: "lojman" },
    mixed: { label: "Yon ti kras nan tout", posterLines: ["FINANSE", "TOUT BAGAY"], goesTo: "lekòl, swen sante, lojman ak plis ankò" },
  },
};

// ---- Billionaire list ----
// Each entry is [Spanish, Haitian Creole], keyed by the English wording in gameData.

type Pair = [string, string];
const pick = (map: Record<string, Pair>, key: string, lang: Other) => map[key]?.[lang === "es" ? 0 : 1] ?? key;

export const industryCopy: Record<string, Pair> = {
  Technology: ["Tecnología", "Teknoloji"],
  Finance: ["Finanzas", "Finans"],
  "Real Estate": ["Bienes raíces", "Byen imobilye"],
  Healthcare: ["Salud", "Sante"],
  "Auto/Sports": ["Autos/Deportes", "Machin/Espò"],
  "Food & Beverage": ["Alimentos y bebidas", "Manje ak bwason"],
  Travel: ["Viajes", "Vwayaj"],
  "Finance/Sports": ["Finanzas/Deportes", "Finans/Espò"],
  "Energy/Sports": ["Energía/Deportes", "Enèji/Espò"],
  "Private Equity": ["Capital privado", "Kapital prive"],
  Sports: ["Deportes", "Espò"],
  Retail: ["Comercio", "Komès"],
  Airlines: ["Aerolíneas", "Konpayi avyon"],
  Media: ["Medios", "Medya"],
  "Consumer Goods": ["Bienes de consumo", "Pwodui konsomasyon"],
  "Healthcare/Sports": ["Salud/Deportes", "Sante/Espò"],
  Hospitality: ["Hotelería", "Otèl"],
  Energy: ["Energía", "Enèji"],
  Construction: ["Construcción", "Konstriksyon"],
  Telecom: ["Telecomunicaciones", "Telekominikasyon"],
};

/** Only sources that are descriptions; company and team names stay as they are. */
export const sourceCopy: Record<string, Pair> = {
  "Natural gas / Buffalo Bills": ["Gas natural / Buffalo Bills", "Gaz natirèl / Buffalo Bills"],
  "Staffing / Ravens": ["Agencias de personal / Ravens", "Ajans anplwa / Ravens"],
  "Real estate, investments": ["Bienes raíces, inversiones", "Byen imobilye, envestisman"],
  "Real estate": ["Bienes raíces", "Byen imobilye"],
  "Netscape, investments": ["Netscape, inversiones", "Netscape, envestisman"],
  "Hedge funds": ["Fondos de cobertura", "Fon spekilatif"],
  "IndiGo airline": ["Aerolínea IndiGo", "Konpayi avyon IndiGo"],
  "Real estate / media": ["Bienes raíces / medios", "Byen imobilye / medya"],
  "Celsius energy drinks": ["Bebidas energéticas Celsius", "Bwason enèji Celsius"],
  "Vogue International hair care": ["Productos para el cabello Vogue International", "Pwodui cheve Vogue International"],
  "Investments, optometry": ["Inversiones, optometría", "Envestisman, optometri"],
  "Investments (Hostess, Pabst)": ["Inversiones (Hostess, Pabst)", "Envestisman (Hostess, Pabst)"],
  "Shopping centers, 49ers": ["Centros comerciales, 49ers", "Sant komèsyal, 49ers"],
  "Endorsements, Hornets stake": ["Contratos publicitarios, participación en los Hornets", "Kontra piblisite, pati nan Hornets"],
  "Casinos, hotels": ["Casinos, hoteles", "Kazino, otèl"],
  "Wrigley chewing gum": ["Chicles Wrigley", "Chiklèt Wrigley"],
  "Biotech investing": ["Inversiones en biotecnología", "Envestisman nan byoteknoloji"],
  "Brown & Brown insurance": ["Seguros Brown & Brown", "Asirans Brown & Brown"],
  "Westlake chemicals": ["Químicos Westlake", "Pwodui chimik Westlake"],
  "NVR homebuilding": ["Constructora de viviendas NVR", "Konstriksyon kay NVR"],
  "Natural gas investments": ["Inversiones en gas natural", "Envestisman nan gaz natirèl"],
  "Real estate and farmland": ["Bienes raíces y tierras agrícolas", "Byen imobilye ak tè agrikòl"],
  Telecoms: ["Telecomunicaciones", "Telekominikasyon"],
  Pharmaceuticals: ["Farmacéuticas", "Pwodui famasetik"],
};

/** Places with their own name in Spanish or Creole; the rest read the same. */
export const placeCopy: Record<string, Pair> = {
  "Born in FL (rare!)": ["Nació en Florida (¡raro!)", "Fèt nan Florid (sa ra!)"],
  "Florida-based": ["Establecido en Florida", "Baze nan Florid"],
  "Not reported": ["No reportado", "Pa rapòte"],
  "New York, NY": ["Nueva York, NY", "Nouyòk, NY"],
  "New York": ["Nueva York", "Nouyòk"],
  "New Jersey": ["Nueva Jersey", "Nou Jèze"],
  California: ["California", "Kalifòni"],
  "North Carolina": ["Carolina del Norte", "Kawolin di Nò"],
  Pennsylvania: ["Pensilvania", "Pennsilvani"],
  "Philadelphia, PA": ["Filadelfia, PA", "Filadèlfi, PA"],
  Texas: ["Texas", "Tegzas"],
  Germany: ["Alemania", "Almay"],
  "Toronto, Canada (originally)": ["Toronto, Canadá (originalmente)", "Toronto, Kanada (orijin)"],
  "Montreal, Canada (originally)": ["Montreal, Canadá (originalmente)", "Monreyal, Kanada (orijin)"],
  "Russia (originally)": ["Rusia (originalmente)", "Larisi (orijin)"],
  "Venezuela (originally)": ["Venezuela (originalmente)", "Venezyela (orijin)"],
  "Bolivia (originally)": ["Bolivia (originalmente)", "Bolivi (orijin)"],
};

export const yearCopy: Record<string, Pair> = {
  Unknown: ["año desconocido", "ane pa konnen"],
  "N/A": ["N/A", "N/A"],
};

export const whyCopy: Record<string, Pair> = {
  "Said he wanted to be closer to his parents": ["Dijo que quería estar más cerca de sus padres", "Li di li te vle pi pre paran li"],
  "Spent $173.4M on two estates in Miami's Coconut Grove": ["Gastó $173.4 M en dos propiedades en Coconut Grove, Miami", "Li depanse $173.4 M nan de gwo pwopriyete nan Coconut Grove, Miami"],
  "Made $173M Palm Beach estate near Mar-a-Lago his official residence": ["Hizo de su propiedad de $173 M en Palm Beach, cerca de Mar-a-Lago, su residencia oficial", "Li fè pwopriyete $173 M li nan Palm Beach, toupre Mar-a-Lago, tounen rezidans ofisyèl li"],
  "Left after CT governor was re-elected — 'I was actually very mad'": ["Se fue cuando reeligieron al gobernador de Connecticut: 'La verdad, estaba muy enojado'", "Li pati apre yo te reyeli gouvènè Connecticut la: 'Anverite, mwen te fache anpil'"],
  "Cited 25 bullet holes in front of his Chicago building": ["Mencionó 25 agujeros de bala frente a su edificio en Chicago", "Li pale de 25 twou bal devan bilding li nan Chicago"],
  "Could have owed $500M in NJ state taxes over 3 years": ["Podría haber debido $500 M en impuestos estatales de Nueva Jersey en 3 años", "Li ta ka dwe $500 M nan taks eta Nou Jèze sou 3 ane"],
  "Tax-friendly environment and business opportunities": ["Impuestos bajos y oportunidades de negocio", "Taks ki ba ak okazyon biznis"],
  "Moved after selling pharma company for $3.5B": ["Se mudó después de vender una farmacéutica por $3.5 mil M", "Li deplase apre li vann yon konpayi famasetik pou $3.5 milya"],
  "Early Tesla and SpaceX investor who made Miami his home": ["Uno de los primeros inversionistas de Tesla y SpaceX; hizo de Miami su hogar", "Youn nan premye envestisè Tesla ak SpaceX; li fè Miami tounen lakay li"],
  "Never publicly explained the move": ["Nunca explicó la mudanza en público", "Li pa janm esplike demenajman an an piblik"],
  "No reason given publicly": ["No dio ninguna razón en público", "Li pa bay okenn rezon an piblik"],
  "Only top billionaire who actually made fortune in FL": ["El único de los más ricos que de verdad hizo su fortuna en Florida", "Sèl nan pi gwo milyadè yo ki fè richès li nan Florid vre"],
  "Bought mansion; shifted primary residence": ["Compró una mansión y cambió su residencia principal", "Li achte yon gwo kay epi chanje rezidans prensipal li"],
  "Bought home in 2010, gradually made it primary residence": ["Compró una casa en 2010 y poco a poco la hizo su residencia principal", "Li achte yon kay an 2010 epi ti kras pa ti kras li fè l tounen rezidans prensipal li"],
  "Expanded firm's existing Miami office": ["Amplió la oficina que su firma ya tenía en Miami", "Li agrandi biwo konpayi li te deja genyen nan Miami"],
  "Established FL residence": ["Estableció su residencia en Florida", "Li etabli rezidans li nan Florid"],
  "Family relocated": ["La familia se mudó", "Fanmi an deplase"],
  "Made fortune shorting housing bubble, moved to FL": ["Hizo su fortuna apostando contra la burbuja inmobiliaria y se mudó a Florida", "Li fè richès li nan parye kont bil imobilye a, epi li deplase vin Florid"],
  "Hedge fund co-founder who now calls Palm Beach home": ["Cofundador de un fondo de cobertura que ahora vive en Palm Beach", "Kofondatè yon fon spekilatif ki rete Palm Beach kounye a"],
  "Listed CT estate for sale, moved firm to Miami": ["Puso en venta su propiedad en Connecticut y mudó su firma a Miami", "Li mete pwopriyete li nan Connecticut an vant epi deplase konpayi li vin Miami"],
  "Real estate investments in FL": ["Inversiones en bienes raíces en Florida", "Envestisman nan byen imobilye nan Florid"],
  "Co-founded H.I.G. Capital in Miami": ["Cofundó H.I.G. Capital en Miami", "Li te youn nan fondatè H.I.G. Capital nan Miami"],
  "Made Palm Beach his base": ["Hizo de Palm Beach su base", "Li fè Palm Beach tounen baz li"],
  "Family investment office relocated south": ["La oficina de inversiones de la familia se mudó al sur", "Biwo envestisman fanmi an deplase nan sid"],
  "Tax-advantaged relocation": ["Mudanza con ventajas de impuestos", "Demenajman ki bay avantaj nan taks"],
  "Paid $38.2M for a Surf Club penthouse": ["Pagó $38.2 M por un penthouse en el Surf Club", "Li peye $38.2 M pou yon pentawous nan Surf Club"],
  "Winters and residence moved to Florida": ["Pasa los inviernos en Florida y trasladó aquí su residencia", "Li pase ivè nan Florid e li deplase rezidans li isit"],
  "Moved primary residence to Palm Beach": ["Trasladó su residencia principal a Palm Beach", "Li deplase rezidans prensipal li nan Palm Beach"],
  "Relocated to South Florida": ["Se mudó al sur de Florida", "Li deplase vin nan Sid Florid"],
  "Said the move saved him about $5M a year in New York taxes": ["Dijo que la mudanza le ahorró unos $5 M al año en impuestos de Nueva York", "Li di demenajman an fè l ekonomize anviwon $5 M pa ane nan taks Nouyòk"],
  "Long-time Florida resident": ["Vive en Florida desde hace muchos años", "Li rete Florid depi lontan"],
  "Bought Florida estate and shifted residence": ["Compró una propiedad en Florida y cambió su residencia", "Li achte yon pwopriyete nan Florid epi chanje rezidans li"],
  "Changed his official residence to Mar-a-Lago, citing New York taxes": ["Cambió su residencia oficial a Mar-a-Lago y mencionó los impuestos de Nueva York", "Li chanje rezidans ofisyèl li pou Mar-a-Lago, e li pale de taks Nouyòk yo"],
  "Bought Miami Beach property and shifted residence": ["Compró una propiedad en Miami Beach y cambió su residencia", "Li achte yon pwopriyete nan Miami Beach epi chanje rezidans li"],
  "Built the business in Florida": ["Levantó el negocio en Florida", "Li bati biznis la nan Florid"],
  "Long-time Palm Beach resident": ["Vive en Palm Beach desde hace muchos años", "Li rete Palm Beach depi lontan"],
  "Made Florida his primary residence": ["Hizo de Florida su residencia principal", "Li fè Florid tounen rezidans prensipal li"],
  "Moved Arthrex headquarters to Naples": ["Mudó la sede de Arthrex a Naples", "Li deplase syèj Arthrex nan Naples"],
  "Made Naples his primary home": ["Hizo de Naples su hogar principal", "Li fè Naples tounen kay prensipal li"],
  "Established Florida residence": ["Estableció su residencia en Florida", "Li etabli rezidans li nan Florid"],
  "Built the company in Clearwater": ["Levantó la empresa en Clearwater", "Li bati konpayi an nan Clearwater"],
  "WeatherTech founder with a Fort Lauderdale waterfront home": ["Fundador de WeatherTech, con una casa frente al agua en Fort Lauderdale", "Fondatè WeatherTech, ak yon kay bò dlo nan Fort Lauderdale"],
  "Family residence in Palm Beach": ["Residencia familiar en Palm Beach", "Rezidans fanmi an nan Palm Beach"],
  "Native Floridian investor and philanthropist": ["Inversionista y filántropo nacido en Florida", "Envestisè ak filantwòp ki fèt nan Florid"],
  "Built Chewy in South Florida": ["Levantó Chewy en el sur de Florida", "Li bati Chewy nan Sid Florid"],
  "Relocated to Miami Beach": ["Se mudó a Miami Beach", "Li deplase vin Miami Beach"],
  "Long-time Tampa resident": ["Vive en Tampa desde hace muchos años", "Li rete Tampa depi lontan"],
  "Built Jupiter estate and became a Florida resident": ["Construyó una propiedad en Jupiter y se hizo residente de Florida", "Li bati yon pwopriyete nan Jupiter epi li vin rezidan Florid"],
  "Moved to Florida after leaving Wynn Resorts": ["Se mudó a Florida después de dejar Wynn Resorts", "Li deplase vin Florid apre li kite Wynn Resorts"],
  "Paid about $123M for a Palm Beach oceanfront mansion": ["Pagó unos $123 M por una mansión frente al mar en Palm Beach", "Li peye anviwon $123 M pou yon gwo kay bò lanmè nan Palm Beach"],
  "Built his car dealerships in Miami": ["Levantó sus concesionarios de autos en Miami", "Li bati biznis vann machin li yo nan Miami"],
  "Ashley Furniture CEO living in St. Petersburg": ["Director ejecutivo de Ashley Furniture; vive en St. Petersburg", "Direktè jeneral Ashley Furniture; li rete St. Petersburg"],
  "Built National Beverage in Florida": ["Levantó National Beverage en Florida", "Li bati National Beverage nan Florid"],
  "Bought $44M penthouse; said he's 'enjoying the sunshine of South Florida'": ["Compró un penthouse de $44 M; dijo que está 'disfrutando el sol del sur de Florida'", "Li achte yon pentawous $44 M; li di l ap 'pwofite solèy Sid Florid la'"],
  "Beer distribution fortune; lives in Palm Beach": ["Fortuna hecha distribuyendo cerveza; vive en Palm Beach", "Richès ki soti nan distribisyon byè; li rete Palm Beach"],
  "Moved his home from New Jersey to Boca Raton": ["Mudó su hogar de Nueva Jersey a Boca Raton", "Li deplase kay li soti Nou Jèze pou Boca Raton"],
  "Wrigley heir living in North Palm Beach": ["Heredero de Wrigley; vive en North Palm Beach", "Eritye Wrigley; li rete North Palm Beach"],
  "Built Raymond James in St. Petersburg": ["Levantó Raymond James en St. Petersburg", "Li bati Raymond James nan St. Petersburg"],
  "Bought up much of downtown Naples": ["Compró gran parte del centro de Naples", "Li achte yon gwo pati nan sant vil Naples"],
  "Hedge fund scientist living in Palm Beach County": ["Científico de un fondo de cobertura; vive en el condado de Palm Beach", "Syantis nan yon fon spekilatif; li rete nan Konte Palm Beach"],
  "Publicly said moving to Florida saved him millions in state income tax": ["Dijo en público que mudarse a Florida le ahorró millones en impuesto estatal sobre la renta", "Li di an piblik demenaje vin Florid fè l ekonomize plizyè milyon nan taks eta sou revni"],
  "Biotech investor living in Delray Beach": ["Inversionista en biotecnología; vive en Delray Beach", "Envestisè nan byoteknoloji; li rete Delray Beach"],
  "Natural gas exporter living in Miami Beach": ["Exportador de gas natural; vive en Miami Beach", "Ekspòtatè gaz natirèl; li rete Miami Beach"],
  "Miami native; MasTec chairman and Inter Miami co-owner": ["Nacido en Miami; presidente de MasTec y copropietario del Inter Miami", "Li fèt Miami; prezidan MasTec ak youn nan pwopriyetè Inter Miami"],
  "Moved Starwood Capital's headquarters to Miami Beach": ["Mudó la sede de Starwood Capital a Miami Beach", "Li deplase syèj Starwood Capital nan Miami Beach"],
  "Built Brown & Brown in Daytona Beach": ["Levantó Brown & Brown en Daytona Beach", "Li bati Brown & Brown nan Daytona Beach"],
  "Liquor fortune; lives in Delray Beach": ["Fortuna hecha con licores; vive en Delray Beach", "Richès ki soti nan bwason alkòl; li rete Delray Beach"],
  "Former Oracle CEO living in Fort Lauderdale": ["Ex directora ejecutiva de Oracle; vive en Fort Lauderdale", "Ansyen direktris jeneral Oracle; li rete Fort Lauderdale"],
  "Based his new company, Flow, in Miami": ["Puso en Miami la sede de su nueva empresa, Flow", "Li mete nouvo konpayi li a, Flow, nan Miami"],
  "Largest shareholder of a German tech company; lives on Marco Island": ["Mayor accionista de una empresa alemana de tecnología; vive en Marco Island", "Pi gwo aksyonè yon konpayi teknoloji alman; li rete Marco Island"],
  "Founded GQG Partners in Fort Lauderdale": ["Fundó GQG Partners en Fort Lauderdale", "Li fonde GQG Partners nan Fort Lauderdale"],
  "Built the Related Group condo empire in Miami": ["Levantó el imperio de condominios de Related Group en Miami", "Li bati gwo biznis kondo Related Group nan Miami"],
  "Sandwich chain founder living in Key Largo": ["Fundador de una cadena de sándwiches; vive en Key Largo", "Fondatè yon chèn sandwich; li rete Key Largo"],
  "Chemicals fortune; lives in Lakeland": ["Fortuna hecha con químicos; vive en Lakeland", "Richès ki soti nan pwodui chimik; li rete Lakeland"],
  "Built his drug companies in Miami": ["Levantó sus farmacéuticas en Miami", "Li bati konpayi medikaman li yo nan Miami"],
  "Runs Ringling Bros. and Monster Jam from the Sarasota area": ["Dirige Ringling Bros. y Monster Jam desde la zona de Sarasota", "Li dirije Ringling Bros. ak Monster Jam depi zòn Sarasota"],
  "Seagram heir living in Palm Beach": ["Heredero de Seagram; vive en Palm Beach", "Eritye Seagram; li rete Palm Beach"],
  "Homebuilder living in Palm Beach": ["Constructor de viviendas; vive en Palm Beach", "Konstriktè kay; li rete Palm Beach"],
  "Sports drink founder living near Orlando": ["Fundador de una bebida deportiva; vive cerca de Orlando", "Fondatè yon bwason pou espò; li rete toupre Orlando"],
  "Developer and Trump envoy living in Miami Beach": ["Desarrollador inmobiliario y enviado de Trump; vive en Miami Beach", "Pwomotè imobilye ak anvwaye Trump; li rete Miami Beach"],
  "Gas investor living in Miami": ["Inversionista en gas; vive en Miami", "Envestisè nan gaz; li rete Miami"],
  "Property and farmland heir living in Delray Beach": ["Heredero de propiedades y tierras agrícolas; vive en Delray Beach", "Eritye pwopriyete ak tè agrikòl; li rete Delray Beach"],
  "Built and sold a Miami bank": ["Levantó y vendió un banco de Miami", "Li bati epi vann yon bank Miami"],
  "Built telecom business in South Florida": ["Levantó un negocio de telecomunicaciones en el sur de Florida", "Li bati yon biznis telekominikasyon nan Sid Florid"],
  "Moved himself and his hedge fund to South Florida": ["Se mudó con su fondo de cobertura al sur de Florida", "Li deplase ansanm ak fon spekilatif li vin nan Sid Florid"],
  "Drug company investor living in Manalapan": ["Inversionista en farmacéuticas; vive en Manalapan", "Envestisè nan konpayi medikaman; li rete Manalapan"],
  "Space company founder living in Naples": ["Fundador de empresas espaciales; vive en Naples", "Fondatè konpayi espasyal; li rete Naples"],
  "Aerospace parts founder living in Key West": ["Fundador de una empresa de piezas aeroespaciales; vive en Key West", "Fondatè yon konpayi pyès avyon; li rete Key West"],
  "Built Brightstar in Miami": ["Levantó Brightstar en Miami", "Li bati Brightstar nan Miami"],
  "Homebuilder executive living in Palm Beach": ["Ejecutivo de una constructora de viviendas; vive en Palm Beach", "Dirijan yon konpayi konstriksyon kay; li rete Palm Beach"],
  "Co-owner of the Tampa Bay Buccaneers": ["Tiene parte de los Tampa Bay Buccaneers", "Li gen pati nan Tampa Bay Buccaneers"],
  "Private credit executive living in Bal Harbour": ["Ejecutivo de crédito privado; vive en Bal Harbour", "Dirijan nan kredi prive; li rete Bal Harbour"],
  "Koch brother who made Palm Beach his home": ["Uno de los hermanos Koch; hizo de Palm Beach su hogar", "Youn nan frè Koch yo; li fè Palm Beach tounen lakay li"],
  "Fintech co-founder living in Miami": ["Cofundador de una empresa de tecnología financiera; vive en Miami", "Kofondatè yon konpayi teknoloji finansye; li rete Miami"],
  "Moved himself and his firm from Manhattan to Florida; reported as a tax-driven relocation": ["Se mudó con su firma de Manhattan a Florida; se reportó como una mudanza por impuestos", "Li deplase ansanm ak konpayi li soti Manhattan vin Florid; laprès di se pou taks li te fè sa"],
};

export interface LocalBillionaire {
  source: string;
  industry: string;
  movedFrom: string;
  movedYear: string;
  whyMoved: string;
}

/** A billionaire's wording in the visitor's language. Names, cities and companies stay as they are. */
export const billionaireText = (b: Billionaire, lang: Lang): LocalBillionaire => {
  if (lang === "en") return b;
  return {
    source: pick(sourceCopy, b.source, lang),
    industry: pick(industryCopy, b.industry, lang),
    movedFrom: pick(placeCopy, b.movedFrom, lang),
    movedYear: pick(yearCopy, b.movedYear, lang),
    whyMoved: pick(whyCopy, b.whyMoved, lang),
  };
};
