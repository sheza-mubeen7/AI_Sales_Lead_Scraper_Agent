# 🎯 Autonomous B2B Sales Lead Enrichment Scraper Agent

An intelligent data enrichment pipeline that extracts unorganized target corporate data from websites/profiles and compiles them into type-safe, actionable sales intelligence structures. Built with **TypeScript**, **Vercel AI SDK Core**, and **Groq Llama 3.3 Engine**.

---


## ⚡ Technical Capabilities
* **Dynamic Web Intelligence Scraper Node:** Integrated text cleaning engine powered by `Axios` and `Cheerio` to scrub raw HTML layouts into dense context blocks.
* **Deterministic Structured Structuring:** Mitigates open-source LLM hallucinations via low-temperature parsing into predictable JSON telemetry models.
* **B2B Strategy Output Model:** Automatic monetization synthesis, bottleneck mapping, and programmatic icebreaker synthesis for target outreach campaigns.

---

## 📂 Architecture Mapping
```text
src/
├── interfaces/
│   └── lead.interface.ts         # Strictly typed data architecture contracts
├── services/
│   └── enrichment.service.ts     # Web scrapping crawler node & Groq orchestration layer
└── index.ts                     # Operational execution runtime loop
```

## 🛠️ Local Engine Deployment
Install Dependencies:
```
npm install
```

2. **Setup Secrets Environment Variable (`.env`):**
   ```env
```
GROQ_API_KEY=gsk_your_validated_groq_key_string
```

Run Production Pipeline Runtime:

```
npm run dev
```

<img width="857" height="482" alt="ai lead15 06 2026_22 08 59_REC" src="https://github.com/user-attachments/assets/fddf3b83-e2e9-4393-917b-13b2b1e63ae3" />
