import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import { COMPANY } from '@/constants/company';
import type { UserProfile } from '@/context/profile-context';

export type OrderPayload = {
  serviceCategory: string;
  productDescription: string;
  specifications: string;
  quantity: string;
  timeline: string;
  additionalNotes: string;
};

export const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

export const generateReference = (prefix: string = 'JG'): string => {
  const generatedAt = new Date();
  return `${prefix}-${generatedAt.getFullYear()}${String(generatedAt.getMonth() + 1).padStart(2, '0')}${String(generatedAt.getDate()).padStart(2, '0')}-${String(generatedAt.getTime()).slice(-4)}`;
};

function buildHtml(
  order: OrderPayload,
  profile: UserProfile,
  formattedDate: string,
  reference: string,
): string {
  const primary = '#0d9488';
  const primaryDark = '#0f766e';

  const orderRows = [
    ['Service category', order.serviceCategory],
    ['Description', order.productDescription],
    ['Specifications', order.specifications],
    ['Quantity / scope', order.quantity],
    ['Timeline', order.timeline],
    ['Additional notes', order.additionalNotes || '—'],
  ] as const;

  const profileRows = [
    ['Display name', profile.displayName],
    ['Profile emoji', profile.emoji],
    ['Email', profile.email],
    ['Phone', profile.phone || '—'],
    ['Company', profile.company || '—'],
    ['Address', profile.addressLine || '—'],
    ['Profile notes', profile.notes || '—'],
  ] as const;

  return `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order confirmation — ${escapeHtml(reference)}</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      @page { margin: 15mm; size: A4; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        color: #0f172a;
        background: #ffffff;
        line-height: 1.55;
        font-size: 11px;
      }
      .welcome {
        background: linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%);
        border: 1px solid #99f6e4;
        border-radius: 10px;
        padding: 18px 20px;
        margin-bottom: 18px;
        page-break-inside: avoid;
      }
      .welcome h2 {
        font-size: 16px;
        color: ${primaryDark};
        margin-bottom: 8px;
      }
      .welcome p { color: #334155; font-size: 11px; }
      .header-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        padding-bottom: 14px;
        border-bottom: 2px solid ${primary};
        margin-bottom: 14px;
      }
      .header-brand h1 {
        font-size: 22px;
        color: ${primaryDark};
        margin-bottom: 4px;
        font-weight: 700;
      }
      .header-brand p {
        color: #0f766e;
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.6px;
        text-transform: uppercase;
      }
      .header-meta {
        min-width: 200px;
        background: #f0fdfa;
        border: 1px solid #99f6e4;
        border-radius: 8px;
        padding: 10px 12px;
      }
      .meta-row {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 6px;
        align-items: baseline;
      }
      .meta-row:last-child { margin-bottom: 0; }
      .meta-label {
        font-size: 8px;
        font-weight: 700;
        color: #0f766e;
        text-transform: uppercase;
        letter-spacing: 0.35px;
      }
      .meta-value { font-size: 10px; font-weight: 700; color: #0f172a; text-align: right; }
      .card {
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 16px;
        margin-bottom: 14px;
        background: #fafafa;
        page-break-inside: avoid;
      }
      .card h2 {
        font-size: 13px;
        color: ${primaryDark};
        margin-bottom: 12px;
        font-weight: 700;
        border-bottom: 1px solid #e2e8f0;
        padding-bottom: 8px;
      }
      .info-table { width: 100%; border-collapse: collapse; }
      .info-table tr { border-bottom: 1px solid #f1f5f9; }
      .info-table tr:last-child { border-bottom: none; }
      .info-table td { padding: 8px 0; vertical-align: top; }
      .info-table td:first-child {
        width: 32%;
        font-weight: 700;
        color: #475569;
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.35px;
      }
      .info-table td:last-child { color: #0f172a; font-size: 11px; word-wrap: break-word; }
      .company-block {
        background: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 14px 16px;
        margin-bottom: 16px;
        border-radius: 0 8px 8px 0;
        page-break-inside: avoid;
      }
      .company-block h3 {
        font-size: 12px;
        color: #92400e;
        margin-bottom: 8px;
      }
      .company-block p { color: #78350f; font-size: 10px; line-height: 1.5; }
      .company-block .co-line { font-weight: 700; color: #b45309; margin-bottom: 4px; }
      .thank-you {
        text-align: center;
        padding: 22px 16px;
        margin-top: 8px;
        background: #f0fdfa;
        border-radius: 10px;
        border: 1px dashed ${primary};
        page-break-inside: avoid;
      }
      .thank-you h2 {
        font-size: 15px;
        color: ${primaryDark};
        margin-bottom: 8px;
      }
      .thank-you p { color: #334155; font-size: 10px; }
      .footer {
        margin-top: 18px;
        padding-top: 12px;
        border-top: 1px solid #e2e8f0;
        text-align: center;
        color: #64748b;
        font-size: 8px;
        line-height: 1.45;
      }
    </style>
  </head>
  <body>
    <div class="welcome">
      <h2>Thank you for choosing ${escapeHtml(COMPANY.appDisplayName)}</h2>
      <p>
        Your request has been recorded. This PDF summarises your order details and the profile we will use to contact you.
        Our team will follow up by email to confirm feasibility and next steps — we never display pricing in this document.
      </p>
    </div>

    <div class="header-top">
      <div class="header-brand">
        <h1>${escapeHtml(COMPANY.legalName)}</h1>
        <p>${escapeHtml(COMPANY.tagline)}</p>
      </div>
      <div class="header-meta">
        <div class="meta-row">
          <span class="meta-label">Reference</span>
          <span class="meta-value">${escapeHtml(reference)}</span>
        </div>
        <div class="meta-row">
          <span class="meta-label">Prepared on</span>
          <span class="meta-value">${formattedDate}</span>
        </div>
      </div>
    </div>

    <div class="company-block">
      <div class="co-line">${escapeHtml(COMPANY.legalName)}</div>
      <h3>Company information</h3>
      <p>${escapeHtml(COMPANY.description)}</p>
      <p style="margin-top:8px;"><strong>Contact:</strong> ${escapeHtml(COMPANY.email)}</p>
    </div>

    <div class="card">
      <h2>Order summary</h2>
      <table class="info-table">
        ${orderRows
          .map(
            ([k, v]) => `
        <tr>
          <td>${escapeHtml(k)}</td>
          <td>${escapeHtml(v || '—')}</td>
        </tr>`,
          )
          .join('')}
      </table>
    </div>

    <div class="card">
      <h2>Your profile (on file)</h2>
      <table class="info-table">
        ${profileRows
          .map(
            ([k, v]) => `
        <tr>
          <td>${escapeHtml(k)}</td>
          <td>${escapeHtml(v)}</td>
        </tr>`,
          )
          .join('')}
      </table>
    </div>

    <div class="thank-you">
      <h2>We appreciate your trust</h2>
      <p>
        The ${escapeHtml(COMPANY.appDisplayName)} team will review your request and respond via the email on your profile.
        If anything needs adjusting, reply to our message and we will help you refine the details.
      </p>
    </div>

    <div class="footer">
      <p>Generated by ${escapeHtml(COMPANY.appDisplayName)} — local profile stored only on your device.</p>
      <p>${escapeHtml(COMPANY.legalName)} · ${escapeHtml(COMPANY.email)}</p>
    </div>
  </body>
</html>
`;
}

export async function generateAndShareOrderPdf(order: OrderPayload, profile: UserProfile): Promise<void> {
  const generatedAt = new Date();
  const formattedDate = escapeHtml(
    generatedAt.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  );
  const reference = generateReference('JG');
  const html = buildHtml(order, profile, formattedDate, reference);

  const printOptions = {
    html,
    base64: Platform.OS === 'web',
    width: 595,
    height: 842,
  };

  const result = await Print.printToFileAsync(printOptions);

  if (Platform.OS === 'web') {
    const base64 = 'base64' in result ? (result as { base64?: string }).base64 : undefined;
    if (base64 && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${base64}`;
      link.download = `Jack_Glass_Order_${reference}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      Alert.alert('PDF ready', 'Your order summary has been downloaded.');
    } else {
      Alert.alert('Download', 'Unable to complete PDF download in this environment.');
    }
    return;
  }

  const sharingAvailable = await Sharing.isAvailableAsync();
  if (sharingAvailable) {
    await Sharing.shareAsync(result.uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Save or share your order PDF',
      UTI: 'com.adobe.pdf',
    });
  } else {
    Alert.alert('PDF created', `Saved to: ${result.uri}`);
  }
}
