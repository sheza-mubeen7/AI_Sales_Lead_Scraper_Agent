import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { RawLeadInput, EnrichedSalesProfile } from '../interfaces/lead.interface.js';
import * as dotenv from 'dotenv';

dotenv.config();

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

export class LeadEnrichmentService {
    public static async enrichLead(lead: RawLeadInput): Promise<EnrichedSalesProfile> {
        try {
            const systemPrompt = `You are a Tier-1 B2B Sales Intelligence Agent. Your job is to analyze raw corporate data and enrich it with accurate sales metadata.
            You must return your response STRICTLY as a valid JSON object matching this exact interface structure:
            {
                "industrySector": "Verified industry sector name",
                "coreServiceDecoded": "A 1-sentence breakdown of what they actually monetize.",
                "likelyPainPoints": ["Pain point 1", "Pain point 2"],
                "customPitchAngle": "A compelling strategy on how an AI automation company can pitch services to them.",
                "suggestedHighValueHook": "An elite opening icebreaker sentence for cold messaging."
            }
            CRITICAL RULES:
            1. Do not include raw newlines or enter breaks inside the string parameters.
            2. Return only raw parsable JSON. No markdown code blocks or backticks (\`\`\`).`;

            const userPrompt = `
                Analyze and enrich this raw corporate profile data matrix:
                - Company Name: ${lead.companyName}
                - Source URL: ${lead.websiteUrl}
                - Raw Text Dump: "${lead.rawTextDump || ''}"
            `;

            const { text } = await generateText({
                model: groq('llama-3.3-70b-versatile'),
                system: systemPrompt,
                prompt: userPrompt,
                temperature: 0.1,
            });

            // Standard Bulletproof Text Sanitation Workflow
            let cleanedText = text.trim();
            
            if (cleanedText.startsWith('```json')) {
                cleanedText = cleanedText.slice(7);
                if (cleanedText.endsWith('```')) {
                    cleanedText = cleanedText.slice(0, -3);
                }
            } else if (cleanedText.startsWith('```')) {
                cleanedText = cleanedText.slice(3);
                if (cleanedText.endsWith('```')) {
                    cleanedText = cleanedText.slice(0, -3);
                }
            }
            
            cleanedText = cleanedText.trim();

            // Control characters ko clean karna taake JSON parse crash na ho
            cleanedText = cleanedText.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");

            return JSON.parse(cleanedText) as EnrichedSalesProfile;

        } catch (error: any) {
            console.error("Enrichment layer processing failure:", error?.message || error);
            throw new Error("Failed to process corporate structural data intelligence.");
        }
    }
}