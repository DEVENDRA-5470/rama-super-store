import { Link } from "react-router-dom";
import { Ticket, Banknote, Zap, Send, FileText, Printer, ArrowUpRight, MessageCircle, CheckCircle2, CreditCard, ShieldCheck, Droplet, Globe } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const services = [
{
    icon: Globe,
    title: "Website Creation Services",
    description: "Need an online presence for your business? We design and build modern, professional websites tailored to your shop, brand, or service.",
    points: ["Custom business websites", "Mobile-friendly design", "Ongoing support and updates"],
  },
  {
    icon: Ticket,
    title: "Tatkal Ticket Booking",
    description: "Skip the online rush during Tatkal booking hours. We handle railway ticket bookings quickly and reliably at the counter, so you don't have to worry about server crashes or slow connections.",
    points: ["Fast, same-day booking", "All classes supported", "Just bring travel details and ID"],
  },
  {
    icon: Banknote,
    title: "Cash Withdrawal",
    description: "Need cash quickly? Skip the long bank queues or hunt for a working ATM. Withdraw cash safely and instantly right at our counter.",
    points: ["Instant withdrawal", "Safe and secure process", "No bank visit needed"],
  },
  {
    icon: Zap,
    title: "Bill Payments & Recharge",
    description: "From mobile recharges to electricity bills and other utility payments, we handle it all on the spot so you can cross it off your list in minutes.",
    points: ["Mobile & DTH recharge", "Electricity bill payments", "Other utility bills"],
  },
  {
    icon: Send,
    title: "Money Transfer",
    description: "Send money to family or friends quickly and securely through our money transfer services, no bank account or app required on your end.",
    points: ["Fast, secure transfers", "Domestic transfers supported", "Minimal paperwork"],
  },
  {
    icon: FileText,
    title: "Document Processing",
    description: "Need help with form filling, applications, or everyday paperwork? We assist with common documentation needs so you don't have to navigate it alone.",
    points: ["Form filling assistance", "Application support", "Guidance on required documents"],
  },
  {
    icon: Printer,
    title: "Printing & Photocopy",
    description: "Printing, photocopying, and scanning services available right at the counter, quick turnaround for documents, photos, and more.",
    points: ["Black & white and color printing", "Photocopying", "Document scanning"],
  },
  {
    icon: CreditCard,
    title: "Aadhaar & PAN Services",
    description: "Assistance with Aadhaar updates, PAN card applications, and related documentation, guided support so you get it right the first time.",
    points: ["Aadhaar update assistance", "New PAN applications", "Correction requests"],
  },
  {
    icon: ShieldCheck,
    title: "Insurance Assistance",
    description: "Guidance on basic insurance enrollment and premium payments, helping you stay covered without the hassle of navigating it alone.",
    points: ["Premium payment support", "Policy enrollment guidance", "Renewal reminders"],
  },
  {
    icon: Droplet,
    title: "Water & Gas Bill Payments",
    description: "Pay your water and gas utility bills right at our counter, no separate app or portal login required.",
    points: ["Water bill payments", "Gas cylinder booking", "Instant payment confirmation"],
  },
  
];

export default function Services() {
  const whatsappMessage = "Hi, I would like to know more about your services.";
  const whatsappLink = "https://wa.me/911234567890?text=" + encodeURIComponent(whatsappMessage);

  const [headerRef, headerVisible] = useScrollAnimation();
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  return (
    <div className="pt-20">
      <section ref={headerRef} className={headerVisible ? "relative overflow-hidden bg-gradient-to-br from-secondary-100 via-white to-primary-100 reveal-visible" : "relative overflow-hidden bg-gradient-to-br from-secondary-100 via-white to-primary-100 reveal-hidden"}>
        <div className="container-custom pt-12 pb-16">
          <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-3">Beyond Shopping</p>
          <h1 className="text-h1 mb-4 max-w-2xl">Everyday services, right at the counter.</h1>
          <p className="text-neutral-600 text-lg max-w-2xl">
            Rama General Store is more than a shop, it's a one-stop convenience counter for the essentials of daily life. From Tatkal ticket booking to cash withdrawal, bill payments, and document help, we save you the extra trip.
          </p>
        </div>
      </section>

      <section ref={servicesRef} className={servicesVisible ? "container-custom py-14 reveal-visible" : "container-custom py-14 reveal-hidden"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const num = String(i + 1).padStart(2, "0");
            return (
              <div
                key={i}
                className="group relative bg-white rounded-3xl p-8 shadow-card hover:shadow-2xl hover:shadow-secondary-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden border border-neutral-100"
              >
                <span className="absolute top-6 right-7 font-heading font-bold text-4xl text-neutral-100 group-hover:text-secondary-100 transition-colors duration-300 select-none">
                  {num}
                </span>

                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center mb-6 shadow-lg shadow-secondary-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.75} />
                </div>

                <h3 className="font-heading font-semibold text-xl text-neutral-900 mb-2 relative">{service.title}</h3>
                <p className="text-neutral-500 leading-relaxed mb-5 relative">{service.description}</p>

                <ul className="space-y-2.5 mb-7 relative">
                  {service.points.map((point, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-neutral-600">
                      <span className="w-5 h-5 rounded-full bg-secondary-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary-600" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to={"/contact?service=" + encodeURIComponent(service.title)}
                  className="mt-auto relative inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-600 group-hover:text-secondary-700 group-hover:gap-2.5 transition-all duration-300 w-fit"
                >
                  Know More
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-secondary-100/0 to-secondary-200/0 group-hover:from-secondary-100/40 group-hover:to-secondary-200/20 transition-all duration-500 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </section>

      <section ref={ctaRef} className={ctaVisible ? "container-custom py-16 reveal-visible" : "container-custom py-16 reveal-hidden"}>
        <div className="rounded-3xl bg-primary-500 px-8 py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-h2 text-white mb-2">Need one of these services today?</h2>
            <p className="text-primary-50">Visit us, or message us on WhatsApp to check availability first.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-medium px-6 py-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-primary-600 font-medium px-7 py-3 rounded-full hover:bg-primary-50 transition-colors">
              Get Directions
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}