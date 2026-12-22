export type MessageCategory = 'Greeting' | 'Away' | 'Reviews' | 'Sales' | 'Customer Support' | 'Real Estate' | 'Restaurant' | 'Ecommerce' | 'Appointments' | 'Bookings' | 'Payments' | 'Delivery' | 'Follow-up' | 'Marketing' | 'General';
export type MessageTone = 'Professional' | 'Friendly' | 'Urgent' | 'Casual';

export interface MessageTemplate {
  id: string;
  category: MessageCategory;
  tone: MessageTone;
  template: string;
  /** The same message in Spanish. */
  es: string;
}

export const messageTemplates: MessageTemplate[] = [
  // GREETING, AWAY & REVIEWS
  { id: 'gr1', category: 'Greeting', tone: 'Professional', template: "Hello, and thank you for contacting us. Please tell us how we can help and a team member will reply shortly.", es: "Hola, gracias por contactarnos. Cuéntenos en qué podemos ayudarle y le responderemos en breve." },
  { id: 'gr2', category: 'Greeting', tone: 'Friendly', template: "Hi there! 👋 Thanks for your message. What can we help you with today?", es: "¡Hola! 👋 Gracias por tu mensaje. ¿En qué podemos ayudarte hoy?" },
  { id: 'gr3', category: 'Greeting', tone: 'Casual', template: "Hey! Thanks for saying hi. Ask us anything about [Product/Service] and we'll get right back to you.", es: "¡Hola! Gracias por escribir. Pregúntanos lo que quieras sobre [Product/Service] y te respondemos enseguida." },
  { id: 'gr4', category: 'Greeting', tone: 'Professional', template: "Welcome! To help you faster, please send your name, your order number if you have one, and your question.", es: "¡Bienvenido/a! Para ayudarle más rápido, envíe su nombre, su número de pedido si lo tiene y su pregunta." },
  { id: 'aw1', category: 'Away', tone: 'Professional', template: "Thank you for your message. We are closed at the moment and will reply when we open at [Time].", es: "Gracias por su mensaje. Ahora estamos cerrados y le responderemos cuando abramos a las [Time]." },
  { id: 'aw2', category: 'Away', tone: 'Friendly', template: "Hi! We're away right now, but we've got your message and will reply on [Day]. Thanks for your patience! 🙏", es: "¡Hola! Ahora no estamos, pero hemos recibido tu mensaje y te responderemos el [Day]. ¡Gracias por tu paciencia! 🙏" },
  { id: 'aw3', category: 'Away', tone: 'Casual', template: "Happy holidays! We're taking a short break and will be back on [Date]. Leave your question here and we'll answer it first thing.", es: "¡Felices fiestas! Nos tomamos un descanso y volvemos el [Date]. Déjanos tu pregunta y la responderemos en cuanto volvamos." },
  { id: 'aw4', category: 'Away', tone: 'Urgent', template: "We're busier than usual and replies may take a few hours. If it's urgent, please call us on [Phone].", es: "Tenemos más mensajes de lo habitual y podemos tardar unas horas. Si es urgente, llámanos al [Phone]." },
  { id: 'rv1', category: 'Reviews', tone: 'Friendly', template: "Hi [Customer Name]! Thanks for choosing us. Could you share a quick review? It takes a minute: [Link]", es: "¡Hola [Customer Name]! Gracias por elegirnos. ¿Podrías dejarnos una reseña? Solo toma un minuto: [Link]" },
  { id: 'rv2', category: 'Reviews', tone: 'Professional', template: "Hello [Customer Name], thank you for your recent purchase of [Product/Service]. We would value your honest feedback here: [Link]", es: "Hola [Customer Name], gracias por su compra de [Product/Service]. Agradeceríamos su opinión sincera aquí: [Link]" },
  { id: 'ap2', category: 'Appointments', tone: 'Friendly', template: "Hi [Customer Name]! See you on [Date] at [Time] for [Product/Service]. Need to change it? Just reply here.", es: "¡Hola [Customer Name]! Te esperamos el [Date] a las [Time] para [Product/Service]. ¿Necesitas cambiarlo? Responde aquí." },
  { id: 'dl2', category: 'Delivery', tone: 'Friendly', template: "Hi [Customer Name]! Your [Product/Service] has been delivered. Reply here if anything isn't right.", es: "¡Hola [Customer Name]! Tu pedido de [Product/Service] ya fue entregado. Escríbenos si algo no está bien." },
  { id: 'py2', category: 'Payments', tone: 'Friendly', template: "Hi [Customer Name]! We've received your payment for [Product/Service]. Thank you! Your receipt: [Link]", es: "¡Hola [Customer Name]! Hemos recibido tu pago de [Product/Service]. ¡Gracias! Tu recibo: [Link]" },

  // SALES
  { id: 's1', category: 'Sales', tone: 'Professional', template: "Hello [Customer Name], we are reaching out to present our latest [Product/Service]. We are currently offering [Offer]. Please let us know if you'd like more information.", es: "Hola [Customer Name], queremos presentarle [Product/Service]. Ahora mismo ofrecemos [Offer]. Escríbanos si desea más información." },
  { id: 's2', category: 'Sales', tone: 'Friendly', template: "Hi [Customer Name]! 👋 We thought you'd love our new [Product/Service]. To celebrate, we're giving you [Offer]! Let me know if you want to grab this deal.", es: "¡Hola [Customer Name]! 👋 Creemos que te va a encantar [Product/Service]. Para celebrarlo, te damos [Offer]. ¿Te interesa?" },
  { id: 's3', category: 'Sales', tone: 'Urgent', template: "Hi [Customer Name], quick heads-up! Our special [Offer] on [Product/Service] ends very soon. Reply here if you want us to secure this for you!", es: "Hola [Customer Name], un aviso rápido: nuestra oferta [Offer] en [Product/Service] termina muy pronto. Responde aquí si quieres que te la reservemos." },
  { id: 's4', category: 'Sales', tone: 'Casual', template: "Hey [Customer Name], just wanted to drop a quick note about our [Product/Service]. We've got [Offer] right now. Chat with me if you need it.", es: "Hola [Customer Name], te escribo para contarte sobre [Product/Service]. Ahora tenemos [Offer]. Escríbeme si te interesa." },
  
  // CUSTOMER SUPPORT
  { id: 'cs1', category: 'Customer Support', tone: 'Professional', template: "Dear [Customer Name], thank you for contacting our support team regarding [Product/Service]. How may we assist you today?", es: "Estimado/a [Customer Name]: gracias por contactar con nuestro equipo de soporte sobre [Product/Service]. ¿En qué podemos ayudarle?" },
  { id: 'cs2', category: 'Customer Support', tone: 'Friendly', template: "Hi [Customer Name]! Thanks for reaching out about [Product/Service]. I'm here to help you out. What can I do for you?", es: "¡Hola [Customer Name]! Gracias por escribirnos sobre [Product/Service]. Estoy aquí para ayudarte. ¿Qué necesitas?" },
  { id: 'cs3', category: 'Customer Support', tone: 'Professional', template: "Hello [Customer Name], we have resolved the issue regarding your recent inquiry. Please let us know if there is anything else.", es: "Hola [Customer Name], hemos resuelto su consulta reciente. Avísenos si necesita algo más." },

  // REAL ESTATE
  { id: 're1', category: 'Real Estate', tone: 'Professional', template: "Hello [Customer Name], this is regarding the property inquiry. We have a beautiful [Product/Service] available. Would you like to schedule a viewing?", es: "Hola [Customer Name], le escribimos por su consulta inmobiliaria. Tenemos disponible [Product/Service]. ¿Le gustaría programar una visita?" },
  { id: 're2', category: 'Real Estate', tone: 'Friendly', template: "Hi [Customer Name]! I found a great match for what you're looking for. It's a [Product/Service] with [Offer]. When are you free for a tour?", es: "¡Hola [Customer Name]! Encontré algo ideal para ti: [Product/Service] con [Offer]. ¿Cuándo puedes visitarlo?" },

  // RESTAURANT
  { id: 'rst1', category: 'Restaurant', tone: 'Friendly', template: "Hi [Customer Name]! Hungry? We've got a fresh [Product/Service] waiting for you. Use this special [Offer] today! Reply to order.", es: "¡Hola [Customer Name]! ¿Tienes hambre? Te espera [Product/Service] recién hecho. Aprovecha hoy: [Offer]. Responde para pedir." },
  { id: 'rst2', category: 'Restaurant', tone: 'Professional', template: "Hello [Customer Name], your table reservation for [Product/Service] is confirmed. We look forward to serving you.", es: "Hola [Customer Name], su reserva para [Product/Service] está confirmada. Le esperamos." },

  // ECOMMERCE
  { id: 'ec1', category: 'Ecommerce', tone: 'Casual', template: "Hey [Customer Name], you left some great items in your cart! Complete your purchase of [Product/Service] now and get [Offer].", es: "Hola [Customer Name], dejaste artículos en tu carrito. Completa tu compra de [Product/Service] ahora y recibe [Offer]." },
  { id: 'ec2', category: 'Ecommerce', tone: 'Friendly', template: "Hi [Customer Name]! Your order for [Product/Service] has just shipped! 🎉 Track it here: [Offer]", es: "¡Hola [Customer Name]! Tu pedido de [Product/Service] ya está en camino. 🎉 Síguelo aquí: [Offer]" },

  // APPOINTMENTS & BOOKINGS
  { id: 'ap1', category: 'Appointments', tone: 'Professional', template: "Hello [Customer Name], this is a reminder for your upcoming appointment for [Product/Service]. Please reply to confirm.", es: "Hola [Customer Name], le recordamos su próxima cita para [Product/Service]. Responda para confirmar, por favor." },
  { id: 'bk1', category: 'Bookings', tone: 'Friendly', template: "Hi [Customer Name]! We can't wait to host you for your [Product/Service] booking. Reply if you have any special requests.", es: "¡Hola [Customer Name]! Tenemos muchas ganas de recibirte por tu reserva de [Product/Service]. Responde si tienes alguna petición especial." },

  // PAYMENTS & DELIVERY
  { id: 'py1', category: 'Payments', tone: 'Professional', template: "Dear [Customer Name], this is a reminder that your payment for [Product/Service] is due. Please use the secure link provided: [Offer].", es: "Estimado/a [Customer Name]: le recordamos que su pago de [Product/Service] está pendiente. Puede pagar en este enlace: [Offer]" },
  { id: 'dl1', category: 'Delivery', tone: 'Urgent', template: "Hi [Customer Name], your delivery for [Product/Service] is arriving today! Please ensure someone is available.", es: "Hola [Customer Name], tu entrega de [Product/Service] llega hoy. Asegúrate de que haya alguien para recibirla." },

  // FOLLOW-UP & MARKETING
  { id: 'fu1', category: 'Follow-up', tone: 'Friendly', template: "Hi [Customer Name]! We hope you're enjoying your [Product/Service]. We'd love to hear your feedback!", es: "¡Hola [Customer Name]! Esperamos que estés disfrutando de [Product/Service]. Nos encantaría conocer tu opinión." },
  { id: 'mk1', category: 'Marketing', tone: 'Urgent', template: "Flash sale alert! 🚨 [Customer Name], get [Offer] on [Product/Service] for the next 24 hours only. Don't miss out!", es: "¡Oferta relámpago! 🚨 [Customer Name], consigue [Offer] en [Product/Service] solo durante las próximas 24 horas." },

  // GENERAL
  { id: 'g1', category: 'General', tone: 'Professional', template: "Hello [Customer Name], how may we assist you with [Product/Service] today?", es: "Hola [Customer Name], ¿en qué podemos ayudarle con [Product/Service] hoy?" },
  { id: 'g2', category: 'General', tone: 'Friendly', template: "Hi [Customer Name]! Just checking in. Do you have any questions about [Product/Service]?", es: "¡Hola [Customer Name]! ¿Tienes alguna pregunta sobre [Product/Service]?" }
];

export const processTemplate = (
  template: string, 
  customerName: string, 
  productService: string, 
  offer: string
): string => {
  let result = template;
  
  result = result.replace(/\[Customer Name\]/g, customerName || '[Name]');
  result = result.replace(/\[Product\/Service\]/g, productService || '[Product/Service]');
  result = result.replace(/\[Offer\]/g, offer || '[Offer]');
  
  // Clean up formatting slightly if elements are missing
  result = result.replace(/We've got \[Offer\] right now. /g, offer ? `We've got ${offer} right now. ` : '');
  result = result.replace(/ We are currently offering \[Offer\]./g, offer ? ` We are currently offering ${offer}.` : '');
  result = result.replace(/ To celebrate, we're giving you \[Offer\]!/g, offer ? ` To celebrate, we're giving you ${offer}!` : '');
  
  return result;
};
