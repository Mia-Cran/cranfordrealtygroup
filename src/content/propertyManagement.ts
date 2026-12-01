import type { Locale } from "@/content/copy";

type Item = { title: string; body: string };
type Faq = { q: string; a: string };

type PmCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaCall: string;
  quickFacts: string[];
  includedTitle: string;
  includedBody: string;
  included: Item[];
  pricingTitle: string;
  pricing: Item[];
  faqTitle: string;
  faqBody: string;
  faqs: Faq[];
  formTitle: string;
  formBody: string;
  role: string;
  rentalsLink: string;
};

export const pmCopy: Record<Locale, PmCopy> = {
  en: {
    eyebrow: "Property management",
    title: "Property management in Macon & Middle Georgia",
    subtitle:
      "Hand the day-to-day of your rental to a local, bilingual family team. We find good tenants, collect the rent, and handle the calls, so you don't have to.",
    ctaPrimary: "Get a free rent estimate",
    ctaCall: "Call Maria",
    quickFacts: [
      "10% of monthly rent",
      "No leasing fee",
      "Free rental estimate at your property",
      "Cancel with 30 days' notice",
      "English & Spanish",
    ],
    includedTitle: "What's included",
    includedBody: "One monthly fee covers the work of running your rental.",
    included: [
      {
        title: "Marketing your rental",
        body: "We list your home on our website and other online rental sites, with clear photos and details.",
      },
      {
        title: "Showings",
        body: "We schedule and handle showings, so you're not juggling keys and last-minute texts.",
      },
      {
        title: "Tenant screening",
        body: "Renters apply online. We review income, rental history, and background, and we follow Fair Housing laws.",
      },
      {
        title: "Leases & move-in",
        body: "We prepare the Georgia lease and complete a written move-in condition report.",
      },
      {
        title: "Online rent collection",
        body: "Tenants pay rent online through RentRedi. No chasing checks or money orders.",
      },
      {
        title: "Repairs & maintenance",
        body: "Tenants send repair requests to us in RentRedi, and we coordinate the work. We call you first on anything over $500, except emergencies.",
      },
      {
        title: "Late rent & notices",
        body: "We follow up on late rent, charge late fees under the lease, and send the required notices.",
      },
      {
        title: "A local person who answers",
        body: "You work directly with Maria, and your messages get a prompt response. Our team is here for any question or concern, in English or Spanish.",
      },
    ],
    pricingTitle: "Simple pricing",
    pricing: [
      {
        title: "10% of monthly rent",
        body: "Our management fee is 10% of the monthly rent.",
      },
      {
        title: "No leasing fee",
        body: "We don't charge you extra to find and place a new tenant.",
      },
      {
        title: "Evictions are separate",
        body: "If an eviction is ever needed, that process is separate from the management fee. We explain it up front.",
      },
      {
        title: "No long-term trap",
        body: "You can cancel our management agreement with 30 days' written notice.",
      },
    ],
    faqTitle: "Questions landlords ask",
    faqBody: "Don't see your question? Call or text Maria at (478) 737-4973.",
    faqs: [
      {
        q: "How much does property management cost?",
        a: "Our fee is 10% of the monthly rent. There is no leasing fee for finding a tenant. If an eviction is ever needed, that process is separate from the management fee.",
      },
      {
        q: "Do you charge a fee to find a tenant?",
        a: "No. Marketing, showings, and screening are included. There is no separate leasing fee.",
      },
      {
        q: "Is the free rental estimate really free?",
        a: "Yes. We come to your rental, talk with you, and tell you what it should rent for, what work it may need, and how we can help. There is no cost and no obligation.",
      },
      {
        q: "Can I cancel?",
        a: "Yes. You can end our management agreement with 30 days' written notice.",
      },
      {
        q: "How do tenants pay rent, and how do I get paid?",
        a: "Tenants pay online through RentRedi, so there are no checks or money orders to chase. When we set up your home, we'll walk you through exactly how and when your rent reaches you.",
      },
      {
        q: "How do you choose tenants?",
        a: "Every applicant applies online. We look at income, rental history, and background, not just a credit score, and we follow Fair Housing laws for every applicant.",
      },
      {
        q: "Who handles repairs?",
        a: "Tenants send repair requests to us, and we line up the work. We call you before approving any repair over $500. In an emergency, like a burst pipe, we act right away and let you know.",
      },
      {
        q: "What happens if rent is late?",
        a: "We follow up right away, charge the late fee in the lease, and send the notices Georgia law requires. We keep you updated every step of the way.",
      },
      {
        q: "How long are your leases?",
        a: "We prefer 12-month leases. Shorter 6-month leases are available at a higher rent.",
      },
      {
        q: "Can tenants have pets?",
        a: "You decide whether your home is pet friendly. Either way, we follow fair housing rules for service animals and assistance animals.",
      },
      {
        q: "I'm moving away or in the military. Can you still manage my home?",
        a: "Yes. Many owners live out of town or get stationed elsewhere. We're your local team on the ground.",
      },
      {
        q: "What areas do you cover?",
        a: "Macon, Warner Robins, Perry, Byron, Kathleen, Fort Valley, Milledgeville, and the towns around them.",
      },
      {
        q: "Do you work in Spanish?",
        a: "Yes. Our team is bilingual, so owners and tenants can talk with us in English or Spanish.",
      },
      {
        q: "How do I get started?",
        a: "Fill out the form below or call or text Maria. We'll talk about your home, suggest a rent, and get it ready to list.",
      },
    ],
    formTitle: "Get a free rent estimate",
    formBody:
      "Tell us the address and the best way to reach you. We'll call or text you back, usually the same day.",
    role: "Broker & Property Manager",
    rentalsLink: "See our current rentals",
  },
  es: {
    eyebrow: "Administración de propiedades",
    title: "Administración de propiedades en Macon y el centro de Georgia",
    subtitle:
      "Deje el día a día de su renta en manos de un equipo familiar, local y bilingüe. Encontramos buenos inquilinos, cobramos la renta y atendemos las llamadas, para que usted no tenga que hacerlo.",
    ctaPrimary: "Estimado de renta gratis",
    ctaCall: "Llame a Maria",
    quickFacts: [
      "10% de la renta mensual",
      "Sin cargo por colocación",
      "Estimado gratis en su propiedad",
      "Cancele con 30 días de aviso",
      "Inglés y español",
    ],
    includedTitle: "Qué incluye",
    includedBody: "Una sola tarifa mensual cubre el trabajo de manejar su renta.",
    included: [
      {
        title: "Anuncio de su renta",
        body: "Anunciamos su casa en nuestro sitio y en otros sitios de renta en línea, con fotos y detalles claros.",
      },
      {
        title: "Visitas",
        body: "Programamos y atendemos las visitas, para que usted no ande con llaves y mensajes de última hora.",
      },
      {
        title: "Selección de inquilinos",
        body: "Los interesados aplican en línea. Revisamos ingresos, historial de renta y antecedentes, y seguimos las leyes de Vivienda Justa.",
      },
      {
        title: "Contrato y mudanza",
        body: "Preparamos el contrato de Georgia y hacemos un reporte escrito del estado de la propiedad al mudarse.",
      },
      {
        title: "Cobro de renta en línea",
        body: "Los inquilinos pagan en línea con RentRedi. Nada de perseguir cheques o money orders.",
      },
      {
        title: "Reparaciones y mantenimiento",
        body: "Los inquilinos nos envían sus solicitudes en RentRedi y nosotros coordinamos el trabajo. Le llamamos antes de cualquier reparación de más de $500, salvo emergencias.",
      },
      {
        title: "Renta atrasada y avisos",
        body: "Damos seguimiento a la renta atrasada, cobramos los cargos por atraso del contrato y enviamos los avisos necesarios.",
      },
      {
        title: "Una persona local que contesta",
        body: "Usted trabaja directamente con Maria y sus mensajes reciben una respuesta rápida. Nuestro equipo atiende cualquier pregunta o inquietud, en inglés o español.",
      },
    ],
    pricingTitle: "Precios sencillos",
    pricing: [
      {
        title: "10% de la renta mensual",
        body: "Nuestra tarifa de administración es el 10% de la renta mensual.",
      },
      {
        title: "Sin cargo por colocación",
        body: "No le cobramos extra por encontrar y colocar un nuevo inquilino.",
      },
      {
        title: "Los desalojos van aparte",
        body: "Si alguna vez se necesita un desalojo, ese proceso es aparte de la tarifa de administración. Se lo explicamos desde el principio.",
      },
      {
        title: "Sin compromiso largo",
        body: "Puede cancelar el acuerdo de administración con 30 días de aviso por escrito.",
      },
    ],
    faqTitle: "Preguntas de propietarios",
    faqBody: "¿No ve su pregunta? Llame o envíe un texto a Maria al (478) 737-4973.",
    faqs: [
      {
        q: "¿Cuánto cuesta la administración?",
        a: "Nuestra tarifa es el 10% de la renta mensual. No cobramos por encontrar un inquilino. Si alguna vez se necesita un desalojo, ese proceso es aparte de la tarifa de administración.",
      },
      {
        q: "¿Cobran por encontrar un inquilino?",
        a: "No. El anuncio, las visitas y la selección están incluidos. No hay un cargo aparte por colocación.",
      },
      {
        q: "¿El estimado de renta es realmente gratis?",
        a: "Sí. Vamos a su propiedad, hablamos con usted y le decimos por cuánto debería rentarse, qué trabajo podría necesitar y cómo podemos ayudarle. No tiene costo ni compromiso.",
      },
      {
        q: "¿Puedo cancelar?",
        a: "Sí. Puede terminar el acuerdo de administración con 30 días de aviso por escrito.",
      },
      {
        q: "¿Cómo pagan los inquilinos y cómo recibo mi dinero?",
        a: "Los inquilinos pagan en línea con RentRedi, así que no hay cheques ni money orders que perseguir. Cuando preparemos su casa, le explicamos exactamente cómo y cuándo le llega su renta.",
      },
      {
        q: "¿Cómo escogen a los inquilinos?",
        a: "Cada persona aplica en línea. Revisamos ingresos, historial de renta y antecedentes, no solo el puntaje de crédito, y seguimos las leyes de Vivienda Justa con cada solicitante.",
      },
      {
        q: "¿Quién se encarga de las reparaciones?",
        a: "Los inquilinos nos envían las solicitudes y nosotros coordinamos el trabajo. Le llamamos antes de aprobar cualquier reparación de más de $500. En una emergencia, como una tubería rota, actuamos de inmediato y le avisamos.",
      },
      {
        q: "¿Qué pasa si la renta se atrasa?",
        a: "Damos seguimiento de inmediato, cobramos el cargo por atraso del contrato y enviamos los avisos que exige la ley de Georgia. Le mantenemos informado en cada paso.",
      },
      {
        q: "¿De cuánto tiempo son los contratos?",
        a: "Preferimos contratos de 12 meses. También hay contratos de 6 meses con una renta más alta.",
      },
      {
        q: "¿Se permiten mascotas?",
        a: "Usted decide si su casa acepta mascotas. De cualquier forma, seguimos las reglas de vivienda justa para animales de servicio y de asistencia.",
      },
      {
        q: "Me voy a mudar o estoy en el ejército. ¿Pueden administrar mi casa?",
        a: "Sí. Muchos propietarios viven fuera o son trasladados. Nosotros somos su equipo local.",
      },
      {
        q: "¿Qué áreas cubren?",
        a: "Macon, Warner Robins, Perry, Byron, Kathleen, Fort Valley, Milledgeville y los pueblos cercanos.",
      },
      {
        q: "¿Atienden en español?",
        a: "Sí. Nuestro equipo es bilingüe, así que propietarios e inquilinos pueden hablar con nosotros en inglés o español.",
      },
      {
        q: "¿Cómo empiezo?",
        a: "Llene el formulario o llame o escriba a Maria. Hablamos de su casa, le sugerimos una renta y la preparamos para anunciarla.",
      },
    ],
    formTitle: "Estimado de renta gratis",
    formBody:
      "Díganos la dirección y la mejor forma de contactarle. Le llamamos o le escribimos, normalmente el mismo día.",
    role: "Bróker y Administradora de Propiedades",
    rentalsLink: "Ver nuestras rentas",
  },
};
