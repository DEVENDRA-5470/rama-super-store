import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <section className="container-custom pt-12 pb-8">
        <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-3">Get in Touch</p>
        <h1 className="text-h1 mb-4 max-w-2xl">We'd love to hear from you.</h1>
        <p className="text-neutral-500 text-lg max-w-xl">Have a question, a bulk order, or just want to say hello? Reach out, or come visit us in person.</p>
      </section>

      <section className="container-custom pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-1">Visit Our Store</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">Basupur, Palna, Mehnagar, Azamgarh, Uttar Pradesh 276204</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-1">Call Us</h3>
                <a href="tel:+911234567890" className="text-neutral-500 text-sm hover:text-primary-600 transition-colors">+91 12345 67890</a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-1">Email Us</h3>
                <a href="mailto:hello@thegeneralstore.com" className="text-neutral-500 text-sm hover:text-primary-600 transition-colors">hello@thegeneralstore.com</a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-1">Store Hours</h3>
                <p className="text-neutral-500 text-sm">Mon to Sat: 7:00 AM to 10:00 PM</p>
                <p className="text-neutral-500 text-sm">Sunday: 7:00 AM to 10:00 PM</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl shadow-card p-6 md:p-8 mb-6">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-neutral-900 mb-2">Message Sent!</h3>
                  <p className="text-neutral-500">Thanks for reaching out, we'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-400 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-400 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm resize-none focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-400 transition-all duration-200"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-2xl overflow-hidden shadow-card h-64">
              <iframe
                title="Store Location"
                src="https://www.google.com/maps?q=Basupur,+Palna,+Mehnagar,+Azamgarh,+Uttar+Pradesh+276204&output=embed"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}