import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApplicationContext } from '../../context/ApplicationContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import './ApplyFlow.css';

const mobileSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
});

const otpSchema = z.object({
  otp: z.string().length(4, 'Enter a valid 4-digit OTP'),
});

const carouselSlides = [
  { image: '/step1.png', badge: 'Minimal Documentation', icon: '📄' },
  { image: '/step2.png', badge: 'Instant Loan', icon: '⚡' },
  { image: '/step-funded.webp', badge: 'Fast Disbursement', icon: '💸' }
];

function ApplyBasicInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data, updateData } = useApplicationContext();
  const [activeSlide, setActiveSlide] = useState(0);

  const heroData = location.state || {};
  const initialMobile = data.mobile || heroData.mobile || '';

  const [step, setStep] = useState(initialMobile ? 'otp' : 'mobile');
  const [currentMobile, setCurrentMobile] = useState(initialMobile);

  const { register: registerMobile, handleSubmit: handleMobileSubmit, formState: { errors: mobileErrors } } = useForm({
    resolver: zodResolver(mobileSchema),
    defaultValues: { mobile: initialMobile },
  });

  const { register: registerOtp, handleSubmit: handleOtpSubmit, formState: { errors: otpErrors } } = useForm({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 3000);
    return () => clearInterval(slideInterval);
  }, []);

  const onMobileSubmit = (values) => {
    setCurrentMobile(values.mobile);
    setStep('otp');
  };

  const onOtpSubmit = (values) => {
    // In a real app, you would verify the OTP here.
    updateData({
      mobile: currentMobile,
      ...(heroData.loanAmount ? { loanAmount: heroData.loanAmount } : {}),
      ...(heroData.fullName ? { fullName: heroData.fullName } : {}),
    });
    // Move to next step
    navigate('/apply/employment');
  };

  return (
    <div className="apply-form apply-form--mpokket" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Carousel */}
      <div style={{ position: 'relative', background: 'var(--white)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '24px' }}>
        <div style={{ position: 'relative', width: '260px', height: '320px', overflow: 'hidden', borderRadius: '24px', background: 'var(--green-50)' }}>
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeSlide}
              src={carouselSlides[activeSlide].image} 
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              alt="Loan Step"
            />
          </AnimatePresence>
          <motion.div 
            key={`badge-${activeSlide}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, type: 'spring' }}
            style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: '700', color: 'var(--emerald-700)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
          >
             <span>{carouselSlides[activeSlide].icon}</span> 
             {carouselSlides[activeSlide].badge}
          </motion.div>
        </div>
        <div style={{ display: 'flex', gap: '8px', padding: '16px 0', height: '40px', alignItems: 'center' }}>
          {carouselSlides.map((_, i) => (
            <span key={i} style={{ width: i === activeSlide ? '16px' : '6px', height: '6px', borderRadius: '4px', background: i === activeSlide ? 'var(--emerald-500)' : 'var(--gray-300)', transition: 'all 0.3s ease' }} />
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 24px 32px', background: 'var(--white)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {step === 'mobile' ? (
          <form onSubmit={handleMobileSubmit(onMobileSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label htmlFor="apply-mobile" style={{ display: 'block', fontSize: '13px', color: 'var(--gray-600)', marginBottom: '8px', fontWeight: '500' }}>Mobile Number</label>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--gray-300)', borderRadius: '12px', padding: '0 16px', height: '52px', background: 'var(--white)' }}>
                <span style={{ color: 'var(--gray-500)', borderRight: '1px solid var(--gray-200)', paddingRight: '12px', marginRight: '12px', fontWeight: '600' }}>+91</span>
                <input
                  {...registerMobile('mobile')}
                  id="apply-mobile"
                  type="tel"
                  className={mobileErrors.mobile ? 'form-input--error' : ''}
                  placeholder="Enter mobile number"
                  maxLength={10}
                  autoComplete="tel"
                  style={{ border: 'none', padding: 0, boxShadow: 'none', background: 'transparent', width: '100%', fontSize: '16px', fontWeight: '500', height: '100%', outline: 'none', color: 'var(--gray-900)' }}
                />
              </div>
              {mobileErrors.mobile && <span className="form-error" role="alert" style={{ display: 'block', marginTop: '6px', fontSize: '12px', color: 'var(--red-500)' }}>{mobileErrors.mobile.message}</span>}
            </div>

            {/* This pushes the checkbox and button to the bottom only on mobile screens */}
            <div className="apply-mobile-spacer"></div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '24px' }}>
              <input type="checkbox" required defaultChecked style={{ marginTop: '4px', accentColor: 'var(--emerald-600)', width: '18px', height: '18px', flexShrink: 0, cursor: 'pointer' }} />
              <span style={{ fontSize: '11px', color: 'var(--gray-600)', lineHeight: '1.5' }}>
                I agree to the <a href="#" style={{ color: 'var(--emerald-700)', fontWeight: '600', textDecoration: 'none' }}>Privacy Policy</a> and <a href="#" style={{ color: 'var(--emerald-700)', fontWeight: '600', textDecoration: 'none' }}>T&C</a> and to receive communication via WhatsApp, RCS & SMS.
                <br/>I declare that I am not a PEP and I have no relation with the Directors of the company.
              </span>
            </div>

            <button type="submit" className="btn btn--cta btn--full" style={{ height: '54px', borderRadius: '12px', fontSize: '16px', fontWeight: '700' }}>
              Get OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit(onOtpSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ marginBottom: '24px' }}>
              <button type="button" onClick={() => setStep('mobile')} style={{ background: 'none', border: 'none', padding: 0, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gray-500)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginBottom: '16px' }}>
                <ArrowLeft size={14} /> Change Number
              </button>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '8px' }}>Enter OTP</h3>
              <p style={{ fontSize: '13px', color: 'var(--gray-600)' }}>
                We've sent a 4-digit code to <span style={{ fontWeight: '700', color: 'var(--gray-900)' }}>+91 {currentMobile}</span>
              </p>
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <input
                {...registerOtp('otp')}
                type="text"
                maxLength={4}
                placeholder="• • • •"
                style={{ width: '100%', height: '56px', fontSize: '24px', letterSpacing: '16px', textAlign: 'center', border: '1px solid var(--gray-300)', borderRadius: '12px', background: 'var(--gray-50)', outline: 'none', color: 'var(--gray-900)', fontWeight: '700' }}
                className={otpErrors.otp ? 'form-input--error' : ''}
                autoComplete="one-time-code"
              />
              {otpErrors.otp && <span className="form-error" role="alert" style={{ display: 'block', marginTop: '6px', fontSize: '12px', color: 'var(--red-500)', textAlign: 'center' }}>{otpErrors.otp.message}</span>}
            </div>

            <div className="apply-mobile-spacer"></div>

            <p style={{ fontSize: '13px', color: 'var(--gray-500)', textAlign: 'center', marginBottom: '24px' }}>
              Didn't receive code? <button type="button" style={{ color: 'var(--emerald-600)', background: 'none', border: 'none', fontWeight: '700', cursor: 'pointer', padding: 0 }}>Resend in 30s</button>
            </p>

            <button type="submit" className="btn btn--cta btn--full" style={{ height: '54px', borderRadius: '12px', fontSize: '16px', fontWeight: '700' }}>
              Verify & Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ApplyBasicInfo;
