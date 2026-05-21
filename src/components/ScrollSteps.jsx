import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, animate } from 'framer-motion';
import { CheckCircle, Smartphone, ShieldCheck } from 'lucide-react';
import './ScrollSteps.css';

/* ── Helper: Animated Number ── */
function AnimatedNumber({ value, active, format = Math.round, duration = 1.5 }) {
  const formatRef = useRef(format);
  formatRef.current = format;
  const [display, setDisplay] = useState(formatRef.current(0));

  useEffect(() => {
    if (active) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate(v) {
          setDisplay(formatRef.current(v));
        }
      });
      return () => controls.stop();
    } else {
      setDisplay(formatRef.current(0));
    }
  }, [active, value, duration]);

  return <>{display}</>;
}

const stepsData = [
  {
    label: 'Register',
    title: 'Register & Fill Basic Details',
    desc: 'Sign up with your mobile number and enter your employment and income details to check eligible loan offers.',
    image: '/step1.png',
    cards: [
      { type: 'mobile-input', position: 'top-left' },
      { type: 'slider-card', position: 'bottom-right' },
    ],
  },
  {
    label: 'Complete Profile',
    title: 'Verify PAN & Compare Loan',
    desc: 'Verify your PAN details and compare personalized loan offers from trusted lenders in one place.',
    image: '/step2.png',
    cards: [
      { type: 'pan-verify', position: 'top-left' },
      { type: 'lenders-card', position: 'bottom-right' },
    ],
  },
  {
    label: 'Get Loan',
    title: 'Get Your Loan',
    desc: 'Choose your preferred lender, complete the final process on the NBFC platform, and get your loan directly in your bank account.',
    image: '/step-funded.webp',
    cards: [
      { type: 'pink-white', title: 'Receive Money', body: 'amount', position: 'top-right' },
      { type: 'orange', title: 'Amount details', body: 'Customer ID\nCustomer Account', position: 'bottom-left' },
    ],
  },
];

