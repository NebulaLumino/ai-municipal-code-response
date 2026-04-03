import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { violationType, propertyType, jurisdiction, violationDate, evidenceOfCompliance, hearingDate } = await req.json();

    const prompt = `You are an expert municipal law attorney and code compliance specialist. Generate comprehensive response materials for a municipal code violation.

## INPUT
- **Violation Type:** ${violationType}
- **Property Type:** ${propertyType}
- **Jurisdiction:** ${jurisdiction || 'Not specified — provide general analysis'}
- **Violation Date:** ${violationDate || 'Not specified'}
- **Evidence of Compliance / Mitigation:** ${evidenceOfCompliance || 'Not specified — describe corrective actions taken'}
- **Hearing Date:** ${hearingDate || 'Not yet scheduled'}

## OUTPUT FORMAT
Produce a complete set of code violation response materials in markdown:

### 📋 VIOLATION OVERVIEW
- Summary of the ${violationType} violation
- Applicable municipal code sections
- Required correction timeline
- Potential penalties if uncorrected

---

### 📄 RESPONSE LETTER (To Code Enforcement)
Draft formal response letter including:
- Case/violation reference number
- Acknowledgment of receipt of notice
- Description of corrective actions taken
- Evidence submitted (photos, contractor invoices, permits obtained)
- Request for extension if needed
- Professional closing

---

### 🙏 WAIVER REQUEST
Draft request for waiver of penalties including:
- Basis for waiver (hardship, good faith, first offense)
- Mitigating circumstances
- Compliance history
- Community impact considerations
- Requested outcome

---

### ⚖️ APPEAL NOTICE (if challenging the violation)
Draft appeal notice including:
- Statement of appeal
- Grounds for appeal (factual, procedural, legal)
- New evidence to be presented
- Requested relief
- Appeal filing instructions

---

### ✅ COMPLIANCE PLAN
Structured compliance plan:
| Milestone | Action Item | Responsible Party | Deadline |
|-----------|-------------|-----------------|---------|
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

### 🎯 HEARING PREPARATION NOTES${hearingDate ? ` (Hearing Date: ${hearingDate})` : ''}
If a hearing is scheduled:
- Key arguments to present
- Evidence to bring:
  - [ ] Original violation notice
  - [ ] Photos of corrections
  - [ ] Contractor invoices/receipts
  - [ ] Permit records
  - [ ] Prior inspection reports
  - [ ] Witness statements
  - [ ] Compliance history records
- Cross-examination points if city inspector appears
- Likely outcomes and settlement range
- Dress and decorum reminders

---

### 📝 JURISDICTION-SPECIFIC NOTES
Notes on ${jurisdiction || 'municipal'} code enforcement procedures:
- Filing deadlines
- Required forms
- Hearing officer procedures
- Post-hearing appeal rights

---

IMPORTANT: This is an informational legal document generator. Consult a licensed attorney in ${jurisdiction || 'the relevant jurisdiction'} for specific legal advice. Adapt to local rules and deadlines.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 4000,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
