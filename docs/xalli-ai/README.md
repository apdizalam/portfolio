# XALLI AI

A 24/7 AI assistant for businesses and organizations

[Try the live demo](https://xalli-ai.vercel.app/) · [Watch the walkthrough](https://abdisalam.me/projects/xalli-ai)

I built XALLI AI so customers can ask questions in Somali or English and get answers from the organization’s own records. It checks availability, prepares orders for approval and brings in a staff member when a conversation needs a person.

![XALLI AI website with a customer chat and company dashboard](../../public/assets/projects/xalli-ai/cover.webp)

## Try it as a customer

Open the demo and ask **“Maxaad haysaan?”** (“What do you have?”). Switch to English and ask about a price. The demo shows the customer chat and the company inbox side by side. It uses sample data and does not place a real order.

## How it works

I connected website chat to each organization’s documents, catalog and inbox. The assistant searches the relevant records and checks current prices and stock before recommending an option. Staff can join the same conversation, review the history and pick up where the assistant left off.

- Bilingual support: Customers can switch between Somali and English in the same chat.
- Business knowledge: Teams upload Word documents and Excel catalogs to keep answers aligned with their policies and prices.
- Recommendations: The assistant checks available items against a customer’s preferences and budget.
- Order approval: Customers review the total and confirm their details before the assistant creates a pending order for staff.
- Human handoff: Staff can take over a conversation, reply in the same thread and return it to the assistant.
- Separate workspaces: Each organization manages its own customers, documents, conversations and usage limits.

## Engineering

I used Next.js, React and TypeScript for the website and dashboards. Supabase hosts PostgreSQL, where row-level security separates company records. I use pgvector to retrieve relevant document passages and Gemini to interpret requests and call tools. OpenRouter provides a fallback if the primary model is unavailable.

The delivery segment illustrates how a team could use GUDBI separately after approving an order.

The [application repository](https://github.com/apdizalam/xalli-ai) is private. This public guide and the interactive demo are available without repository access.
