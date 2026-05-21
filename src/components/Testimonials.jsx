import { Star, Quote, BadgeCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './Testimonials.css';

const reviews = [
  { name: 'Priya Sharma', city: 'Mumbai', loanType: 'Personal Loan', rating: 5, color: '#047857', text: 'Got my loan approved within 15 minutes! The process was completely digital — no paperwork, no branch visits. Finriseo matched me with a premium lending partner that offered an interest rate significantly lower than my salary account bank.' },
  { name: 'Arjun Patel', city: 'Ahmedabad', loanType: 'Business Loan', rating: 5, color: '#1D4ED8', text: 'As a small business owner, getting a loan was always painful. Finriseo compared offers from multiple verified NBFCs and got me funded in under 48 hours. The entire journey was incredibly transparent and professional.' },
  { name: 'Meera Krishnan', city: 'Bangalore', loanType: 'Education Loan', rating: 5, color: '#6D28D9', text: 'Needed funds urgently for my daughter\'s college admission. The eligibility check took just 2 minutes, and I had 3 competitive offers to choose from. Highly recommend for anyone who values their time.' },
  { name: 'Rohit Verma', city: 'Delhi', loanType: 'Personal Loan', rating: 5, color: '#B91C1C', text: 'I was skeptical at first, but the transparency won me over. I could see exactly what each lender was offering — interest rates, processing fees, everything. Got ₹3L disbursed within the same business day.' },
  { name: 'Sneha Iyer', city: 'Chennai', loanType: 'Medical Loan', rating: 5, color: '#0F766E', text: 'My father needed surgery and we needed funds fast. Applied at 10pm, got 3 pre-approved offers by morning. The final chosen offer was perfect, and the money was credited to our account by the afternoon. Absolute lifesaver!' },
  { name: 'Vikash Kumar', city: 'Patna', loanType: 'Wedding Loan', rating: 4, color: '#C2410C', text: 'Used Finriseo for my sister\'s wedding expenses. The dynamic EMI calculator helped me plan my exact budget. Got a great interest rate from a trusted NBFC partner with zero prepayment charges after 6 months.' },
  { name: 'Anjali Deshmukh', city: 'Pune', loanType: 'Home Renovation', rating: 5, color: '#0369A1', text: 'Compared 5 different premium lenders in under 5 minutes. The interest rate I locked in was 1.5% lower than what my own bank offered directly. A remarkably smooth, secure, and professional digital experience.' },
];

function ReviewCard({ r }) {
  return (
    <div className="testimonials__card">
      <div className="testimonials__header">
        <div className="testimonials__stars">
          {Array.from({ length: 5 }, (_, j) => (
            <Star key={j} size={14} fill={j < r.rating ? '#f59e0b' : '#e5e7eb'} color={j < r.rating ? '#f59e0b' : '#e5e7eb'} />
          ))}
        </div>
        <Quote className="testimonials__quote-icon" size={24} />
      </div>
      <p className="testimonials__text">{r.text}</p>
      <div className="testimonials__author">
        <div className="testimonials__avatar" style={{ backgroundColor: r.color }}>
          {r.name.charAt(0)}
        </div>
        <div className="testimonials__info">
          <div className="testimonials__name-row">
            <span className="testimonials__name">{r.name}</span>
            <BadgeCheck size={14} className="testimonials__verified-icon" />
          </div>
          <span className="testimonials__meta">{r.loanType} • {r.city}</span>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section className="testimonials section section--warm" id="testimonials">
      <div className="container">
        <ScrollReveal direction="up" distance={50}>
          <div className="section-header">
            {/* <span className="section-badge">Testimonials</span> */}
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">
              Real stories from real people who found the right loan through Finriseo.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={30} delay={0.15}>
          <div className="testimonials__rating-bar">
            <div className="testimonials__rating-stars">
              {[1, 2, 3, 4, 5].map(n => <Star key={n} size={20} fill="#f59e0b" color="#f59e0b" />)}
            </div>
            <span className="testimonials__rating-text">4.8 out of 5 · Based on 12,000+ reviews</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Full-width scrolling track */}
      <ScrollReveal direction="up" distance={40} delay={0.25}>
        <div className="testimonials__track">
          <div className="testimonials__scroll">
            {[...reviews, ...reviews].map((r, i) => (
              <ReviewCard key={i} r={r} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Testimonials;
