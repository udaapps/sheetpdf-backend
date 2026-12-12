import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">SheetPDF</span>
        <nav className="flex gap-6 text-sm text-slate-600">
          <Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-blue-600">Terms of Service</Link>
        </nav>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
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

        <div className="grid md:grid-cols-3 gap-6 text-left mt-14">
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

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <p>© 2026 SheetPDF (pdf.resumeclimbai.com)</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="/privacy" className="underline">Privacy Policy</Link>
          <Link href="/terms" className="underline">Terms of Service</Link>
        </div>
      </footer>
    </main>
  );
}