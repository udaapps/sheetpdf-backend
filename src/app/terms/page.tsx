import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14 text-slate-800 space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">← Back to SheetPDF</Link>
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="text-sm text-slate-500">Last updated: December 2026</p>

      <p>
        By installing or using SheetPDF, you agree to use the service for lawful document
        generation only. Free accounts include a monthly PDF quota; paid Pro subscriptions unlock
        unlimited exports and custom branding and may be canceled anytime.
      </p>
      <p>
        The service is provided &ldquo;as is&rdquo; without warranties. For support or billing
        inquiries, contact support@resumeclimbai.com.
      </p>
    </main>
  );
}