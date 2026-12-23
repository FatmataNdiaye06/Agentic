import { useCallback, useEffect, useMemo, useState } from 'react';
import { Wallet, Users, ReceiptText, ShieldCheck, Plus, RefreshCw, LogOut, Coffee, CircleCheck, AlertCircle } from 'lucide-react';
import { apiRequest } from './services/api';

const profiles = [
  { id: 'mariama-sow', nom: 'Mariama Sow', role: 'TRESORIERE' },
  { id: 'aminata-fall', nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { id: 'awa-diallo', nom: 'Awa Diallo', role: 'MEMBRE' }
];
const money = (value = 0) => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA';
const date = (value) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

export default function App() {
  const [user, setUser] = useState(profiles[0]);
  const [dashboard, setDashboard] = useState(null);
  const [cotisations, setCotisations] = useState([]);
  const [membres, setMembres] = useState([]);
  const [audit, setAudit] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [form, setForm] = useState({ membreId: 'awa-diallo', montant: '', referenceRecu: '', type: 'Épargne régulière' });

  const canManage = user.role === 'TRESORIERE';
  const canAudit = user.role !== 'MEMBRE';

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dash, cotis] = await Promise.all([
        apiRequest('/dashboard', user),
        apiRequest('/cotisations', user)
      ]);
      setDashboard(dash);
      setCotisations(cotis);
      if (user.role !== 'MEMBRE') {
        const [membersData, auditData] = await Promise.all([
          apiRequest('/membres', user),
          apiRequest('/audit', user)
        ]);
        setMembres(membersData);
        setAudit(auditData);
      } else {
        setMembres([]);
        setAudit([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { loadData(); }, [loadData]);

  const visibleTabs = useMemo(() => [
    { id: 'dashboard', label: 'Vue d’ensemble' },
    { id: 'history', label: 'Cotisations' },
    ...(canAudit ? [{ id: 'audit', label: 'Journal d’audit' }] : [])
  ], [canAudit]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    try {
      await apiRequest('/cotisations', user, {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          montant: Number(form.montant)
        })
      });
      setSuccess('La cotisation a été enregistrée avec succès.');
      setForm({ membreId: 'awa-diallo', montant: '', referenceRecu: '', type: 'Épargne régulière' });
      setActiveTab('history');
      await loadData();
    } catch (err) {
      setError(`${err.message} (HTTP ${err.status || '—'})`);
    }
  }

  function changeProfile(event) {
    const next = profiles.find((profile) => profile.id === event.target.value);
    if (next) {
      setUser(next);
      setActiveTab('dashboard');
      setError('');
      setSuccess('');
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Wallet size={22} /></div>
          <div><strong>Femmes Espoir</strong><span>CAISSE SOCIALE</span></div>
        </div>
        <div className="side-label">ESPACE DE GESTION</div>
        <nav>
          {visibleTabs.map((tab) => (
            <button key={tab.id} className={`nav-item ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
              {tab.id === 'dashboard' ? <Wallet size={18} /> : tab.id === 'history' ? <ReceiptText size={18} /> : <ShieldCheck size={18} />}
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><ShieldCheck size={17} /><span>Données de démonstration<br />Stockage mémoire</span></div>
          <div className="side-user"><div className="avatar">{user.nom.split(' ').map((x) => x[0]).join('')}</div><div><b>{user.nom}</b><small>{user.role}</small></div></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="eyebrow">ESPACE ASSOCIATIF</span><h1>{activeTab === 'dashboard' ? 'Tableau de bord' : activeTab === 'history' ? 'Historique des cotisations' : 'Journal d’audit'}</h1></div>
          <div className="top-actions">
            <label className="profile-select"><span>Profil de démonstration</span><select value={user.id} onChange={changeProfile}>{profiles.map((p) => <option key={p.id} value={p.id}>{p.role} — {p.nom}</option>)}</select></label>
            <button className="icon-button" onClick={loadData} title="Actualiser"><RefreshCw size={18} /></button>
          </div>
        </header>

        {error && <div className="alert error"><AlertCircle size={18} />{error}<button onClick={() => setError('')}>×</button></div>}
        {success && <div className="alert success"><CircleCheck size={18} />{success}<button onClick={() => setSuccess('')}>×</button></div>}

        {loading ? <div className="loading">Chargement des données…</div> : <>
          {activeTab === 'dashboard' && (
            <>
              <section className="welcome-card">
                <div><span className="welcome-tag">BIENVENUE</span><h2>Bonjour {user.nom.split(' ')[0]} 👋</h2><p>Suivez simplement les mouvements et la santé de votre caisse sociale.</p></div>
                <div className="welcome-icon"><Wallet size={34} /></div>
              </section>
              <section className="stats-grid">
                <StatCard icon={<Wallet />} label="Solde global de la caisse" value={money(dashboard?.soldeGlobal)} note="Total des cotisations enregistrées" />
                <StatCard icon={<ReceiptText />} label="Cotisations enregistrées" value={dashboard?.nombreCotisations ?? 0} note="Opérations validées" />
                <StatCard icon={<Users />} label="Membres actives" value={dashboard?.membresActives ?? 0} note="Membres suivies dans la caisse" />
                {user.role === 'MEMBRE' && <StatCard icon={<Coffee />} label="Mon épargne" value={money(dashboard?.soldePersonnel)} note="Total de vos cotisations" />}
              </section>
              <div className="content-grid">
                {canManage && <section className="panel form-panel">
                  <div className="panel-heading"><div><span className="eyebrow">NOUVELLE OPÉRATION</span><h3>Enregistrer une cotisation</h3></div><span className="panel-icon"><Plus size={18} /></span></div>
                  <form onSubmit={handleSubmit} className="contribution-form">
                    <label>Membre<select value={form.membreId} onChange={(e) => setForm({ ...form, membreId: e.target.value })}>{membres.map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}</select></label>
                    <label>Montant (FCFA)<input type="number" min="1" max="5000000" step="1" required placeholder="Ex. 5000" value={form.montant} onChange={(e) => setForm({ ...form, montant: e.target.value })} /></label>
                    <label>Référence du reçu<input required placeholder="REC-2026-004" value={form.referenceRecu} onChange={(e) => setForm({ ...form, referenceRecu: e.target.value })} /></label>
                    <label>Type de cotisation<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Épargne régulière</option><option>Épargne volontaire</option><option>Autre cotisation</option></select></label>
                    <button className="primary-button" type="submit"><Plus size={17} /> Enregistrer la cotisation</button>
                  </form>
                </section>}
                <section className="panel recent-panel">
                  <div className="panel-heading"><div><span className="eyebrow">DERNIERS MOUVEMENTS</span><h3>{user.role === 'MEMBRE' ? 'Mes cotisations' : 'Cotisations récentes'}</h3></div><button className="text-button" onClick={() => setActiveTab('history')}>Tout voir</button></div>
                  <ContributionList items={cotisations.slice(0, 5)} />
                </section>
              </div>
            </>
          )}

          {activeTab === 'history' && <section className="panel full-panel"><div className="panel-heading"><div><span className="eyebrow">SUIVI FINANCIER</span><h3>{user.role === 'MEMBRE' ? 'Mon historique personnel' : 'Toutes les cotisations'}</h3></div><span className="count-pill">{cotisations.length} opération(s)</span></div><ContributionList items={cotisations} /></section>}

          {activeTab === 'audit' && canAudit && <section className="panel full-panel"><div className="panel-heading"><div><span className="eyebrow">TRANSPARENCE</span><h3>Journal de traçabilité</h3></div><span className="count-pill">{audit.length} événement(s)</span></div>
            <div className="table-wrap"><table><thead><tr><th>Action</th><th>Enregistrée par</th><th>Membre concernée</th><th>Montant</th><th>Référence</th><th>Date</th></tr></thead><tbody>{audit.map((a) => <tr key={a.id}><td><span className="status-dot">●</span> Cotisation</td><td>{a.acteurNom}</td><td>{a.membreNom}</td><td className="amount">{money(a.montant)}</td><td><code>{a.referenceRecu}</code></td><td>{date(a.createdAt)}</td></tr>)}</tbody></table>{audit.length === 0 && <p className="empty">Aucune opération auditée.</p>}</div>
          </section>}
        </>}
        <footer>Femmes Espoir <span>•</span> Caisse sociale — Sprint 1 MVP</footer>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, note }) {
  return <article className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="stat-label">{label}</span></div><strong>{value}</strong><small>{note}</small></article>;
}

function ContributionList({ items }) {
  if (!items.length) return <p className="empty">Aucune cotisation à afficher.</p>;
  return <div className="contribution-list">{items.map((item) => <div className="contribution-row" key={item.id}><div className="contribution-symbol"><ReceiptText size={18} /></div><div className="contribution-info"><b>{item.membreNom}</b><span>{item.type} · {item.referenceRecu}</span><small>{date(item.createdAt)}</small></div><strong>{money(item.montant)}</strong></div>)}</div>;
}
