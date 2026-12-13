import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts, PDFFont, PDFPage } from 'pdf-lib';
import JSZip from 'jszip';
import { checkAndConsumeQuota } from '../../../lib/quota';

type RowData = Record<string, string>;

interface GenerateRequest {
  template: 'invoice' | 'receipt' | 'certificate' | 'payslip' | 'quote';
  brandName?: string;
  accentColor?: string;
  rows: RowData[];
  userEmail?: string;
}

function hexToRgb(hex: string) {
  const clean = (hex || '#2563eb').replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  return rgb(isNaN(r) ? 0.15 : r, isNaN(g) ? 0.39 : g, isNaN(b) ? 0.92 : b);
}

function safeText(val: unknown): string {
  return String(val ?? '').replace(/[^\x20-\x7E]/g, ' ').trim();
}

function findField(row: RowData, keywords: string[]): string {
  for (const [k, v] of Object.entries(row)) {
    const lk = k.toLowerCase();
    if (keywords.some(kw => lk.includes(kw)) && v) return safeText(v);
  }
  return '';
}

function drawCentered(
  page: PDFPage,
  text: string,
  y: number,
  size: number,
  font: PDFFont,
  color: ReturnType<typeof rgb>
) {
  const { width } = page.getSize();
  const textWidth = font.widthOfTextAtSize(text, size);
  page.drawText(text, { x: (width - textWidth) / 2, y, size, font, color });
}

async function buildCertificatePdf(
  row: RowData,
  brandName: string,
  accentHex: string,
  isFreePlan: boolean
) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([841.89, 595.28]); // Landscape A4
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const bold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const accent = hexToRgb(accentHex);

  page.drawRectangle({
    x: 28,
    y: 28,
    width: width - 56,
    height: height - 56,
    borderColor: accent,
    borderWidth: 4,
  });
  page.drawRectangle({
    x: 38,
    y: 38,
    width: width - 76,
    height: height - 76,
    borderColor: rgb(0.75, 0.75, 0.75),
    borderWidth: 1,
  });

  const recipient =
    findField(row, ['name', 'student', 'recipient', 'client']) ||
    safeText(Object.values(row)[0] || 'Recipient Name');
  const course =
    findField(row, ['course', 'event', 'program', 'title', 'achievement']) ||
    'Outstanding Completion';
  const dateVal = findField(row, ['date', 'issued']) || new Date().toISOString().slice(0, 10);

  drawCentered(page, safeText(brandName).toUpperCase(), height - 95, 14, sans, accent);
  drawCentered(page, 'CERTIFICATE OF COMPLETION', height - 150, 32, bold, rgb(0.12, 0.12, 0.12));
  drawCentered(page, 'This certificate is proudly presented to', height - 205, 15, font, rgb(0.35, 0.35, 0.35));
  drawCentered(page, recipient, height - 265, 38, bold, accent);

  page.drawLine({
    start: { x: 200, y: height - 280 },
    end: { x: width - 200, y: height - 280 },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });

  drawCentered(page, `For successfully completing: ${course}`, height - 325, 16, font, rgb(0.2, 0.2, 0.2));
  drawCentered(page, `Issued on ${dateVal}`, height - 360, 13, font, rgb(0.45, 0.45, 0.45));

  page.drawLine({ start: { x: 140, y: 120 }, end: { x: 320, y: 120 }, thickness: 1, color: rgb(0.3, 0.3, 0.3) });
  page.drawText('Authorized Signature', { x: 175, y: 102, size: 11, font, color: rgb(0.4, 0.4, 0.4) });

  page.drawLine({ start: { x: width - 320, y: 120 }, end: { x: width - 140, y: 120 }, thickness: 1, color: rgb(0.3, 0.3, 0.3) });
  page.drawText('Date', { x: width - 245, y: 102, size: 11, font, color: rgb(0.4, 0.4, 0.4) });

  if (isFreePlan) {
    drawCentered(page, 'Generated with SheetPDF (pdf.resumeclimbai.com)', 48, 9, sans, rgb(0.6, 0.6, 0.6));
  }
  return pdfDoc.save();
}

