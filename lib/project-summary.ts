const intros: Record<string, string> = {
  "xalli-ai": "XALLI AI uses business data to answer questions in Somali and English. It checks stock, prepares orders for approval and hands chats to staff.",
  kobaniq: "KOBANIQ helps job seekers in Somaliland assess their skills, find relevant roles and prepare for interviews with AI feedback on their CVs.",
  "shaba-billing-system": "Shaba brings meter readings, billing and payments into one workflow. Staff manage accounts online while customers check bills on their phones.",
  tayonx: "Tayonx helps shoppers buy goods abroad. They can request quotes, compare offers from verified cargo companies and track shipments to delivery.",
  gudbi: "I built GUDBI to connect dispatch teams, drivers and customers. Businesses assign deliveries, drivers update each stop and customers track their parcels live.",
};

export function projectSummary(project: { slug: string; summary?: string | null }) {
  return Object.prototype.hasOwnProperty.call(intros, project.slug) ? intros[project.slug] : project.summary;
}
