import { Link } from 'react-router-dom';
import { CreditCard, Building, GraduationCap, HeartPulse, Wallet, Home } from 'lucide-react';
import ScrollReveal, { StaggerChildren } from './ScrollReveal';
import './LoanProducts.css';

const products = [
  { icon: CreditCard, title: 'Personal Loan', limit: '₹10 Lakhs', desc: 'For medical, travel, wedding, or any personal need.', link: '/apply' },
  { icon: Building, title: 'Business Loan', limit: '₹50 Lakhs', desc: 'Working capital and expansion for SMEs and startups.', link: '/apply' },
  { icon: GraduationCap, title: 'Education Loan', limit: '₹20 Lakhs', desc: 'Fund your higher education in India or abroad.', link: '/apply' },
  { icon: HeartPulse, title: 'Medical Loan', limit: '₹5 Lakhs', desc: 'Immediate funds for medical emergencies and treatments.', link: '/apply' },
  { icon: Wallet, title: 'Pocket Loan', limit: '₹1 Lakh', desc: 'Small, short-term loans for your immediate everyday needs.', link: '/apply' },
  { icon: Home, title: 'Home Loan', limit: '₹1 Crore', desc: 'Finance your dream home with our easy and flexible home loans.', link: '/apply' },
];

function LoanProducts() {
  return (
    <section className="products section section--warm" id="products">
      <div className="container">
        <ScrollReveal direction="up" distance={50}>
          <div className="section-header">
            {/* <span className="section-badge">Loan Products</span> */}
            <h2 className="section-title">Find the Right Loan for You</h2>
            <p className="section-subtitle">
              We offer a wide range of loan products through our NBFC partners.
              Competitive rates, flexible tenures.
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren stagger={0.08} direction="up" distance={40} className="products__grid">
          {products.map((p, i) => (
            <div className="products__card" key={i} id={`product-${i}`}>
              <div className="products__card-icon-wrap">
                <p.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="products__card-title">{p.title}</h3>
              <p className="products__card-desc">{p.desc}</p>
              <div className="products__card-meta">
                <div className="products__card-meta-item">
                  <span className="products__card-meta-label">Up to</span>
                  <span className="products__card-meta-val">{p.limit}</span>
                </div>
              </div>
              <Link to={p.link} className="products__card-link">Apply Now →</Link>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export default LoanProducts;
