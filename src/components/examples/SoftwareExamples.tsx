import { Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { TaskExampleSpec } from '../../data/examples';
import { SiteShell } from './SiteShell';

/* -------------------------------------------------------------------------- */
/* 1. SMALL DESKTOP APPLICATION: DeskVault Cashbook                           */
/* -------------------------------------------------------------------------- */
function DesktopCashbookSite({ spec }: { spec: TaskExampleSpec }) {
  const [entries, setEntries] = useState([
    { id: 1, title: 'Opening Counter Float', type: 'income' as const, amount: 2500 },
    { id: 2, title: 'Morning Retail Sales', type: 'income' as const, amount: 4200 },
    { id: 3, title: 'Courier & Packaging Tape', type: 'expense' as const, amount: 340 },
  ]);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [entryType, setEntryType] = useState<'income' | 'expense'>('expense');
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const incomeTotal = entries
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);
  const expenseTotal = entries
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

  const visible =
    filter === 'all' ? entries : entries.filter((e) => e.type === filter);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!label.trim() || !numeric || numeric <= 0) return;
    setEntries((prev) => [
      { id: Date.now(), title: label.trim(), type: entryType, amount: numeric },
      ...prev,
    ]);
    setLabel('');
    setAmount('');
  };

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAdd}
          className="space-y-4 rounded-xl border border-[#EFF5F1]/14 bg-[#182420] p-6 lg:col-span-5"
        >
          <h2 className="font-display text-xl font-semibold text-[#EFF5F1]">
            Log Daily Counter Entry
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {(['income', 'expense'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setEntryType(t)}
                className={`rounded-lg py-2 text-xs font-semibold capitalize ${
                  entryType === t
                    ? 'bg-[#59B878] text-[#0A1610]'
                    : 'border border-[#EFF5F1]/15 text-[#9FB3A7]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Description (e.g. Stationery)"
            aria-label="Cashbook entry description"
            className="w-full rounded-lg border border-[#EFF5F1]/20 bg-[#101815] px-3.5 py-2.5 text-sm text-[#EFF5F1]"
          />
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount in ₹"
            aria-label="Amount in rupees"
            className="w-full rounded-lg border border-[#EFF5F1]/20 bg-[#101815] px-3.5 py-2.5 text-sm text-[#EFF5F1]"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-[#59B878] py-2.5 text-xs font-semibold text-[#0A1610]"
          >
            Save to Offline Cashbook
          </button>
        </form>

        <div className="space-y-4 rounded-xl border border-[#EFF5F1]/14 bg-[#182420] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFF5F1]/12 pb-3">
            <div>
              <p className="text-xs text-[#9FB3A7]">Net Counter Balance</p>
              <p className="font-mono text-2xl font-semibold text-[#59B878] tabular-nums">
                ₹{incomeTotal - expenseTotal}
              </p>
            </div>
            <div className="flex gap-1.5">
              {(['all', 'income', 'expense'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${
                    filter === f
                      ? 'bg-[#59B878] text-[#0A1610] font-semibold'
                      : 'bg-[#101815] text-[#9FB3A7]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#EFF5F1]/10">
            {visible.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <span className="text-[#EFF5F1]">{row.title}</span>
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    row.type === 'income' ? 'text-[#59B878]' : 'text-[#F3B07C]'
                  }`}
                >
                  {row.type === 'income' ? '+' : '-'}₹{row.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CUSTOM UTILITY SOFTWARE: RenameFlow Batch File Renamer                  */
/* -------------------------------------------------------------------------- */
function UtilityRenamerSite({ spec }: { spec: TaskExampleSpec }) {
  const [prefix, setPrefix] = useState('client_2026_');
  const [lowercase, setLowercase] = useState(true);
  const [replaceSpaces, setReplaceSpaces] = useState(true);
  const [addIndex, setAddIndex] = useState(true);

  const rawFiles = [
    'IMG 0041 Final Scan.JPG',
    'Invoice Receipt April.pdf',
    'Product Photo Blue Chair.PNG',
    'Student ID Card 09.jpeg',
  ];

  const transformName = (raw: string, idx: number) => {
    const dot = raw.lastIndexOf('.');
    const base = dot >= 0 ? raw.slice(0, dot) : raw;
    const ext = dot >= 0 ? raw.slice(dot) : '';
    let next = base.trim();
    if (replaceSpaces) next = next.replace(/\s+/g, '-');
    if (lowercase) {
      next = next.toLowerCase();
    }
    const cleanExt = lowercase ? ext.toLowerCase() : ext;
    const numbered = addIndex ? `${String(idx + 1).padStart(2, '0')}_` : '';
    return `${prefix}${numbered}${next}${cleanExt}`;
  };

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[#F7F1E8]/14 bg-[#241F1B] p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-[#F7F1E8]">
            Batch Naming Rules
          </h2>
          <div>
            <label
              htmlFor="rename-prefix"
              className="block text-xs font-medium text-[#B5A899]"
            >
              Custom Prefix
            </label>
            <input
              id="rename-prefix"
              type="text"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#F7F1E8]/20 bg-[#181512] px-3 py-2 font-mono text-sm text-[#F7F1E8]"
            />
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              ['Force lowercase extensions & names', lowercase, () => setLowercase((v) => !v)],
              ['Replace spaces with hyphens (-)', replaceSpaces, () => setReplaceSpaces((v) => !v)],
              ['Add sequential index (01_, 02_)', addIndex, () => setAddIndex((v) => !v)],
            ].map(([title, checked, toggle]) => (
              <label
                key={String(title)}
                className="flex cursor-pointer items-center justify-between rounded-lg border border-[#F7F1E8]/12 bg-[#181512] px-3.5 py-2.5"
              >
                <span className="text-[#F7F1E8]">{String(title)}</span>
                <input
                  type="checkbox"
                  checked={Boolean(checked)}
                  onChange={toggle as () => void}
                  className="h-4 w-4 accent-[#E3A84B]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#F7F1E8]/14 bg-[#241F1B] p-6 lg:col-span-7">
          <h3 className="font-display text-lg font-semibold text-[#F7F1E8]">
            Live Output Preview ({rawFiles.length} Files)
          </h3>
          <div className="mt-4 overflow-hidden rounded-lg border border-[#F7F1E8]/12 bg-[#181512]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#F7F1E8]/12 text-[#B5A899]">
                <tr>
                  <th className="px-4 py-2.5">Original Filename</th>
                  <th className="px-4 py-2.5 text-[#E3A84B]">Renamed Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F1E8]/10 font-mono">
                {rawFiles.map((file, i) => (
                  <tr key={file}>
                    <td className="px-4 py-3 text-[#B5A899]">{file}</td>
                    <td className="px-4 py-3 text-[#E3A84B]">
                      {transformName(file, i)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. BUSINESS / SCHOOL TOOL: VidyaTrack Student & Fee Register               */
/* -------------------------------------------------------------------------- */
function BusinessSchoolSite({ spec }: { spec: TaskExampleSpec }) {
  const [students, setStudents] = useState([
    { id: 101, name: 'Ananya Verma', batch: 'Class 12 · Morning', present: true, paid: true, fee: 1800 },
    { id: 102, name: 'Rohan Malhotra', batch: 'Class 12 · Morning', present: true, paid: false, fee: 1800 },
    { id: 103, name: 'Diya Nair', batch: 'Class 10 · Evening', present: false, paid: true, fee: 1500 },
    { id: 104, name: 'Siddharth Rao', batch: 'Class 10 · Evening', present: true, paid: false, fee: 1500 },
  ]);
  const [query, setQuery] = useState('');

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const collected = students.filter((s) => s.paid).reduce((a, b) => a + b.fee, 0);
  const presentCount = students.filter((s) => s.present).length;

  return (
    <SiteShell spec={spec}>
      <section className="rounded-xl border border-[#181D1A]/12 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6 text-xs">
            <div>
              <p className="text-[#57625C]">Present Today</p>
              <p className="font-mono text-xl font-semibold text-[#1C3D32] tabular-nums">
                {presentCount} / {students.length}
              </p>
            </div>
            <div>
              <p className="text-[#57625C]">Fees Collected</p>
              <p className="font-mono text-xl font-semibold text-[#1C3D32] tabular-nums">
                ₹{collected}
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#57625C]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student name..."
              aria-label="Search student register"
              className="w-full rounded-lg border border-[#181D1A]/15 bg-[#F4F2EC] pl-8 pr-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#181D1A]/12">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-[#181D1A]/10 bg-[#F4F2EC] text-[#57625C]">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Attendance</th>
                <th className="px-4 py-3">Monthly Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181D1A]/10">
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-xs text-[#57625C]">{s.batch}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setStudents((prev) =>
                          prev.map((row) =>
                            row.id === s.id ? { ...row, present: !row.present } : row,
                          ),
                        )
                      }
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        s.present
                          ? 'bg-[#E1F0E6] text-[#1C3D32]'
                          : 'bg-[#F8E5E3] text-[#8B2E24]'
                      }`}
                    >
                      {s.present ? 'Present' : 'Absent'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setStudents((prev) =>
                          prev.map((row) =>
                            row.id === s.id ? { ...row, paid: !row.paid } : row,
                          ),
                        )
                      }
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold font-mono tabular-nums ${
                        s.paid
                          ? 'bg-[#1C3D32] text-white'
                          : 'border border-[#181D1A]/20 text-[#57625C]'
                      }`}
                    >
                      {s.paid ? `Paid · ₹${s.fee}` : `Mark Paid (₹${s.fee})`}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ADVANCED SOFTWARE: ApexOps Multi-Branch Warehouse Suite                 */
/* -------------------------------------------------------------------------- */
function AdvancedSuiteSite({ spec }: { spec: TaskExampleSpec }) {
  const [moduleTab, setModuleTab] = useState<'Stock Ledger' | 'Branch Transfers' | 'Reorder Queue'>('Stock Ledger');
  const [stock, setStock] = useState([
    { sku: 'EL-204', name: 'Copper Winding Coil (50m)', branch: 'Bengaluru Hub', qty: 42, min: 15 },
    { sku: 'EL-318', name: 'Heavy Relay Switch 20A', branch: 'Pune Depot', qty: 6, min: 12 },
    { sku: 'EL-409', name: 'Steel Conduit Bracket Pack', branch: 'Bengaluru Hub', qty: 4, min: 10 },
  ]);

  const restockItem = (sku: string) => {
    setStock((prev) =>
      prev.map((row) => (row.sku === sku ? { ...row, qty: row.qty + 20 } : row)),
    );
  };

  return (
    <SiteShell
      spec={spec}
      activeNav={moduleTab}
      onSelectNav={(tab) => {
        if (
          tab === 'Stock Ledger' ||
          tab === 'Branch Transfers' ||
          tab === 'Reorder Queue'
        ) {
          setModuleTab(tab);
        }
      }}
    >
      <div className="flex flex-wrap gap-2">
        {(['Stock Ledger', 'Branch Transfers', 'Reorder Queue'] as const).map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setModuleTab(tab)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                moduleTab === tab
                  ? 'bg-[#D9A44E] text-[#0E151B]'
                  : 'border border-[#F2F4F7]/15 bg-[#16212B] text-[#9AA8B6]'
              }`}
            >
              {tab}
            </button>
          ),
        )}
      </div>

      {moduleTab === 'Branch Transfers' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['TR-881', 'Bengaluru → Mysuru', '18 Cartons · In Transit'],
            ['TR-882', 'Pune → Nashik', '12 Pallets · Dispatched'],
            ['TR-883', 'Chennai → Coimbatore', '9 Units · Delivered'],
          ].map(([id, route, status]) => (
            <div
              key={id}
              className="rounded-xl border border-[#F2F4F7]/14 bg-[#16212B] p-5"
            >
              <p className="font-mono text-xs text-[#D9A44E]">{id}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#F2F4F7]">
                {route}
              </h3>
              <p className="mt-2 text-xs text-[#9AA8B6]">{status}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#F2F4F7]/14 bg-[#16212B]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-[#F2F4F7]/12 text-[#9AA8B6]">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-right">On Hand</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F4F7]/10">
              {stock
                .filter((r) =>
                  moduleTab === 'Reorder Queue' ? r.qty < r.min : true,
                )
                .map((row) => (
                  <tr key={row.sku}>
                    <td className="px-4 py-3 font-mono text-[#D9A44E]">{row.sku}</td>
                    <td className="px-4 py-3 text-[#F2F4F7]">{row.name}</td>
                    <td className="px-4 py-3 text-[#9AA8B6]">{row.branch}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">
                      <span
                        className={
                          row.qty < row.min ? 'text-[#F3B07C]' : 'text-[#7BAE7F]'
                        }
                      >
                        {row.qty} units
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => restockItem(row.sku)}
                        className="rounded-md bg-[#D9A44E] px-3 py-1 text-xs font-semibold text-[#0E151B]"
                      >
                        +20 Restock
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. SPREADSHEET & DATA AUTOMATION: SheetClean Studio                        */
/* -------------------------------------------------------------------------- */
function AutomationCleanerSite({ spec }: { spec: TaskExampleSpec }) {
  const [cleaned, setCleaned] = useState(false);

  const messyRows = [
    ['  rohan SHARMA ', 'ROHAN@MAIL.COM', '9876543210'],
    ['Ananya   Patel', 'ananya@studio.in', '+91 91234 56789'],
    ['rohan sharma', 'rohan@mail.com', '9876543210'],
    ['  KAVYA nair ', 'kavya@clinic.co', '9001122334'],
  ];

  const cleanRows = [
    ['Rohan Sharma', 'rohan@mail.com', '+91 98765 43210'],
    ['Ananya Patel', 'ananya@studio.in', '+91 91234 56789'],
    ['Kavya Nair', 'kavya@clinic.co', '+91 90011 22334'],
  ];

  return (
    <SiteShell spec={spec} onPrimaryAction={() => setCleaned((c) => !c)}>
      <section className="rounded-xl border border-[#132219]/12 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#132219]">
              {cleaned
                ? 'Cleaned Output (1 Duplicate Removed · Formatted)'
                : 'Messy Imported Spreadsheet (4 Unformatted Rows)'}
            </h2>
            <p className="text-xs text-[#4C6356]">
              Normalizes names to Title Case, lowercases emails, formats phones &amp; removes duplicates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCleaned((c) => !c)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B5E3F] px-4 py-2 text-xs font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{cleaned ? 'View Raw Messy CSV' : 'Run Cleanup Rules'}</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#132219]/12">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-[#132219]/10 bg-[#F2F6F3] text-[#4C6356]">
              <tr>
                <th className="px-4 py-2.5">Full Name</th>
                <th className="px-4 py-2.5">Email</th>
                <th className="px-4 py-2.5">Phone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#132219]/10">
              {(cleaned ? cleanRows : messyRows).map(([name, email, phone], idx) => (
                <tr key={`${email}-${idx}`}>
                  <td className="px-4 py-2.5">{name}</td>
                  <td className="px-4 py-2.5">{email}</td>
                  <td className="px-4 py-2.5">{phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. BILLING & INVOICE GENERATOR: BillCraft Studio                           */
/* -------------------------------------------------------------------------- */
function BillingInvoiceSite({ spec }: { spec: TaskExampleSpec }) {
  const [clientName, setClientName] = useState('Oakridge Traders');
  const [gstPercent, setGstPercent] = useState(18);
  const [rows, setRows] = useState([
    { id: 1, item: 'Custom Website Setup', qty: 1, rate: 499 },
    { id: 2, item: 'Logo & Header Refresh', qty: 2, rate: 149 },
  ]);
  const [newItem, setNewItem] = useState('');
  const [newRate, setNewRate] = useState('199');

  const subtotal = rows.reduce((sum, r) => sum + r.qty * r.rate, 0);
  const tax = Math.round((subtotal * gstPercent) / 100);
  const grandTotal = subtotal + tax;

  const addLine = (e: FormEvent) => {
    e.preventDefault();
    const rate = Number(newRate);
    if (!newItem.trim() || !rate) return;
    setRows((prev) => [...prev, { id: Date.now(), item: newItem.trim(), qty: 1, rate }]);
    setNewItem('');
  };

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[#1D1814]/14 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-[#1D1814]">
            Invoice Settings &amp; Items
          </h2>
          <div>
            <label
              htmlFor="billcraft-client"
              className="block text-xs font-medium text-[#61564C]"
            >
              Billed To Customer
            </label>
            <input
              id="billcraft-client"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1D1814]/20 bg-[#FBF8F1] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <p className="text-xs font-medium text-[#61564C]">GST Rate Preset</p>
            <div className="mt-1.5 flex gap-2">
              {[0, 5, 12, 18].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setGstPercent(pct)}
                  className={`flex-1 rounded-md py-1.5 font-mono text-xs font-semibold ${
                    gstPercent === pct
                      ? 'bg-[#233D2C] text-[#FBF8F1]'
                      : 'border border-[#1D1814]/15 text-[#1D1814]'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={addLine} className="space-y-2 border-t border-[#1D1814]/10 pt-4">
            <p className="text-xs font-semibold text-[#233D2C]">Add Line Item</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="Service or Item"
                aria-label="New invoice item"
                className="flex-1 rounded-lg border border-[#1D1814]/20 bg-[#FBF8F1] px-3 py-2 text-xs"
              />
              <input
                type="number"
                value={newRate}
                onChange={(e) => setNewRate(e.target.value)}
                aria-label="Item rate"
                className="w-24 rounded-lg border border-[#1D1814]/20 bg-[#FBF8F1] px-3 py-2 font-mono text-xs"
              />
              <button
                type="submit"
                aria-label="Add invoice line"
                className="rounded-lg bg-[#233D2C] px-3 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Printable Invoice Sheet */}
        <div className="rounded-xl border border-[#1D1814]/20 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-start justify-between border-b border-[#1D1814]/12 pb-4">
            <div>
              <p className="text-xs font-mono text-[#233D2C]">INVOICE #BC-2026-041</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#1D1814]">
                {clientName || 'Customer Name'}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#61564C]">Grand Total</p>
              <p className="font-mono text-2xl font-semibold text-[#233D2C] tabular-nums">
                ₹{grandTotal}
              </p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-[#1D1814]/10 text-sm">
            {rows.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="font-medium">{r.item}</p>
                  <p className="font-mono text-xs text-[#61564C]">
                    Qty {r.qty} × ₹{r.rate}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-semibold tabular-nums">
                    ₹{r.qty * r.rate}
                  </span>
                  <button
                    type="button"
                    aria-label={`Delete ${r.item}`}
                    onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                    className="text-[#61564C] hover:text-[#8F2D22]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-[#1D1814]/12 pt-3 space-y-1 text-xs font-mono">
            <div className="flex justify-between text-[#61564C]">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[#61564C]">
              <span>GST ({gstPercent}%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold text-[#233D2C]">
              <span>Payable Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

export function SoftwarePackageExample({ spec }: { spec: TaskExampleSpec }) {
  switch (spec.packageId) {
    case 'soft-desktop':
      return <DesktopCashbookSite spec={spec} />;
    case 'soft-utility':
      return <UtilityRenamerSite spec={spec} />;
    case 'soft-business':
      return <BusinessSchoolSite spec={spec} />;
    case 'soft-advanced':
      return <AdvancedSuiteSite spec={spec} />;
    case 'soft-automation':
      return <AutomationCleanerSite spec={spec} />;
    case 'soft-billing':
    default:
      return <BillingInvoiceSite spec={spec} />;
  }
}
