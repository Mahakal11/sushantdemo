import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  Bell,
  Bot,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  FileText,
  Home,
  Landmark,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Phone,
  PieChart,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
  WalletCards,
  X
} from 'lucide-react';
import './styles.css';

const policiesSeed = [
  {
    id: 'POL-1001',
    customer: 'Rohit Sharma',
    phone: '9876543210',
    insurer: 'HDFC ERGO',
    type: 'Motor',
    premium: 18500,
    commission: 2775,
    expiry: '2026-06-28',
    agent: 'Amit POSP',
    status: 'Renewal Due'
  },
  {
    id: 'POL-1002',
    customer: 'Neha Gupta',
    phone: '9810011223',
    insurer: 'Star Health',
    type: 'Health',
    premium: 32400,
    commission: 4860,
    expiry: '2026-07-09',
    agent: 'Priya POSP',
    status: 'Active'
  },
  {
    id: 'POL-1003',
    customer: 'Mohan Verma',
    phone: '9955123412',
    insurer: 'ICICI Lombard',
    type: 'Commercial Vehicle',
    premium: 42100,
    commission: 6315,
    expiry: '2026-06-14',
    agent: 'Amit POSP',
    status: 'Urgent'
  },
  {
    id: 'POL-1004',
    customer: 'Kavita Mehra',
    phone: '9898989898',
    insurer: 'Bajaj Allianz',
    type: 'Term',
    premium: 14500,
    commission: 2175,
    expiry: '2026-08-01',
    agent: 'Ravi POSP',
    status: 'Active'
  }
];

const leadsSeed = [
  { name: 'Sandeep Jain', product: 'Health Insurance', source: 'Website', stage: 'Quote Shared', value: 28000, owner: 'Priya POSP' },
  { name: 'Rahul Transport', product: 'Fleet Motor', source: 'WhatsApp', stage: 'Document Pending', value: 95000, owner: 'Amit POSP' },
  { name: 'Anita Khanna', product: 'Term Plan', source: 'Referral', stage: 'New Lead', value: 18000, owner: 'Ravi POSP' },
  { name: 'Delhi Traders', product: 'Fire Insurance', source: 'Instagram', stage: 'Contacted', value: 52000, owner: 'Admin' }
];

const commissionRows = [
  { insurer: 'HDFC ERGO', expected: 54600, received: 49200, mismatch: 5400 },
  { insurer: 'Star Health', expected: 72300, received: 72300, mismatch: 0 },
  { insurer: 'ICICI Lombard', expected: 38800, received: 32100, mismatch: 6700 },
  { insurer: 'Bajaj Allianz', expected: 19100, received: 19100, mismatch: 0 }
];

function currency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}

function daysLeft(date) {
  const now = new Date('2026-06-04T00:00:00');
  const end = new Date(date + 'T00:00:00');
  return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
}

