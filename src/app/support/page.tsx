import Link from 'next/link';

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800">
      <Link href="/" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Back to SheetPDF
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">SheetPDF Support</h1>
      <p className="mt-2 text-sm text-slate-600">
        Need help with SheetPDF for Google Sheets™? Contact our team anytime.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Contact Support</h2>
        <p className="mt-2 text-sm text-slate-700">
          Email:{' '}
          <a
            href="mailto:appwudara2026@gmail.com?subject=SheetPDF%20Support"
            className="font-semibold text-indigo-600 underline"
          >
            appwudara2026@gmail.com
          </a>
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Typical response time: within 24 hours (Monday–Friday).
        </p>
      </div>

      <div className="mt-8 space-y-4 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">Quick Troubleshooting</h2>
        <p>
          <strong>1. Sidebar not opening?</strong> Refresh your Google Sheets™ tab and open
          Extensions → SheetPDF → Open Sidebar.
        </p>
        <p>
          <strong>2. Billing &amp; refunds:</strong> Include the Google account email used with
          SheetPDF and your Paddle receipt number when emailing us.
        </p>
      </div>
    </main>
  );
}
