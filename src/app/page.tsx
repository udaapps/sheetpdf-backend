import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">SheetPDF</span>
        <nav className="flex gap-6 text-sm text-slate-600">
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <Link href="/privacy" className="hover:text-blue-600">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-600">Terms</Link>
          <Link href="/refund" className="hover:text-blue-600">Refunds</Link>
        </nav>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-14 text-center">
        <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">
          Privacy-First Google Sheets Add-on • No Full Drive Access Required
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
          Turn Google Sheets Rows into Branded PDFs in 30 Seconds
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Generate professional Invoices, Receipts, Certificates, Payslips, and Quotes directly
          from Google Sheets—without building clunky Google Docs templates or granting full Google
          Drive permissions.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-left mt-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-2">5 Built-in Templates</h3>
            <p className="text-sm text-slate-600">
              Skip manual merge tags. Pick Invoice, Receipt, Certificate, Payslip, or Quote and export instantly.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-2">Smart Row Filtering</h3>
            <p className="text-sm text-slate-600">
              Export all rows, selected rows, or only rows matching a condition like Status = Paid.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-2">Zero-Trust Privacy</h3>
            <p className="text-sm text-slate-600">
              Only reads your currently active spreadsheet. We never store your spreadsheet rows or access other Drive files.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="max-w-4xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-center mb-10">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold">Free</h3>
            <p className="text-4xl font-extrabold mt-2">$0<span className="text-sm font-normal text-slate-500">/month</span></p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>✓ 15 PDF exports per month</li>
              <li>✓ All 5 built-in templates</li>
              <li>✓ Smart row filtering &amp; ZIP export</li>
              <li>• Includes small SheetPDF footer watermark</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-md">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Most Popular</span>
            <h3 className="text-lg font-bold mt-1">Pro</h3>
            <p className="text-4xl font-extrabold mt-2">$9<span className="text-sm font-normal text-slate-500">/month</span></p>
            <p className="text-xs text-slate-500 mt-1">or $79/year (save 26%)</p>
            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              <li>✓ Unlimited PDF &amp; bulk ZIP exports</li>
              <li>✓ Remove SheetPDF watermark</li>
              <li>✓ Custom brand name &amp; accent color</li>
              <li>✓ Priority email support &amp; 14-day refund guarantee</li>
            </ul>
            <a
              href="mailto:support@resumeclimbai.com?subject=SheetPDF%20Pro%20Upgrade"
              className="mt-6 block w-full text-center py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              Upgrade to Pro
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <p>© 2026 SheetPDF (pdf.resumeclimbai.com)</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="/privacy" className="underline">Privacy Policy</Link>
          <Link href="/terms" className="underline">Terms of Service</Link>
          <Link href="/refund" className="underline">Refund Policy</Link>
        </div>
      </footer>
    </main>
  );
}