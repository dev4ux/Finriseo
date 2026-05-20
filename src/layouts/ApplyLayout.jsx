import { Outlet, useLocation } from 'react-router-dom';
import { CheckCircle, Sparkles, ShieldCheck, FileText, Zap, IndianRupee } from 'lucide-react';
import './ApplyLayout.css';

const STEPS = [
  { path: '/apply', label: 'Basic Info' },
  { path: '/apply/employment', label: 'Employment' },
  { path: '/apply/verification', label: 'Verification' },
  { path: '/apply/offers', label: 'Offers' },
  { path: '/apply/success', label: 'Done' },
];

function ApplyProgress() {
  const { pathname } = useLocation();
  const currentIndex = STEPS.findIndex((s) => s.path === pathname);

  return (
    <div className="apply-layout__progress">
      {STEPS.map((step, i) => {
        const isComplete = i < currentIndex;
        const isActive = i === currentIndex;
        return (
          <div
            key={step.path}
            className={`apply-step ${isActive ? 'apply-step--active' : ''} ${isComplete ? 'apply-step--complete' : ''}`}
          >
            <div className="apply-step__circle">
              {isComplete ? <CheckCircle size={18} /> : <span>{i + 1}</span>}
            </div>
            {i < STEPS.length - 1 && <div className="apply-step__line" />}
          </div>
        );
      })}
    </div>
  );
}

function ApplyLayout() {
  const { pathname } = useLocation();

  return (
      <div className="apply-layout-split">
        {/* Left Side: Value Props & Brand */}
        <div className="apply-layout__left">
          <div className="apply-left__content" style={{ width: '100%', maxWidth: '540px' }}>
            <h1 className="apply-left__title" style={{ fontSize: '3.5rem', color: 'var(--white)', marginBottom: 'var(--sp-6)' }}>Instant loans<br />upto <span style={{ color: 'var(--emerald-400)' }}>₹5,00,000</span></h1>
            
            <div className="apply-rbi-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--white)', marginBottom: '40px', fontWeight: '600' }}>
              <ShieldCheck size={20} className="text-emerald-400" /> RBI Registered NBFC
            </div>

            <div className="apply-features" style={{ background: 'rgba(255,255,255,0.05)', padding: '32px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <ul className="apply-features-grid" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', color: 'var(--white)' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> 10 mins approval</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> Options for extension</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> Timely rewards</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> Direct bank transfer</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> Flexible repayment</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '1rem', fontWeight: '500' }}><CheckCircle size={20} color="var(--emerald-400)" /> Minimal documentation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Side: Form Flow */}
        <div className="apply-layout__right">
          <div className="apply-right__inner">
            {pathname !== '/apply' && pathname !== '/apply/' && <ApplyProgress />}
            <div className="apply-right__form-container">
              <Outlet />
            </div>

            <div className="apply-trust-badges">
              <div className="apply-trust-badge">
                <ShieldCheck size={24} className="apply-trust-icon" />
                <span className="apply-trust-title">100%</span>
                <span className="apply-trust-desc">Data Secure</span>
              </div>
              <div className="apply-trust-badge">
                <FileText size={24} className="apply-trust-icon" />
                <span className="apply-trust-title">Zero</span>
                <span className="apply-trust-desc">Paperwork</span>
              </div>
              <div className="apply-trust-badge">
                <Zap size={24} className="apply-trust-icon" />
                <span className="apply-trust-title">Zero</span>
                <span className="apply-trust-desc">Hidden Charges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default ApplyLayout;
