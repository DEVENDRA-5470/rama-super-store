import { Link } from "react-router-dom";
import { Heart, Users, ShieldCheck, Handshake, ArrowUpRight, Sparkles, Ticket, Banknote, Zap } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const values = [
  { icon: Heart, title: "Customer First", description: "Every decision we make starts with what's best for the families who shop with us." },
  { icon: ShieldCheck, title: "Trusted Quality", description: "We personally check every product before it reaches our shelves, no exceptions." },
  { icon: Handshake, title: "Community Roots", description: "We're not just a store, we're your neighbors, invested in this community for two decades and counting." },
];

const services = [
  { icon: Ticket, title: "Tatkal Ticket Booking", description: "Skip the online rush, we book your railway Tatkal tickets quickly and reliably at the counter." },
  { icon: Banknote, title: "Cash Withdrawal Services", description: "Withdraw cash instantly without visiting a bank or ATM, safe, fast, and hassle-free." },
  { icon: Zap, title: "Bill Payments & Recharges", description: "Mobile recharges, electricity bills, and other utility payments, handled on the spot." },
];

const milestones = [
  { year: "2006", title: "Where It Began", description: "Opened our doors with a single aisle of daily essentials and a simple promise, honest service." },
  { year: "2012", title: "Growing With You", description: "Expanded into clothing, kids' needs, and toys as families asked us for more." },
  { year: "2018", title: "Celebrations Added", description: "Introduced wedding shopping and our in-house bakery, for life's bigger moments too." },
  { year: "2026", title: "20 Years, 10,000+ Customers", description: "Two decades later, we're proud to be the go-to store for generations of this neighborhood." },
];

const team = [
  { name: "Suresh Malhotra", role: "Founder & Owner", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Priya Malhotra", role: "Store Manager", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Amit Sharma", role: "Customer Relations", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
];

export default function About() {
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [valuesRef, valuesVisible] = useScrollAnimation();
  const [journeyRef, journeyVisible] = useScrollAnimation();
  const [teamRef, teamVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  return (
    <div className="pt-20">
      <section className="container-custom pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-4">Our Story</p>
            <h1 className="text-display mb-6 max-w-xl">Twenty years of being part of your everyday life.</h1>
            <p className="text-lg text-neutral-600 leading-relaxed mb-6 max-w-lg">
              What started as a small neighborhood shop in 2006 has grown, over two decades, into a trusted destination for everything from daily essentials to life's biggest celebrations. We believe shopping should feel personal, not transactional.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">Browse Products</Link>
              <Link to="/contact" className="btn-outline">Visit Us</Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1000&q=90" alt="Our store" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-heading font-bold text-neutral-900">20 Years</p>
                  <p className="text-sm text-neutral-500">Serving the community since 2006</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={servicesRef} className={servicesVisible ? "container-custom py-10 reveal-visible" : "container-custom py-10 reveal-hidden"}>
        <div className="max-w-2xl mb-12">
          <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-3">Beyond Shopping</p>
          <h2 className="text-h2 mb-3">More than a store, a one-stop convenience counter.</h2>
          <p className="text-neutral-500 text-lg">Quick everyday services, right alongside your shopping.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">{service.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm">{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={valuesRef} className={valuesVisible ? "container-custom py-10 reveal-visible" : "container-custom py-10 reveal-hidden"}>
        <div className="max-w-2xl mb-12">
          <h2 className="text-h2 mb-3">What We Stand For</h2>
          <p className="text-neutral-500 text-lg">The principles that guide every interaction, every product, every day.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">{value.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={journeyRef} className={journeyVisible ? "container-custom py-16 reveal-visible" : "container-custom py-16 reveal-hidden"}>
        <div className="max-w-2xl mb-12">
          <h2 className="text-h2 mb-3">Our Journey</h2>
          <p className="text-neutral-500 text-lg">Twenty years, from a single aisle to a full-service neighborhood destination.</p>
        </div>
        <div className="relative border-l-2 border-neutral-200 ml-3 space-y-10">
          {milestones.map((m, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary-500 border-4 border-white shadow" />
              <span className="text-sm font-semibold text-primary-600">{m.year}</span>
              <h3 className="font-heading font-semibold text-lg text-neutral-900 mt-1 mb-1">{m.title}</h3>
              <p className="text-neutral-500 leading-relaxed max-w-xl">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={teamRef} className={teamVisible ? "container-custom py-10 reveal-visible" : "container-custom py-10 reveal-hidden"}>
        <div className="max-w-2xl mb-12">
          <h2 className="text-h2 mb-3">The People Behind the Counter</h2>
          <p className="text-neutral-500 text-lg">Familiar faces who know your name and your usual order.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div key={i} className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-heading font-semibold text-neutral-900">{member.name}</h3>
              <p className="text-sm text-neutral-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={ctaRef} className={ctaVisible ? "container-custom py-16 reveal-visible" : "container-custom py-16 reveal-hidden"}>
        <div className="rounded-3xl bg-neutral-900 px-8 py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-500 flex items-center justify-center shrink-0">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-h2 text-white mb-1">Come see us in person</h2>
              <p className="text-neutral-400">Twenty years of shopping local, still going strong.</p>
            </div>
          </div>
          <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 bg-white text-neutral-900 font-medium px-7 py-3 rounded-full hover:bg-primary-50 transition-colors">
            Get Directions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}