export type MessageCategory = 'Sales' | 'Customer Support' | 'Real Estate' | 'Restaurant' | 'Ecommerce' | 'Appointments' | 'Bookings' | 'Payments' | 'Delivery' | 'Follow-up' | 'Marketing' | 'General';
export type MessageTone = 'Professional' | 'Friendly' | 'Urgent' | 'Casual';

export interface MessageTemplate {
  id: string;
  category: MessageCategory;
  tone: MessageTone;
  template: string;
}

export const messageTemplates: MessageTemplate[] = [
  // SALES
  { id: 's1', category: 'Sales', tone: 'Professional', template: "Hello [Customer Name], we are reaching out to present our latest [Product/Service]. We are currently offering [Offer]. Please let us know if you'd like more information." },
  { id: 's2', category: 'Sales', tone: 'Friendly', template: "Hi [Customer Name]! 👋 We thought you'd love our new [Product/Service]. To celebrate, we're giving you [Offer]! Let me know if you want to grab this deal." },
  { id: 's3', category: 'Sales', tone: 'Urgent', template: "Hi [Customer Name], quick heads-up! Our special [Offer] on [Product/Service] ends very soon. Reply here if you want us to secure this for you!" },
  { id: 's4', category: 'Sales', tone: 'Casual', template: "Hey [Customer Name], just wanted to drop a quick note about our [Product/Service]. We've got [Offer] right now. Chat with me if you need it." },
  
  // CUSTOMER SUPPORT
  { id: 'cs1', category: 'Customer Support', tone: 'Professional', template: "Dear [Customer Name], thank you for contacting our support team regarding [Product/Service]. How may we assist you today?" },
  { id: 'cs2', category: 'Customer Support', tone: 'Friendly', template: "Hi [Customer Name]! Thanks for reaching out about [Product/Service]. I'm here to help you out. What can I do for you?" },
  { id: 'cs3', category: 'Customer Support', tone: 'Professional', template: "Hello [Customer Name], we have resolved the issue regarding your recent inquiry. Please let us know if there is anything else." },

  // REAL ESTATE
  { id: 're1', category: 'Real Estate', tone: 'Professional', template: "Hello [Customer Name], this is regarding the property inquiry. We have a beautiful [Product/Service] available. Would you like to schedule a viewing?" },
  { id: 're2', category: 'Real Estate', tone: 'Friendly', template: "Hi [Customer Name]! I found a great match for what you're looking for. It's a [Product/Service] with [Offer]. When are you free for a tour?" },

  // RESTAURANT
  { id: 'rst1', category: 'Restaurant', tone: 'Friendly', template: "Hi [Customer Name]! Hungry? We've got a fresh [Product/Service] waiting for you. Use this special [Offer] today! Reply to order." },
  { id: 'rst2', category: 'Restaurant', tone: 'Professional', template: "Hello [Customer Name], your table reservation for [Product/Service] is confirmed. We look forward to serving you." },

  // ECOMMERCE
  { id: 'ec1', category: 'Ecommerce', tone: 'Casual', template: "Hey [Customer Name], you left some great items in your cart! Complete your purchase of [Product/Service] now and get [Offer]." },
  { id: 'ec2', category: 'Ecommerce', tone: 'Friendly', template: "Hi [Customer Name]! Your order for [Product/Service] has just shipped! 🎉 Track it here: [Offer]" },

  // APPOINTMENTS & BOOKINGS
  { id: 'ap1', category: 'Appointments', tone: 'Professional', template: "Hello [Customer Name], this is a reminder for your upcoming appointment for [Product/Service]. Please reply to confirm." },
  { id: 'bk1', category: 'Bookings', tone: 'Friendly', template: "Hi [Customer Name]! We can't wait to host you for your [Product/Service] booking. Reply if you have any special requests." },

  // PAYMENTS & DELIVERY
  { id: 'py1', category: 'Payments', tone: 'Professional', template: "Dear [Customer Name], this is a reminder that your payment for [Product/Service] is due. Please use the secure link provided: [Offer]." },
  { id: 'dl1', category: 'Delivery', tone: 'Urgent', template: "Hi [Customer Name], your delivery for [Product/Service] is arriving today! Please ensure someone is available." },

  // FOLLOW-UP & MARKETING
  { id: 'fu1', category: 'Follow-up', tone: 'Friendly', template: "Hi [Customer Name]! We hope you're enjoying your [Product/Service]. We'd love to hear your feedback!" },
  { id: 'mk1', category: 'Marketing', tone: 'Urgent', template: "Flash sale alert! 🚨 [Customer Name], get [Offer] on [Product/Service] for the next 24 hours only. Don't miss out!" },

  // GENERAL
  { id: 'g1', category: 'General', tone: 'Professional', template: "Hello [Customer Name], how may we assist you with [Product/Service] today?" },
  { id: 'g2', category: 'General', tone: 'Friendly', template: "Hi [Customer Name]! Just checking in. Do you have any questions about [Product/Service]?" }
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
