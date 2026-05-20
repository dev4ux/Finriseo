import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApplicationContext } from '../context/ApplicationContext';
import { COMPANY } from '../config/company';
import './Hero.css';

// Importing logos
import compareLendersIcon from '../assets/compareLenders.svg';
import eligibilityIcon from '../assets/Eligibility.svg';
import processIcon from '../assets/Process.svg';
import zeroPaperworkIcon from '../assets/zeroPaperwork.svg';

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit mobile'),
});

const APPROVAL_TEXTS = [
  "get approved.",        // English
  "मंज़ूर होते हैं।",         // Hindi
  "ਪਾਸ ਹੁੰਦੇ ਨੇ।",            // Punjabi
  "मंजूर होतात.",          // Marathi
  "મંજૂર થાય છે.",           // Gujarati
  "ఆమోదించబడతాయి.",    // Telugu
  "அனுமதிக்கப்படும்."      // Tamil
];

function Hero() {
  const navigate = useNavigate();
  const { data, updateData } = useApplicationContext();
  const [textIndex, setTextIndex] = useState(0);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: data.fullName || '',
      mobile: data.mobile || '',
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % APPROVAL_TEXTS.length);
    }, 2500); // Change text every 2.5 seconds
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking for interactive background
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const onSubmit = (values) => {
    updateData(values);
    navigate('/apply', { state: values });
  };

  return (
    <section className="hero" id="hero" onMouseMove={handleMouseMove}>
      {/* Interactive Background */}
      <div className="hero__grid-bg"></div>
      <motion.div
        className="hero__mouse-glow"
        style={{ x: smoothX, y: smoothY }}
      />
      <div className="hero__shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.1 }
            }
          }}
        >
          <motion.h1
            className="hero__title"
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 25, stiffness: 100 } }
            }}
          >
            Loans that actually<br />
            <span className="hero__title--rotator">
              <AnimatePresence mode="wait">
                <motion.span
                  key={textIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="hero__title--accent"
                >
                  {APPROVAL_TEXTS[textIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 25, stiffness: 100 } }
            }}
          >
            We compare offers from verified RBI-registered NBFCs to find you the
            lowest rates. 100% digital. Approval in minutes. Funds same day.
          </motion.p>
        </motion.div>

        <motion.div
          className="hero__form-wrap" id="hero-form"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, type: 'spring', damping: 25 }}
        >
          <form className="hero__form" onSubmit={handleSubmit(onSubmit)} id="lead-form" noValidate>

            <h2 className="hero__form-title">Check Your Eligibility</h2>
            <p className="hero__form-desc">Get personalized loan offers in 2 minutes</p>

            <div className="form-group hero-mobile-hide">
              <label htmlFor="lead-name" className="form-label">Full Name</label>
              <input
                {...register('fullName')}
                id="lead-name"
                className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                placeholder="Enter your full name"
                autoComplete="name"
              />
              {errors.fullName && <span className="form-error" role="alert">{errors.fullName.message}</span>}
            </div>

            <div className="form-group" style={{ marginBottom: 'var(--sp-2)' }}>
              <label htmlFor="lead-mobile" className="form-label">Mobile Number</label>
              <input
                {...register('mobile')}
                id="lead-mobile"
                type="tel"
                className={`form-input ${errors.mobile ? 'form-input--error' : ''}`}
                placeholder="10-digit mobile number"
                maxLength={10}
                autoComplete="tel"
              />
              {errors.mobile && <span className="form-error" role="alert">{errors.mobile.message}</span>}
            </div>

            <button type="submit" className="btn btn--cta btn--lg btn--full" id="lead-submit">
              <ShieldCheck size={18} /> Check My Eligibility
            </button>

            <p className="hero__form-safe">
              <ShieldCheck size={13} /> Your information is 100% safe. We never share your data.
            </p>
          </form>
        </motion.div>

        {/* Badges — separate grid child for mobile reordering */}
        <motion.div
          className="hero__badges"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, type: 'spring', damping: 25 }}
        >
          <div className="hero__badge-item">
            <div className="hero__badge-icon-wrap">
              <img src={compareLendersIcon} alt="Compare Lenders" className="hero__badge-icon-img" />
            </div>
            <div className="hero__badge-text">
              <span className="hero__badge-title">Compare Lenders</span>
              <span className="hero__badge-desc">Find suitable offers from verified banks & NBFCs</span>
            </div>
          </div>
          <div className="hero__badge-item">
            <div className="hero__badge-icon-wrap">
              <img src={eligibilityIcon} alt="Check Eligibility" className="hero__badge-icon-img" />
            </div>
            <div className="hero__badge-text">
              <span className="hero__badge-title">Check Eligibility</span>
              <span className="hero__badge-desc">Know your chances before applying</span>
            </div>
          </div>
          <div className="hero__badge-item">
            <div className="hero__badge-icon-wrap">
              <img src={processIcon} alt="Digital Journey" className="hero__badge-icon-img" />
            </div>
            <div className="hero__badge-text">
              <span className="hero__badge-title">Simple Digital Journey</span>
              <span className="hero__badge-desc">Clear steps, fast process, no unnecessary hassle</span>
            </div>
          </div>
          <div className="hero__badge-item">
            <div className="hero__badge-icon-wrap">
              <img src={zeroPaperworkIcon} alt="Zero Paperwork" className="hero__badge-icon-img" />
            </div>
            <div className="hero__badge-text">
              <span className="hero__badge-title">Zero Paperwork</span>
              <span className="hero__badge-desc">100% digital process with quick online verification</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
