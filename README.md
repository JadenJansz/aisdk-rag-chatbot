## <a name="tech-stack">⚙️ Tech Stack</a>

- Next.js
- TypeScript
- AI SDK
- AI Elements
- ShadCN
- Neon Postgres
- Drizzle ORM

## <a name="features">🔋 Features</a>

👉 **AI Chatbot**: An AI chatbot used for asking questions about a particular topic

👉 **RAG (Retrieval-Augmented Generation)**: The LLM generates updated data from the Database about uploaded knowledge.

👉 **Embeddings**: The uploaded data is embedded for sementic search and find similarity .

👉 **Document Upload**: Able to upload document to feed the LLM upto date information.

👉 **Vector Seach**: Uses vector search and data is saved as embeddings.

## Set Up Environment Variables

Create a new file named `.env.local` in the root of your project and add the following content:

```env
OPENAI_API_KEY=
NEON_DATABASE_URL=
```
