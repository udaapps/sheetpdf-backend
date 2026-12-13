import Link from 'next/link';

export default function RefundPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14 text-slate-800 space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">← Back to SheetPDF</Link>
      <h1 className="text-3xl font-bold">Refund Policy</h1>
      <p className="text-sm text-slate-500">Last updated: December 2026</p>

      <p>
        We offer a <strong>14-day money-back guarantee</strong> on all SheetPDF Pro subscriptions.
        If you are not satisfied with your purchase for any reason, contact us within 14 days of
        your initial charge for a full refund.
      </p>
      <p>
        You may cancel your subscription at any time to stop future renewals. To request a refund
        or billing assistance, email <strong>support@resumeclimbai.com</strong> with your account
        email address.
      </p>
    </main>
  );
}