import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import SectionLabel from './SectionLabel';

export default function ContactSection() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="section">
      <div className="section-container">
        <SectionLabel label="Get In Touch" index="05" inView={inView} />
        <div className="contact-flex">
          <div className={`contact-info ${inView ? 'visible' : 'hidden'}`}>
            <h2 className="contact-heading">
              Let's Build<br />
              <span className="contact-heading-gradient">Something Great</span>
            </h2>
            <p className="contact-desc">
              Have a project in mind? Looking for a reliable developer to join your team? I'm currently open to freelance opportunities, full-time positions, and interesting collaborations.
            </p>
            {[
              { icon: "📧", label: "Email", val: "alirazamahar304@gmail.com" },
              { icon: "📞", label: "Phone", val: "+92 323 320 9357" },
              { icon: "📍", label: "Location", val: "Karachi, Pakistan" },
              { icon: "🌐", label: "Portfolio", val: "aliraza786-portfolio.netlify.app" },
            ].map(c => (
              <div key={c.label} className="contact-item">
                <div className="contact-item-icon">{c.icon}</div>
                <div>
                  <div className="contact-item-label">{c.label}</div>
                  <div className="contact-item-val">{c.val}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={`contact-form-wrap ${inView ? 'visible' : 'hidden'}`}>
            {sent ? (
              <div className="success-card">
                <div className="success-emoji">✅</div>
                <h3 className="success-title">Message Sent!</h3>
                <p className="success-desc">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }} className="btn-primary" style={{ marginTop: 24, padding: "12px 28px" }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div className="contact-form-card">
                <h3 className="contact-form-title">Send a Message</h3>
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "Aliraza Ahmed" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "hello@example.com" },
                ].map(f => (
                  <div key={f.id} className="form-group">
                    <label className="form-label">{f.label}</label>
                    <input 
                      type={f.type} 
                      placeholder={f.placeholder} 
                      value={form[f.id]} 
                      onChange={e => setForm(v => ({ ...v, [f.id]: e.target.value }))} 
                      className="form-input" 
                    />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    rows={5} 
                    placeholder="Tell me about your project..." 
                    value={form.message} 
                    onChange={e => setForm(v => ({ ...v, message: e.target.value }))} 
                    className="form-input" 
                  />
                </div>
                <button onClick={handleSubmit} disabled={sending} className="form-submit">
                  {sending ? "Sending..." : "Send Message →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}