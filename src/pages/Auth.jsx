import { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { useI18n } from '../i18n';
import { Words } from '../components/ui';

const ROLES = [
  { id: 'customer', e: '🛍️', en: 'Customer', hi: 'ग्राहक', d: { en: 'Browse, order, subscribe, track and earn rewards.', hi: 'ब्राउज़, ऑर्डर, सब्सक्राइब, ट्रैक और रिवॉर्ड कमाएँ।' } },
  { id: 'seller', e: '🏪', en: 'Seller', hi: 'विक्रेता', d: { en: 'Manage listings, inventory, orders and ratings.', hi: 'लिस्टिंग, इन्वेंटरी, ऑर्डर और रेटिंग संभालें।' } },
  { id: 'farmer', e: '🧑‍🌾', en: 'Farmer', hi: 'किसान', d: { en: 'List harvests, meet buyers and monitor orders.', hi: 'फ़सल सूचीबद्ध करें, ख़रीदारों से जुड़ें।' } },
  { id: 'admin', e: '🛡️', en: 'Admin', hi: 'एडमिन', d: { en: 'Full control: users, sellers, products, orders, coupons, analytics.', hi: 'पूरा नियंत्रण: यूज़र, विक्रेता, उत्पाद, ऑर्डर, कूपन, एनालिटिक्स।' } },
];

export default function Auth() {
  const { t, lang, L } = useI18n(); const nav = useNavigate(); const [sp] = useSearchParams(); const next = sp.get('next') || '/dashboard';
  const { login, register, demoLogin, notify, user, config } = useStore(); const [role, setRole] = useState('customer'); const [mode, setMode] = useState('in');
  const [f, setF] = useState({ name: '', email: '', pass: '' }); const [err, setErr] = useState({}); const [busy, setBusy] = useState(false);
  const done = (res) => { setBusy(false); if (!res.ok) return; notify(res.user.status === 'pending' ? t('Account created — an admin must approve it before you can list products') : t('Welcome to Prakriti!')); nav(next); };
  const demo = async () => { setBusy(true); done(await demoLogin(role)); };
  const submit = async (e) => {
    e.preventDefault(); const er = {};
    if (mode === 'up' && f.name.trim().length < 2) er.name = 'Enter your name'; if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email'; if (f.pass.length < 8 || !/\d/.test(f.pass) || !/[A-Za-z]/.test(f.pass)) er.pass = 'Minimum 8 characters with a letter and a number';
    if (mode === 'up' && role === 'admin') er.email = 'Admin accounts cannot be created here';
    setErr(er); if (Object.keys(er).length) return;
    setBusy(true);
    done(mode === 'up' ? await register({ name: f.name.trim(), email: f.email, password: f.pass, role, city: 'Jalandhar' }) : await login({ email: f.email, password: f.pass, role }));
  };
  return (
    <div className="page wrap auth">
      <div className="auth-left"><p className="eyebrow">{t('Welcome')}</p><Words as="h1" className="h1" text={t('One platform. Four roles.')} /><p className="lead">{config.demo ? t('Pick a role to explore its dashboard. Use the instant demo logins — no password needed.') : t('Pick a role, then sign in or create an account.')}</p>
        <div className="role-grid">{ROLES.map((r) => (
          <motion.button key={r.id} whileHover={{ y: -4 }} className={`role ${role === r.id ? 'on' : ''}`} onClick={() => setRole(r.id)} data-cursor="hover"><span>{r.e}</span><b>{L(r)}</b><small>{r.d[lang]}</small></motion.button>))}</div>
        {config.demo && <button className="btn btn-sun" onClick={demo} disabled={busy} data-cursor="hover"><span className="btn-fill" /><span className="btn-txt">⚡ {t('Instant demo login as')} {L(ROLES.find((r) => r.id === role))}</span></button>}
        {user && <p className="muted small">{t('Signed in as')} {user.name}</p>}
      </div>
      <form className="auth-card" onSubmit={submit} noValidate>
        <div className="seg"><button type="button" className={mode === 'in' ? 'on' : ''} onClick={() => setMode('in')}>{t('Sign in')}</button><button type="button" className={mode === 'up' ? 'on' : ''} onClick={() => setMode('up')}>{t('Create account')}</button></div>
        <p className="mono">{t('Role')}: <b>{L(ROLES.find((r) => r.id === role))}</b></p>
        {mode === 'up' && <label className={err.name ? 'err' : ''}>{t('Full name')}<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Aarav Sharma" />{err.name && <em>{t(err.name)}</em>}</label>}
        <label className={err.email ? 'err' : ''}>{t('Email')}<input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@example.in" />{err.email && <em>{t(err.email)}</em>}</label>
        <label className={err.pass ? 'err' : ''}>{t('Password')}<input type="password" value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} placeholder="••••••" />{err.pass && <em>{t(err.pass)}</em>}</label>
        <button className="btn btn-dark wide" type="submit" disabled={busy} data-cursor="hover"><span className="btn-fill" /><span className="btn-txt">{mode === 'in' ? t('Sign in') : t('Create account')} →</span></button>
        <small className="muted">{config.demo ? t('Development build — demo accounts use the password Demo@1234.') : t('Your password is hashed on our servers.')}</small>
      </form>
    </div>
  );
}
