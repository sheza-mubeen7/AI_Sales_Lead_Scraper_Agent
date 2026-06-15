import { LeadEnrichmentService } from './services/enrichment.service.js';
import { RawLeadInput } from './interfaces/lead.interface.js';

async function bootstrap() {
    console.log("🚀 Initializing B2B Sales Lead Enrichment Automation Platform...");

    // Test Case: Copy-pasted unorganized info from a logistics company profile
    const mockLead: RawLeadInput = {
        companyName: "SwiftRoute Logistics",
        websiteUrl: "https://swiftroute-example-logistics.com",
        rawTextDump: "We operate 500+ dispatch trucks globally. Our operations manually route every fleet movement through legacy systems. Customer service spends hours manually dispatching tracking emails and coordinates schedules manually over phone queues daily. Seeking operational scaling."
    };

    console.log(`⚡ Analyzing corporate data footprints for: ${mockLead.companyName}...`);
    
    const enrichedProfile = await LeadEnrichmentService.enrichLead(mockLead);

    console.log("\n🎯 ==================================================");
    console.log(`🏢 COMPANY: ${mockLead.companyName}`);
    console.log(`📁 INDUSTRY: ${enrichedProfile.industrySector}`);
    console.log("==================================================");
    console.log(`\n🔍 MONETIZATION DECODED:\n   ${enrichedProfile.coreServiceDecoded}\n`);
    
    console.log("⚠️ IDENTIFIED OPERATIONAL PAIN POINTS:");
    enrichedProfile.likelyPainPoints.forEach((point, index) => {
        console.log(`   ${index + 1}. ${point}`);
    });

    console.log(`\n📈 RECOMMENDED SALES PITCH ANGLE:\n   ${enrichedProfile.customPitchAngle}`);
    console.log(`\n✨ HIGH-VALUE OPENING HOOK:\n   "${enrichedProfile.suggestedHighValueHook}"`);
    console.log("\n==================================================\n");
}

bootstrap();