function App() {
  const [active, setActive] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [policies, setPolicies] = useState(policiesSeed);
  const [ocrDone, setOcrDone] = useState(false);
  const [search, setSearch] = useState('');

  const stats = useMemo(() => {
    const totalPremium = policies.reduce((sum, p) => sum + p.premium, 0);
    const expectedCommission = policies.reduce((sum, p) => sum + p.commission, 0);
    const due30 = policies.filter(p => daysLeft(p.expiry) <= 30).length;
    return { totalPremium, expectedCommission, due30 };
  }, [policies]);

  const filteredPolicies = policies.filter(p =>
    [p.customer, p.id, p.insurer, p.type, p.agent].join(' ').toLowerCase().includes(search.toLowerCase())
  );

  const mockExtract = () => {
    setOcrDone(true);
    const exists = policies.some(p => p.id === 'POL-AI-9091');
    if (!exists) {
      setPolicies(prev => [
        {
          id: 'POL-AI-9091',
          customer: 'Aarav Malhotra',
          phone: '9000090000',
          insurer: 'Tata AIG',
          type: 'Motor',
          premium: 26750,
          commission: 4013,
          expiry: '2026-06-22',
          agent: 'AI Extracted',
          status: 'Review Needed'
        },
        ...prev
      ]);
    }
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={24} /></div>
          <div>
            <h1>PolicyMitra</h1>
            <span>Lite Demo</span>
          </div>
        </div>
        <nav>
          <NavButton icon={<LayoutDashboard />} label="Dashboard" id="dashboard" active={active} setActive={setActive} />
          <NavButton icon={<UploadCloud />} label="AI OCR Upload" id="ocr" active={active} setActive={setActive} />
          <NavButton icon={<FileText />} label="Policies" id="policies" active={active} setActive={setActive} />
          <NavButton icon={<CalendarClock />} label="Renewals" id="renewals" active={active} setActive={setActive} />
          <NavButton icon={<CircleDollarSign />} label="Commissions" id="commissions" active={active} setActive={setActive} />
          <NavButton icon={<Users />} label="Leads & Agents" id="leads" active={active} setActive={setActive} />
          <NavButton icon={<PieChart />} label="Reports" id="reports" active={active} setActive={setActive} />
        </nav>
        <div className="sidebar-card">
          <Sparkles size={20} />
          <b>Demo mode</b>
          <p>Frontend-only product demo. No backend needed for Netlify deployment.</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <X /> : <Menu />}</button>
          <div>
            <p className="eyebrow">Affordable AI insurance operating system</p>
            <h2>{titleMap[active]}</h2>
          </div>
          <div className="top-actions">
            <button className="ghost"><Bell size={18} /> 9 alerts</button>
            <button className="primary"><Plus size={18} /> New Policy</button>
          </div>
        </header>

        {active === 'dashboard' && <Dashboard stats={stats} policies={policies} />}
        {active === 'ocr' && <OCRPanel ocrDone={ocrDone} mockExtract={mockExtract} />}
        {active === 'policies' && <PoliciesTable policies={filteredPolicies} search={search} setSearch={setSearch} />}
        {active === 'renewals' && <Renewals policies={policies} />}
        {active === 'commissions' && <Commissions />}
        {active === 'leads' && <Leads />}
        {active === 'reports' && <Reports />}
      </main>
    </div>
  );
}

const titleMap = {
  dashboard: 'Command Dashboard',
  ocr: 'AI OCR Policy Upload',
  policies: 'Policy Management',
  renewals: 'Renewal Control Room',
  commissions: 'Commission Automation Lite',
  leads: 'Lead & POSP Management',
  reports: 'IRDAI-ready Reports'
};

function NavButton({ icon, label, id, active, setActive }) {
  return <button className={active === id ? 'active' : ''} onClick={() => setActive(id)}>{React.cloneElement(icon, { size: 19 })}<span>{label}</span></button>;
}

function Dashboard({ stats, policies }) {
  return (
    <section className="page-grid">
      <div className="hero-card">
        <div>
          <p className="eyebrow">PolicyMitra Lite</p>
          <h3>AI-assisted policy CRM built for small insurance teams.</h3>
          <p>Upload PDFs, extract policy data, track renewals, calculate commissions, manage leads, and generate reports without enterprise software cost.</p>
          <div className="hero-actions">
            <button className="primary"><UploadCloud size={18} /> Upload Policy PDF</button>
            <button className="ghost"><Phone size={18} /> Send Renewal WhatsApp</button>
          </div>
        </div>
        <div className="hero-visual">
          <Bot size={42} />
          <b>80% manual entry reduction</b>
          <span>Demo OCR + renewal automation workflow</span>
        </div>
      </div>

      <div className="stats-grid">
        <Stat icon={<FileText />} label="Active Policies" value={policies.length} note="4 added this week" />
        <Stat icon={<CalendarClock />} label="Renewals in 30 days" value={stats.due30} note="Premium follow-up required" />
        <Stat icon={<WalletCards />} label="Premium Book" value={currency(stats.totalPremium)} note="Demo portfolio" />
        <Stat icon={<CircleDollarSign />} label="Expected Commission" value={currency(stats.expectedCommission)} note="Auto calculated" />
      </div>

      <div className="content-card wide">
        <div className="section-head">
          <div><p className="eyebrow">Today’s focus</p><h3>High-priority renewals</h3></div>
          <button className="ghost">View all <ChevronRight size={16} /></button>
        </div>
        <PolicyList policies={policies.filter(p => daysLeft(p.expiry) <= 30)} />
      </div>
    </section>
  );
}

