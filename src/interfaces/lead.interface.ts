export interface RawLeadInput {
    companyName: string;
    websiteUrl: string;
    rawTextDump: string; // Industry data or copy-pasted text from LinkedIn/About Us page
}

export interface EnrichedSalesProfile {
    industrySector: string;
    coreServiceDecoded: string;
    likelyPainPoints: string[];
    customPitchAngle: string;
    suggestedHighValueHook: string; // The opening sentence for an outreach sequence
}