/* ── Main Component ── */
function ScrollSteps() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-based step transitions
  const step1Active = useTransform(scrollYProgress, (v) => v < 0.25);
  const step2Active = useTransform(scrollYProgress, (v) => v >= 0.25 && v < 0.50);
  const step3Active = useTransform(scrollYProgress, (v) => v >= 0.50);

  // Entry animations
  const entryOpacity = useTransform(scrollYProgress, (p) => Math.min(1, p / 0.10));
  const entryY = useTransform(scrollYProgress, (p) => {
    if (p < 0.10) return 100 * (1 - p / 0.10);
    return 0;
  });

  return (
    <section className="ss" id="scroll-steps" ref={containerRef}>
      <div className="ss__sticky">
        <BgShapes progress={scrollYProgress} />

        <motion.div
          className="container ss__inner"
          style={{ opacity: entryOpacity, y: entryY }}
        >
          {/* Mobile Heading */}
          <h2 className="ss__heading ss__heading--mobile">
            Get your loan in
            <br />
            <span className="ss__heading-accent">3 simple steps</span>
          </h2>

          {/* ── LEFT SIDE ── */}
          <div className="ss__left">
            <h2 className="ss__heading ss__heading--desktop">
              Get your loan in
              <br />
              <span className="ss__heading-accent">3 simple steps</span>
            </h2>

            <div className="ss__steps-nav">
              {stepsData.map((step, i) => (
                <StepLabel key={i} step={step} isActive={[step1Active, step2Active, step3Active][i]} />
              ))}
            </div>
          </div>

          {/* ── RIGHT SIDE ── */}
          <div className="ss__right">
            <div className="ss__visual-stage">
              {stepsData.map((step, i) => (
                <StepVisual key={i} step={step} isActive={[step1Active, step2Active, step3Active][i]} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Background Shapes with Parallax ── */
function BgShapes({ progress }) {
  const y1 = useTransform(progress, [0, 1], [0, -150]);
  const y2 = useTransform(progress, [0, 1], [0, -80]);
  const rotate = useTransform(progress, [0, 1], [0, 30]);

  return (
    <div className="ss-bg-shapes" aria-hidden="true">
      <motion.div className="ss-bg-shape ss-bg-shape--1" style={{ y: y1, rotate }} />
      <motion.div className="ss-bg-shape ss-bg-shape--2" style={{ y: y2 }} />
      <motion.div className="ss-bg-shape ss-bg-shape--3" style={{ y: y1 }} />
    </div>
  );
}

/* ── Step Label (left side) ── */
function StepLabel({ step, isActive }) {
  const [active, setActive] = useState(() => isActive.get());

  useMotionValueEvent(isActive, "change", (latest) => {
    setActive(latest);
  });

  return (
    <motion.div className={`ss__step-label ${active ? 'ss__step-label--active' : 'ss__step-label--inactive'}`}>
      <h3 className="ss__step-name" style={{ fontWeight: active ? 700 : 400 }}>{step.title}</h3>
      <motion.div
        initial={false}
        animate={{ height: active ? 'auto' : 0, opacity: active ? 1 : 0 }}
        style={{ overflow: 'hidden' }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <p className="ss__step-desc">{step.desc}</p>
      </motion.div>
    </motion.div>
  );
}

/* ── Step Visual (right side) ── */
function StepVisual({ step, isActive }) {
  const [active, setActive] = useState(() => isActive.get());

  useMotionValueEvent(isActive, "change", (latest) => setActive(latest));

  return (
    <motion.div
      className="ss__visual"
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.95, y: active ? 0 : 30 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{ pointerEvents: active ? 'auto' : 'none' }}
    >
      <div className="ss__image-wrap">
        <img src={step.image} alt={step.title} className="ss__image" loading="lazy" width="400" height="500" />
      </div>
      {step.cards.map((card, j) => (
        <FloatingCard key={j} card={card} isActive={isActive} delay={j * 0.1} />
      ))}
    </motion.div>
  );
}

/* ── Floating Card ── */
function FloatingCard({ card, isActive, delay }) {
  const [active, setActive] = useState(() => isActive.get());
  const posClass = `ss-float-card--${card.position}`;

  useMotionValueEvent(isActive, "change", (latest) => setActive(latest));

  return (
    <motion.div
      className={`ss-float-card ss-float-card--${card.type} ${posClass}`}
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.75, y: active ? 0 : 15 }}
      transition={{ duration: 0.3, delay: active ? delay : 0, ease: "easeOut" }}
    >
      {card.type === 'mobile-input' && (
        <div className="ss-flex-row">
          <div className="ss-icon-box"><Smartphone size={18} /></div>
          <div className="ss-text-col">
            <span className="ss-title-light">Enter your mobile number</span>
            <span className="ss-title-bold">98765 9****</span>
          </div>
        </div>
      )}

      {card.type === 'slider-card' && (
        <div className="ss-flex-col">
          <span className="ss-title-bold ss-mb-sm">Select Loan Amount</span>
          <div className="ss-slider-wrap">
            <div className="ss-slider-bar">
              <motion.div 
                className="ss-slider-fill" 
                initial={{ width: '10%' }}
                animate={active ? { width: '100%' } : { width: '10%' }}
                transition={{ duration: 1.5, ease: "easeInOut", repeat: 2, repeatType: "reverse" }}
              />
              <motion.div 
                className="ss-slider-knob" 
                initial={{ left: '10%' }}
                animate={active ? { left: '100%' } : { left: '10%' }}
                transition={{ duration: 1.5, ease: "easeInOut", repeat: 2, repeatType: "reverse" }}
              />
            </div>
            <div className="ss-slider-labels">
              <span>10k</span>
              <span>5lac</span>
            </div>
          </div>
        </div>
      )}

      {card.type === 'pan-verify' && (
        <div className="ss-flex-row">
          <div className="ss-icon-box ss-icon-box--green"><ShieldCheck size={18} /></div>
          <div className="ss-text-col">
            <span className="ss-title-bold ss-text-green">Verify your PAN</span>
            <span className="ss-title-light ss-text-xs">Verify your PAN in just 59 seconds</span>
          </div>
        </div>
      )}

      {card.type === 'lenders-card' && (
        <div className="ss-flex-col">
          <span className="ss-title-bold ss-mb-sm">Verified Lenders</span>
          <div className="ss-lenders-logos">
            <div className="ss-lender-mock ss-lender-bajaj"><span>B</span> BAJAJ</div>
            <div className="ss-lender-mock ss-lender-tata">TATA</div>
            <div className="ss-lender-mock ss-lender-iifl">IIFL</div>
          </div>
        </div>
      )}

      {card.type !== 'mobile-input' && card.type !== 'slider-card' && card.type !== 'pan-verify' && card.type !== 'lenders-card' && (
        <>
          <div className="ss-float-card__header">
            {card.hasCheck && <CheckCircle size={16} className="ss-float-card__check" />}
            <span className="ss-float-card__title">{card.title}</span>
          </div>
          <div className="ss-float-card__body">
            {card.body === 'otp' ? (
              <div className="ss-otp-row">
                {[1, 2, 3, 4].map((n) => <div key={n} className="ss-otp-box">*</div>)}
              </div>
            ) : card.body === 'progress' ? (
              <div className="ss-progress-ring">
                <svg viewBox="0 0 80 80" className="ss-progress-svg">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="#e5e7eb" strokeWidth="6" />
                  <motion.circle
                    cx="40" cy="40" r="32" fill="none" stroke="#10b981" strokeWidth="6"
                    strokeLinecap="round" transform="rotate(-90 40 40)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: active ? 0.5 : 0 }}
                    transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
                  />
                </svg>
                <div className="ss-progress-text">
                  <span className="ss-progress-num">
                    <AnimatedNumber value={50} active={active} />
                  </span>
                  <span className="ss-progress-pct">%</span>
                </div>
              </div>
            ) : card.body === 'amount' ? (
              <div className="ss-amount-display">
                <span className="ss-amount-symbol">₹ </span>
                <span className="ss-amount-val">
                  <AnimatedNumber
                    value={10000}
                    active={active}
                    format={(v) => Math.round(v).toLocaleString('en-IN')}
                    duration={2}
                  />
                </span>
              </div>
            ) : (
              <p className="ss-float-card__text">{card.body}</p>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}

export default ScrollSteps;