function Stat({ icon, label, value, note }) {
  return <div className="stat"><div className="stat-icon">{React.cloneElement(icon, { size: 22 })}</div><span>{label}</span><strong>{value}</strong><p>{note}</p></div>;
}

function OCRPanel({ ocrDone, mockExtract }) {
  return (
    <section className="two-col">
      <div className="content-card upload-zone">
        <UploadCloud size={54} />
        <h3>Upload Policy PDF / Image</h3>
        <p>This demo simulates OCR extraction and AI field mapping. In production, connect Google Vision, Azure Document Intelligence, or Tesseract + AI mapping.</p>
        <label className="fake-upload">
          <input type="file" onChange={mockExtract} />
          Choose policy file
        </label>
        <button className="primary big" onClick={mockExtract}><Sparkles size={18} /> Run Demo OCR Extraction</button>
      </div>
      <div className="content-card">
        <div className="section-head"><div><p className="eyebrow">Extracted policy data</p><h3>Review before saving</h3></div><CheckCircle2 className={ocrDone ? 'green' : ''} /></div>
        {ocrDone ? <ExtractedData /> : <EmptyState title="No file processed yet" text="Upload a sample policy PDF or click Run Demo OCR Extraction." />}
      </div>
    </section>
  );
}

function ExtractedData() {
  const rows = [
    ['Customer Name', 'Aarav Malhotra'],
    ['Policy Number', 'POL-AI-9091'],
    ['Insurer', 'Tata AIG'],
    ['Product', 'Motor Insurance'],
    ['Premium', '₹26,750'],
    ['Expiry Date', '22 Jun 2026'],
    ['Vehicle No.', 'DL 8C AX 9091'],
    ['Confidence', '92%']
  ];
  return <div className="extract-box">{rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}<button className="primary full"><CheckCircle2 size={18} /> Confirm & Save Policy</button></div>;
}

function PoliciesTable({ policies, search, setSearch }) {
  return <section className="content-card"><div className="toolbar"><div className="search"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search policy, customer, insurer, agent..." /></div><button className="primary"><Plus size={18}/> Add Policy</button></div><PolicyList policies={policies} /></section>;
}

function PolicyList({ policies }) {
  return <div className="table-wrap"><table><thead><tr><th>Policy</th><th>Customer</th><th>Insurer</th><th>Type</th><th>Premium</th><th>Expiry</th><th>Agent</th><th>Status</th></tr></thead><tbody>{policies.map(p => <tr key={p.id}><td><b>{p.id}</b></td><td>{p.customer}<small>{p.phone}</small></td><td>{p.insurer}</td><td>{p.type}</td><td>{currency(p.premium)}</td><td>{p.expiry}<small>{daysLeft(p.expiry)} days left</small></td><td>{p.agent}</td><td><Badge text={p.status} /></td></tr>)}</tbody></table></div>;
}

function Badge({ text }) {
  return <span className={`badge ${text.toLowerCase().replaceAll(' ', '-')}`}>{text}</span>;
}

