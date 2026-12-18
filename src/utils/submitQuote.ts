import { COMPANY_INFO } from '../data/roofingData';

export interface QuoteLeadPayload {
  source: 'Quick Quote Modal' | 'Website Contact Form';
  name: string;
  phone: string;
  location?: string;
  profile: string;
  areaSqFt: number;
  estimatedCostInr: number;
  notes?: string;
}

/** Build a pre-filled WhatsApp inquiry URL for a roofing quote lead. */
export function buildWhatsAppQuoteUrl(lead: Omit<QuoteLeadPayload, 'source'>): string {
  const lines = [
    'Hello Godavari Roofing,',
    `Name: ${lead.name || 'Customer'}`,
    lead.phone ? `Phone: ${lead.phone}` : '',
    `Location: ${lead.location || 'Andhra Pradesh'}`,
    `Product/Service: ${lead.profile}`,
    `Area: ${lead.areaSqFt.toLocaleString('en-IN')} sq.ft`,
    `Approx Value: ₹${lead.estimatedCostInr.toLocaleString('en-IN')}`,
    lead.notes ? `Notes: ${lead.notes}` : '',
  ].filter(Boolean);

  return `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** Build a pre-filled mailto fallback URL targeting the company email. */
export function buildMailtoQuoteUrl(lead: Omit<QuoteLeadPayload, 'source'>): string {
  const subject = `Roofing Quote Request: ${lead.profile} (${lead.areaSqFt.toLocaleString('en-IN')} sq.ft)`;
  const body = [
    'Hello Godavari Roofing Industries,',
    '',
    `Name: ${lead.name || 'Customer'}`,
    `Phone: ${lead.phone || 'Not provided'}`,
    `Location: ${lead.location || 'Not provided'}`,
    `Profile / Service: ${lead.profile}`,
    `Estimated Area: ${lead.areaSqFt.toLocaleString('en-IN')} sq.ft`,
    `Approx Material Value: ₹${lead.estimatedCostInr.toLocaleString('en-IN')}`,
    `Notes: ${lead.notes || 'None'}`,
  ].join('\n');

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Submit a roofing quote lead directly to the client email via FormSubmit AJAX. */
export async function submitQuoteLead(lead: QuoteLeadPayload): Promise<void> {
  const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      Inquiry_Source: lead.source,
      Customer_Name: lead.name.trim(),
      Phone_Number: lead.phone.trim(),
      Project_Location: lead.location?.trim() || 'Not specified',
      Product_or_Service: lead.profile,
      Roof_Area: `${lead.areaSqFt.toLocaleString('en-IN')} sq.ft`,
      Estimated_Material_Value: `₹${lead.estimatedCostInr.toLocaleString('en-IN')} (Approx)`,
      Notes: lead.notes?.trim() || 'None',
      _subject: `New Roofing Quote Request — ${lead.name.trim()} (${lead.profile})`,
      _template: 'table',
      _captcha: 'false',
    }),
  });

  if (!response.ok) {
    throw new Error(`Email service returned status ${response.status}`);
  }

  const result = (await response.json()) as { success?: boolean | string; message?: string };
  if (result.success === false || result.success === 'false') {
    throw new Error(result.message || 'Unable to send quote email right now.');
  }
}
