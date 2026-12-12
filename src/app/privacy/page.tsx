import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14 text-slate-800 space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">← Back to SheetPDF</Link>
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="text-sm text-slate-500">Last updated: December 2026</p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Data We Access</h2>
        <p>
          SheetPDF uses the minimal Google OAuth scope (<code>spreadsheets.currentonly</code>) to
          read rows only from the currently active Google Sheet when you explicitly click
          &ldquo;Generate PDF&rdquo;. We also collect your Google account email address (<code>userinfo.email</code>)
          solely to identify your account and track monthly usage limits or Pro subscription status.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. How We Process Spreadsheet Data</h2>
        <p>
          Spreadsheet row data sent to <code>pdf.resumeclimbai.com</code> is processed strictly in
          memory to generate your requested PDF or ZIP file and is immediately discarded. We do not
          store, sell, share, or use your spreadsheet content to train AI/ML models.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Google API Services User Data Policy</h2>
        <p>
          SheetPDF&apos;s use and transfer of information received from Google APIs to any other app
          will adhere to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Contact</h2>
        <p>For data deletion requests or privacy questions, email: support@resumeclimbai.com</p>
      </section>
    </main>
  );
}