function Renewals({ policies }) {
  const sorted = [...policies].sort((a,b) => daysLeft(a.expiry) - daysLeft(b.expiry));
  return <section className="page-grid"><div className="stats-grid"><Stat icon={<CalendarClock />} label="Due in 7 days" value={sorted.filter(p => daysLeft(p.expiry) <= 7).length} note="Urgent calls"/><Stat icon={<Bell />} label="WhatsApp Queued" value="38" note="Templates ready"/><Stat icon={<Activity />} label="Follow-ups Today" value="12" note="Assigned to agents"/><Stat icon={<CheckCircle2 />} label="Renewed This Month" value="27" note="₹7.8L premium"/></div><div className="content-card wide"><div className="section-head"><div><p className="eyebrow">Renewal timeline</p><h3>Auto reminder workflow</h3></div></div><div className="timeline">{sorted.map(p => <div className="timeline-item" key={p.id}><div><b>{p.customer}</b><span>{p.type} • {p.insurer}</span></div><strong>{daysLeft(p.expiry)} days</strong><button className="ghost">WhatsApp</button></div>)}</div></div></section>;
}

function Commissions() {
  const totalExpected = commissionRows.reduce((s, r) => s + r.expected, 0);
  const totalMismatch = commissionRows.reduce((s, r) => s + r.mismatch, 0);
  return <section className="page-grid"><div className="stats-grid"><Stat icon={<CircleDollarSign />} label="Expected" value={currency(totalExpected)} note="This month"/><Stat icon={<Landmark />} label="Received" value={currency(totalExpected - totalMismatch)} note="Bank credited"/><Stat icon={<ClipboardList />} label="Mismatch" value={currency(totalMismatch)} note="Needs reconciliation"/><Stat icon={<Users />} label="Agent Payable" value={currency(48200)} note="After brokerage split"/></div><div className="content-card wide"><div className="section-head"><div><p className="eyebrow">Commission reconciliation</p><h3>Insurer-wise status</h3></div></div><div className="table-wrap"><table><thead><tr><th>Insurer</th><th>Expected</th><th>Received</th><th>Mismatch</th><th>Status</th></tr></thead><tbody>{commissionRows.map(r => <tr key={r.insurer}><td><b>{r.insurer}</b></td><td>{currency(r.expected)}</td><td>{currency(r.received)}</td><td>{currency(r.mismatch)}</td><td><Badge text={r.mismatch ? 'Mismatch' : 'Matched'} /></td></tr>)}</tbody></table></div></div></section>;
}

function Leads() {
  return <section className="two-col"><div className="content-card"><div className="section-head"><div><p className="eyebrow">Sales pipeline</p><h3>Lead management</h3></div><button className="primary"><Plus size={18}/> Add Lead</button></div><div className="lead-list">{leadsSeed.map(l => <div className="lead-card" key={l.name}><div><b>{l.name}</b><span>{l.product} • {l.source}</span></div><strong>{currency(l.value)}</strong><Badge text={l.stage} /><small>Owner: {l.owner}</small></div>)}</div></div><div className="content-card"><div className="section-head"><div><p className="eyebrow">POSP app preview</p><h3>Mobile-first agent portal</h3></div></div><div className="phone-preview"><div className="phone-head"><Home size={18}/> Agent App</div><button>+ Add Lead</button><button>Upload Policy PDF</button><button>My Renewals</button><button>My Commission</button><button>Customer Documents</button></div></div></section>;
}

function Reports() {
  const reports = ['Policy Register', 'Renewal Register', 'Commission Register', 'Agent-wise Business', 'Insurer-wise Premium', 'Lead Conversion', 'IRDAI-ready Export'];
  return <section className="content-card"><div className="section-head"><div><p className="eyebrow">Reports</p><h3>Export-ready MIS and compliance reports</h3></div><button className="primary">Download Excel</button></div><div className="report-grid">{reports.map(r => <div className="report-card" key={r}><FileText size={24}/><b>{r}</b><span>CSV / Excel / PDF</span></div>)}</div></section>;
}

function EmptyState({ title, text }) {
  return <div className="empty"><Lock size={36}/><b>{title}</b><p>{text}</p></div>;
}

createRoot(document.getElementById('root')).render(<App />);