async function buildBusinessPdf(
  row: RowData,
  template: string,
  brandName: string,
  accentHex: string,
  isFreePlan: boolean
) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // Portrait A4
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const accent = hexToRgb(accentHex);

  page.drawRectangle({ x: 0, y: height - 105, width, height: 105, color: accent });
  page.drawText(safeText(brandName || 'My Business'), {
    x: 42,
    y: height - 52,
    size: 22,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText(template.toUpperCase(), {
    x: width - 175,
    y: height - 52,
    size: 20,
    font: bold,
    color: rgb(1, 1, 1),
  });

  const dateVal = findField(row, ['date', 'issued', 'month']) || new Date().toISOString().slice(0, 10);
  const refVal =
    findField(row, ['id', 'number', 'no', 'invoice', 'ref']) ||
    `DOC-${Math.floor(1000 + Math.random() * 9000)}`;
  page.drawText(`Date: ${dateVal}   |   Ref: ${refVal}`, {
    x: 42,
    y: height - 80,
    size: 10,
    font,
    color: rgb(0.92, 0.95, 1),
  });

  if (template === 'receipt') {
    page.drawRectangle({ x: width - 130, y: height - 145, width: 88, height: 24, color: rgb(0.06, 0.72, 0.5) });
    page.drawText('PAID', { x: width - 102, y: height - 137, size: 12, font: bold, color: rgb(1, 1, 1) });
  }

  let y = height - 170;
  page.drawRectangle({ x: 42, y: y - 8, width: width - 84, height: 26, color: rgb(0.94, 0.96, 0.98) });
  page.drawText('FIELD', { x: 54, y, size: 10, font: bold, color: rgb(0.3, 0.35, 0.45) });
  page.drawText('DETAILS', { x: 230, y, size: 10, font: bold, color: rgb(0.3, 0.35, 0.45) });
  y -= 34;

  for (const [key, value] of Object.entries(row)) {
    if (y < 140) break;
    page.drawText(safeText(key), { x: 54, y, size: 11, font: bold, color: rgb(0.2, 0.2, 0.2) });
    page.drawText(safeText(value), { x: 230, y, size: 11, font, color: rgb(0.1, 0.1, 0.1) });
    page.drawLine({
      start: { x: 42, y: y - 10 },
      end: { x: width - 42, y: y - 10 },
      thickness: 0.5,
      color: rgb(0.88, 0.9, 0.92),
    });
    y -= 28;
  }

  const totalVal = findField(row, ['total', 'amount', 'net', 'salary', 'price', 'pay']);
  if (totalVal) {
    page.drawRectangle({
      x: width - 250,
      y: 82,
      width: 208,
      height: 42,
      color: rgb(0.95, 0.97, 1),
      borderColor: accent,
      borderWidth: 1.5,
    });
    page.drawText('TOTAL AMOUNT:', { x: width - 236, y: 105, size: 9, font: bold, color: accent });
    page.drawText(totalVal, { x: width - 236, y: 89, size: 15, font: bold, color: rgb(0.1, 0.1, 0.1) });
  }

  if (isFreePlan) {
    page.drawText('Generated with SheetPDF (pdf.resumeclimbai.com)', {
      x: 42,
      y: 30,
      size: 9,
      font,
      color: rgb(0.55, 0.55, 0.55),
    });
  }
  return pdfDoc.save();
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateRequest;
    const {
      template = 'invoice',
      brandName = 'My Business',
      accentColor = '#2563eb',
      rows = [],
      userEmail = '',
    } = body;

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({ error: 'No rows provided' }, { status: 400 });
    }

    const quota = await checkAndConsumeQuota(userEmail, rows.length);
    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: `Free monthly limit (15 PDFs) reached. Remaining: ${quota.remaining}. Upgrade to Pro at https://pdf.resumeclimbai.com`,
        },
        { status: 402 }
      );
    }

    const isFreePlan = quota.isFreePlan;
    const makePdf = (row: RowData) =>
      template === 'certificate'
        ? buildCertificatePdf(row, brandName, accentColor, isFreePlan)
        : buildBusinessPdf(row, template, brandName, accentColor, isFreePlan);

    if (rows.length === 1) {
      const pdfBytes = await makePdf(rows[0]);
      return NextResponse.json({
        fileName: `${template}-1.pdf`,
        mimeType: 'application/pdf',
        base64: Buffer.from(pdfBytes).toString('base64'),
      });
    }

    const zip = new JSZip();
    for (let i = 0; i < rows.length; i++) {
      const pdfBytes = await makePdf(rows[i]);
      zip.file(`${template}-${i + 1}.pdf`, pdfBytes);
    }
    const zipBase64 = await zip.generateAsync({ type: 'base64' });

    return NextResponse.json({
      fileName: `${template}-bulk-${rows.length}.zip`,
      mimeType: 'application/zip',
      base64: zipBase64,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}