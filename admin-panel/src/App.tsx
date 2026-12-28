import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { AdminApiClient } from './api';
import type { AdminUser, AppSettings, AuditLog, LicenseKey, OverviewStats } from './types';

type Tab = 'overview' | 'keys' | 'users' | 'settings' | 'audit';

const DEFAULT_API_URL = import.meta.env.VITE_API_URL || 'https://swasthya-guide-api-ziog.onrender.com';

export function App() {
  const [apiUrl, setApiUrl] = useState(() => {
    const saved = localStorage.getItem('sg_admin_api');
    if (!saved || saved.includes('localhost:4000') || saved === 'https://swasthya-guide-api.onrender.com') {
      return DEFAULT_API_URL;
    }
    return saved;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('sg_admin_token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [serverHealth, setServerHealth] = useState<{ status: string; geminiConfigured: boolean } | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [tab, setTab] = useState<Tab>('overview');

  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [keys, setKeys] = useState<LicenseKey[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Key generator state
  const [plan, setPlan] = useState<'30d' | '365d' | 'lifetime'>('365d');
  const [count, setCount] = useState(1);
  const [maxDevices, setMaxDevices] = useState(1);
  const [priceInr, setPriceInr] = useState(499);
  const [paymentRef, setPaymentRef] = useState('');
  const [note, setNote] = useState('');

  const api = useMemo(() => new AdminApiClient(apiUrl, token), [apiUrl, token]);

  useEffect(() => {
    let active = true;
    const check = async () => {
      setCheckingHealth(true);
      try {
        const res = await fetch(`${apiUrl.replace(/\/+$/, '')}/api/health`);
        if (!res.ok) throw new Error('offline');
        const data = (await res.json()) as { status: string; geminiConfigured: boolean };
        if (active) setServerHealth(data);
      } catch {
        if (active) setServerHealth(null);
      } finally {
        if (active) setCheckingHealth(false);
      }
    };
    check();
    return () => {
      active = false;
    };
  }, [apiUrl]);

  const loadAll = useCallback(async () => {
    if (!token) return;
    try {
      const [ov, usr, ky, st, au] = await Promise.all([
        api.request<OverviewStats>('/api/admin/overview'),
        api.request<{ users: AdminUser[] }>('/api/admin/users'),
        api.request<{ keys: LicenseKey[] }>('/api/admin/keys'),
        api.request<{ settings: AppSettings }>('/api/admin/settings'),
        api.request<{ logs: AuditLog[] }>('/api/admin/audit-logs'),
      ]);
      setOverview(ov);
      setUsers(usr.users);
      setKeys(ky.keys);
      setSettings(st.settings);
      setAuditLogs(au.logs);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin data');
    }
  }, [api, token]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const cleanUrl = apiUrl.trim().replace(/\/+$/, '');
      localStorage.setItem('sg_admin_api', cleanUrl);
      const client = new AdminApiClient(cleanUrl);
      const res = await client.request<{ token: string; user: { role: string } }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password: password.trim(), deviceId: 'admin-web-console' }),
      });
      if (res.user.role !== 'admin') {
        throw new Error('This account does not have owner/admin privileges.');
      }
      localStorage.setItem('sg_admin_token', res.token);
      setToken(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  }

  function logout() {
    localStorage.removeItem('sg_admin_token');
    setToken(null);
    setPassword('');
  }

  async function handleGenerateKeys(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await api.request<{ keys: LicenseKey[] }>('/api/admin/keys', {
        method: 'POST',
        body: JSON.stringify({ plan, count, maxDevices, priceInr, paymentRef, note }),
      });
      setNotice(`Generated ${res.keys.length} key(s): ${res.keys.map((k) => k.code).join(', ')}`);
      setPaymentRef('');
      setNote('');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Key generation failed');
    }
  }

  async function revokeKey(id: string) {
    await api.request(`/api/admin/keys/${id}/revoke`, { method: 'POST' });
    setNotice('License key revoked and user entitlement updated.');
    await loadAll();
  }

  async function resetDevices(id: string) {
    await api.request(`/api/admin/keys/${id}/reset-devices`, { method: 'POST' });
    setNotice('Bound devices cleared.');
    await loadAll();
  }

  async function extendTrial(id: string, days = 7) {
    await api.request(`/api/admin/users/${id}/extend-trial`, {
      method: 'POST',
      body: JSON.stringify({ days }),
    });
    setNotice(`Extended trial by +${days} days.`);
    await loadAll();
  }

  async function toggleBlock(user: AdminUser) {
    await api.request(`/api/admin/users/${user.id}/block`, {
      method: 'POST',
      body: JSON.stringify({ blocked: !user.blocked }),
    });
    setNotice(`${user.email} is now ${!user.blocked ? 'blocked' : 'unblocked'}.`);
    await loadAll();
  }

  async function saveSettings() {
    if (!settings) return;
    await api.request('/api/admin/settings', {
      method: 'PATCH',
      body: JSON.stringify(settings),
    });
    setNotice('Global app controls saved and synced.');
    await loadAll();
  }

  if (!token) {
    return (
      <div className="login-wrap">
        <form className="card login-card" onSubmit={handleLogin}>
          <div className="brand" style={{ marginBottom: 14 }}>
            <div className="brand-dot">S</div>
            <div>
              <div>SwasthyaGuide Admin</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500 }}>
                Owner Control Console • Live
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className={`badge ${serverHealth ? 'badge-ok' : checkingHealth ? 'badge-warn' : 'badge-err'}`}>
              {serverHealth ? '● API Online' : checkingHealth ? '● Checking API...' : '● API Unreachable'}
            </span>
            {serverHealth && (
              <span className={`badge ${serverHealth.geminiConfigured ? 'badge-ok' : 'badge-warn'}`}>
                {serverHealth.geminiConfigured ? 'Gemini AI Ready' : 'Gemini Key Not Set'}
              </span>
            )}
          </div>

          <div className="field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>Backend API URL</label>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '2px 8px', fontSize: '0.72rem' }}
                onClick={() => {
                  setApiUrl(DEFAULT_API_URL);
                  localStorage.setItem('sg_admin_api', DEFAULT_API_URL);
                }}
              >
                Reset URL
              </button>
            </div>
            <input value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} required />
          </div>
          <div className="field">
            <label>Owner Email</label>
            <input
              type="email"
              placeholder="ADMIN_EMAIL set in Render"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>Password</label>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '2px 8px', fontSize: '0.72rem' }}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="ADMIN_PASSWORD set in Render"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="error-text">{error}</p>}
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} type="submit">
            Sign In as Owner
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand" style={{ marginBottom: 16 }}>
          <div className="brand-dot">S</div>
          <span>SwasthyaGuide</span>
        </div>
        {(
          [
            ['overview', 'Overview'],
            ['keys', 'License Keys'],
            ['users', 'Users & Trials'],
            ['settings', 'App Controls'],
            ['audit', 'Audit Log'],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            className={`nav-btn ${tab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
        <div style={{ marginTop: 'auto' }}>
          <button className="btn btn-ghost" style={{ width: '100%' }} onClick={logout}>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="main">
        <div className="header">
          <div>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>
              {tab === 'overview' && 'Owner Dashboard'}
              {tab === 'keys' && 'Manual Payment & License Keys'}
              {tab === 'users' && 'Users & 7-Day Trial Control'}
              {tab === 'settings' && 'Global Controls & Announcements'}
              {tab === 'audit' && 'Security Audit Trail'}
            </h1>
            <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Connected to {apiUrl}</div>
          </div>
          <button className="btn btn-ghost" onClick={loadAll}>Refresh</button>
        </div>

        {error && <div className="card" style={{ borderColor: 'rgba(248,113,113,0.5)', marginBottom: 14 }}><span className="error-text">{error}</span></div>}
        {notice && (
          <div className="card" style={{ borderColor: 'rgba(45,212,191,0.5)', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{notice}</span>
            <button className="btn btn-ghost" onClick={() => setNotice('')}>Dismiss</button>
          </div>
        )}

        {tab === 'overview' && overview && (
          <>
            <div className="kpi-grid">
              <div className="kpi"><div className="kpi-label">Total Users</div><div className="kpi-val">{overview.totalUsers}</div></div>
              <div className="kpi"><div className="kpi-label">Active 7d Trials</div><div className="kpi-val">{overview.activeTrials}</div></div>
              <div className="kpi"><div className="kpi-label">Pro Users</div><div className="kpi-val">{overview.proUsers}</div></div>
              <div className="kpi"><div className="kpi-label">Revenue (INR)</div><div className="kpi-val">₹{overview.revenueInr}</div></div>
              <div className="kpi"><div className="kpi-label">Keys Available</div><div className="kpi-val">{overview.keysActive}</div></div>
              <div className="kpi"><div className="kpi-label">Keys Redeemed</div><div className="kpi-val">{overview.keysRedeemed}</div></div>
              <div className="kpi"><div className="kpi-label">AI Calls Today</div><div className="kpi-val">{overview.aiCallsToday}</div></div>
              <div className="kpi"><div className="kpi-label">Health Logs</div><div className="kpi-val">{overview.totalHealthLogs}</div></div>
            </div>
            {overview.gemini && (
              <div className="card" style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    Google Gemini AI Status:{' '}
                    <span className={`badge ${overview.gemini.configured && !overview.gemini.lastError ? 'badge-ok' : 'badge-warn'}`}>
                      {overview.gemini.configured
                        ? overview.gemini.lastError
                          ? 'Configured (Check Error)'
                          : 'Connected & Ready'
                        : 'API Key Missing'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                    Model: <span className="mono">{overview.gemini.model}</span>
                    {!overview.gemini.configured && ' — Add GEMINI_API_KEY in Render → swasthya-guide-api-ziog → Environment to enable live AI answers.'}
                    {overview.gemini.lastError && ` — Last error: ${overview.gemini.lastError}`}
                  </div>
                </div>
                <button
                  className="btn btn-ghost"
                  onClick={async () => {
                    setNotice('Testing Gemini AI connection...');
                    try {
                      const r = await api.request<{ ok: boolean; model: string; latencyMs: number; error: string | null }>(
                        '/api/admin/test-gemini',
                        { method: 'POST' },
                      );
                      setNotice(
                        r.ok
                          ? `Gemini AI OK ✓ (${r.model} in ${r.latencyMs}ms)`
                          : `Gemini test failed: ${r.error ?? 'Unknown error'}`,
                      );
                      await loadAll();
                    } catch (err) {
                      setError(err instanceof Error ? err.message : 'Gemini test failed');
                    }
                  }}
                >
                  Test AI
                </button>
              </div>
            )}
            {overview.storage && (
              <div className="card" style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    Database Storage:{' '}
                    <span className={`badge ${overview.storage.mode === 'postgres' && overview.storage.connected ? 'badge-ok' : 'badge-warn'}`}>
                      {overview.storage.mode === 'postgres'
                        ? overview.storage.connected
                          ? 'PostgreSQL Persistent ✓'
                          : 'PostgreSQL Error'
                        : 'Local JSON (Temporary on Render Free)'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                    {overview.storage.mode === 'postgres' && overview.storage.connected
                      ? 'Customer accounts, 7-day trials, health logs, and paid license keys are permanently saved.'
                      : 'Add DATABASE_URL from Neon (free forever Postgres) in Render → Environment so data never resets on restart.'}
                    {overview.storage.lastError && ` — Last error: ${overview.storage.lastError}`}
                  </div>
                </div>
              </div>
            )}
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Manual Payment → Key Unlock Workflow (v1)</h3>
              <ol style={{ color: 'var(--muted)', lineHeight: 1.8 }}>
                <li>User installs APK and enjoys a server-verified 7-day trial.</li>
                <li>After manual payment (UPI / bank transfer), open <strong>License Keys</strong> and generate a key with the payment reference.</li>
                <li>Send the key (e.g. <span className="mono">HLTH-XXXX-XXXX-XXXX</span>) to the buyer to unlock Pro inside the app.</li>
                <li>Use <strong>Reset Devices</strong> if they change phones, or <strong>Revoke</strong> to disable access anytime.</li>
              </ol>
            </div>
          </>
        )}

        {tab === 'keys' && (
          <>
            <form className="card" style={{ marginBottom: 18 }} onSubmit={handleGenerateKeys}>
              <h3 style={{ marginTop: 0 }}>Generate New License Keys</h3>
              <div className="form-grid">
                <div className="field">
                  <label>Plan</label>
                  <select value={plan} onChange={(e) => setPlan(e.target.value as '30d' | '365d' | 'lifetime')}>
                    <option value="30d">30 Days</option>
                    <option value="365d">1 Year (365d)</option>
                    <option value="lifetime">Lifetime</option>
                  </select>
                </div>
                <div className="field">
                  <label>Quantity (1–25)</label>
                  <input type="number" min={1} max={25} value={count} onChange={(e) => setCount(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>Max Devices</label>
                  <input type="number" min={1} max={5} value={maxDevices} onChange={(e) => setMaxDevices(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>Price (INR ₹)</label>
                  <input type="number" min={0} value={priceInr} onChange={(e) => setPriceInr(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>UPI / Payment Ref</label>
                  <input placeholder="UPI-123456789" value={paymentRef} onChange={(e) => setPaymentRef(e.target.value)} />
                </div>
                <div className="field">
                  <label>Buyer Note</label>
                  <input placeholder="Name / WhatsApp" value={note} onChange={(e) => setNote(e.target.value)} />
                </div>
                <button className="btn btn-primary" type="submit" style={{ marginBottom: 12 }}>
                  Generate Key(s)
                </button>
              </div>
            </form>

            <div className="card">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Price</th>
                    <th>Payment / Note</th>
                    <th>Redeemed By</th>
                    <th>Devices</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {keys.map((k) => (
                    <tr key={k.id}>
                      <td className="mono">{k.code}</td>
                      <td>{k.plan}</td>
                      <td>
                        <span className={`badge ${k.status === 'active' ? 'badge-ok' : k.status === 'redeemed' ? 'badge-warn' : 'badge-err'}`}>
                          {k.status}
                        </span>
                      </td>
                      <td>₹{k.priceInr}</td>
                      <td>{k.paymentRef || '-'} {k.note ? `• ${k.note}` : ''}</td>
                      <td>{k.redeemedByEmail || '-'}</td>
                      <td>{k.boundDeviceIds.length}/{k.maxDevices}</td>
                      <td>
                        <div className="actions">
                          <button className="btn btn-ghost" onClick={() => { navigator.clipboard.writeText(k.code); setNotice(`Copied ${k.code}`); }}>Copy</button>
                          <button className="btn btn-ghost" onClick={() => resetDevices(k.id)}>Reset Dev</button>
                          {k.status !== 'revoked' && <button className="btn btn-danger" onClick={() => revokeKey(k.id)}>Revoke</button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {keys.length === 0 && (
                    <tr><td colSpan={8} style={{ color: 'var(--muted)' }}>No license keys generated yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'users' && (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Lang</th>
                  <th>Tier</th>
                  <th>Days Left</th>
                  <th>AI Today</th>
                  <th>Devices</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{u.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{u.email}</div>
                    </td>
                    <td>{u.preferredLanguage.toUpperCase()}</td>
                    <td>
                      <span className={`badge ${u.blocked ? 'badge-err' : u.entitlement.tier === 'owner' || u.entitlement.tier === 'pro' ? 'badge-ok' : u.entitlement.tier === 'trial' ? 'badge-warn' : 'badge-err'}`}>
                        {u.blocked ? 'blocked' : u.entitlement.tier}
                      </span>
                    </td>
                    <td>{u.entitlement.isLifetimePro ? '∞' : u.entitlement.daysRemaining}</td>
                    <td>{u.entitlement.aiUsedToday}/{u.entitlement.tier === 'owner' ? '∞' : u.entitlement.aiDailyLimit}</td>
                    <td>{u.activeDeviceIds.length}</td>
                    <td>
                      {u.role !== 'admin' && (
                        <div className="actions">
                          <button className="btn btn-ghost" onClick={() => extendTrial(u.id, 7)}>+7d Trial</button>
                          <button className="btn btn-danger" onClick={() => toggleBlock(u)}>
                            {u.blocked ? 'Unblock' : 'Block'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'settings' && settings && (
          <div className="card">
            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div className="field">
                <label>Default Trial Days</label>
                <input type="number" min={1} max={60} value={settings.trialDays} onChange={(e) => setSettings({ ...settings, trialDays: Number(e.target.value) })} />
              </div>
              <div className="field">
                <label>Trial Daily AI Limit</label>
                <input type="number" min={1} max={200} value={settings.trialDailyAiLimit} onChange={(e) => setSettings({ ...settings, trialDailyAiLimit: Number(e.target.value) })} />
              </div>
              <div className="field">
                <label>Pro Daily AI Limit</label>
                <input type="number" min={1} max={2000} value={settings.proDailyAiLimit} onChange={(e) => setSettings({ ...settings, proDailyAiLimit: Number(e.target.value) })} />
              </div>
              <div className="field">
                <label>Support Contact</label>
                <input value={settings.supportContact} onChange={(e) => setSettings({ ...settings, supportContact: e.target.value })} />
              </div>
            </div>

            <div className="actions" style={{ marginBottom: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" checked={settings.announcementEnabled} onChange={(e) => setSettings({ ...settings, announcementEnabled: e.target.checked })} />
                Show Announcement Banner
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" checked={settings.enableDeepModeForTrial} onChange={(e) => setSettings({ ...settings, enableDeepModeForTrial: e.target.checked })} />
                Allow Deep Clinical AI Mode on Trial
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} />
                Maintenance Mode
              </label>
            </div>

            <div className="field">
              <label>Announcement (English)</label>
              <textarea rows={2} value={settings.announcement.en} onChange={(e) => setSettings({ ...settings, announcement: { ...settings.announcement, en: e.target.value } })} />
            </div>
            <div className="field">
              <label>Announcement (Hindi / हिन्दी)</label>
              <textarea rows={2} value={settings.announcement.hi} onChange={(e) => setSettings({ ...settings, announcement: { ...settings.announcement, hi: e.target.value } })} />
            </div>
            <div className="field">
              <label>Announcement (Gujarati / ગુજરાતી)</label>
              <textarea rows={2} value={settings.announcement.gu} onChange={(e) => setSettings({ ...settings, announcement: { ...settings.announcement, gu: e.target.value } })} />
            </div>

            <button className="btn btn-primary" onClick={saveSettings}>Save Global Controls</button>
          </div>
        )}

        {tab === 'audit' && (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Actor</th>
                  <th>Action</th>
                  <th>Target</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((l) => (
                  <tr key={l.id}>
                    <td>{new Date(l.createdAt).toLocaleString()}</td>
                    <td>{l.actorEmail}</td>
                    <td className="mono">{l.action}</td>
                    <td>{l.target}</td>
                    <td style={{ color: 'var(--muted)' }}>{l.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
