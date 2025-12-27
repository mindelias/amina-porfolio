"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Zap,
  CheckCircle2,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Rocket,
  Shield,
  TrendingUp,
} from "lucide-react";
import "./App.css";

// Clean Flip Card Component
interface Package {
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  examples: string;
  popular?: boolean;
}

const PackageCard = ({ pkg, index }: { pkg: Package; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flip-card-container h-[550px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="flip-card relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="flip-card-front absolute w-full h-full bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all p-8!"
          style={{ backfaceVisibility: "hidden" }}
        >
          {pkg.popular && (
            <div className="absolute top-0 right-0 bg-brand-orange text-white px-4! py-1! rounded-bl-lg rounded-tr-lg text-sm font-medium">
              Most Popular
            </div>
          )}

          <h3 className="text-2xl font-bold text-brand-blue mb-2!">{pkg.name}</h3>
          <div className="text-4xl font-bold text-brand-blue mb-2!">{pkg.price}</div>
          <div className="text-gray-500 mb-6!">{pkg.duration}</div>

          <p className="text-gray-600 mb-8! leading-relaxed">{pkg.description}</p>

          <div className="text-center text-sm text-gray-400 italic mb-6!">Hover to see details →</div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-brand-blue text-white py-3! rounded-lg font-medium hover:bg-opacity-90 transition mt-auto"
          >
            Get Started
          </motion.button>
        </div>

        {/* Back */}
        <div
          className="flip-card-back absolute w-full h-full bg-white rounded-xl shadow-card p-8! overflow-y-auto border-2 border-brand-orange"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <h3 className="text-xl font-bold text-brand-blue mb-6!">{pkg.name} - Features</h3>
          <div className="space-y-3!">
            {pkg.features.map((feature, i) => (
              <div key={i} className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-orange mr-3! mt-0.5! shrink-0" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-6! pt-6! border-t">
            <p className="text-xs text-gray-500 font-medium mb-2">Perfect for:</p>
            <p className="text-sm text-gray-600">{pkg.examples}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const packages = [
    {
      name: "Foundation Package",
      price: "₦800K - ₦1.5M",
      duration: "4-6 weeks",
      description: "Perfect for startups and small businesses getting started with digital presence",
      features: [
        "Landing page + 3-5 core pages",
        "Basic CRM or admin dashboard",
        "Mobile-responsive design",
        "Basic authentication & user management",
        "Email notifications",
        "1 month post-launch support",
      ],
      examples: "Restaurant booking website, Service business portfolio, Basic inventory system",
    },
    {
      name: "Growth Package",
      price: "₦2M - ₦4M",
      duration: "8-12 weeks",
      description: "For established businesses ready to scale operations with advanced features",
      features: [
        "Everything in Foundation Package",
        "Payment integration (Paystack/Flutterwave)",
        "User roles & permissions",
        "2-3 external API integrations",
        "Customer-facing mobile app (React Native)",
        "Real-time notifications & updates",
        "3 months support + team training",
      ],
      examples: "E-commerce platform, Logistics dispatch system, School management system",
      popular: true,
    },
    {
      name: "Scale Package",
      price: "₦5M - ₦10M",
      duration: "12-20 weeks",
      description: "Enterprise-grade solutions for businesses with complex requirements",
      features: [
        "Everything in Growth Package",
        "Complex business logic & workflows",
        "Advanced reporting & analytics dashboard",
        "Multi-tenant architecture",
        "5+ third-party integrations",
        "Native mobile apps (iOS + Android)",
        "6 months premium support + maintenance",
      ],
      examples: "Fintech lending platform, Multi-location retail system, Healthcare management",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! We will contact you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="  mx-auto px-4! sm:px-6! lg:px-8!">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <svg width="36" height="36" viewBox="0 0 100 100" className="mr-3">
                <circle cx="50" cy="30" r="16" fill="none" stroke="#1F355A" strokeWidth="4" />
                <circle cx="50" cy="28" r="3" fill="#F47D32" />
                <line x1="50" y1="46" x2="50" y2="54" stroke="#1F355A" strokeWidth="4" />
                <circle cx="50" cy="70" r="16" fill="none" stroke="#1F355A" strokeWidth="4" />
              </svg>
              <span className="text-xl font-bold">
                <span className="text-brand-blue">IDEA</span>
                <span className="text-brand-orange">8</span>
                <span className="text-brand-blue">LAB</span>
              </span>
            </div>

            <div className="hidden md:flex space-x-8!">
              {["Services", "Packages", "Process", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-600 hover:text-brand-orange transition text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </div>

            <button className="hidden md:block bg-brand-blue text-white px-6! py-2! rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              <a href="#contact">Get Started</a>
            </button>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4! py-3! space-y-2!">
              {["Services", "Packages", "Process", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-600 hover:text-brand-orange"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Clean & Simple */}
      <section className="mt-24! pb-12! px-4!">
        <div className="mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl  text-center font-bold text-brand-blue mb-6! leading-tight"
          >
            Transform Ideas Into Reality
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 mb-10 text-center  mx-auto font-light"
          >
            Professional software development for Nigerian SMEs. We turn your vision into powerful web and mobile
            applications that drive growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center py-8! my-8!"
          >
            <a
              href="#packages"
              className="inline-flex items-center justify-center bg-brand-blue text-white px-8! py-4! rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              View Packages
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border-2 border-brand-blue text-brand-blue px-8! py-4! rounded-lg font-medium hover:bg-brand-blue hover:text-white transition"
            >
              Schedule Consultation
            </a>
          </motion.div>

          {/* Stats - Clean Design */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20!   mx-auto"
          >
            {[
              { value: "6+", label: "Years Experience" },
              { value: "50+", label: "Projects Delivered" },
              { value: "4-12", label: "Weeks to Launch" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-brand-blue mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section - Clean Cards */}
      <section id="services" className="py-20! bg-gray-50">
        <div className="  mx-auto px-4">
          <div className="text-center mb-16!">
            <h2 className="text-4xl font-bold text-brand-blue mb-4">What We Build</h2>
            <p className="text-xl text-gray-600 font-light">
              Custom software solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Code2,
                title: "Web Applications",
                description: "Responsive, fast, and secure web apps built with modern technologies.",
                features: ["E-commerce platforms", "Business management systems", "Custom dashboards & CRMs"],
              },
              {
                icon: Smartphone,
                title: "Mobile Apps",
                description: "Native-quality mobile apps for iOS and Android using React Native.",
                features: ["Cross-platform development", "Offline-first capabilities", "Push notifications"],
              },
              {
                icon: Zap,
                title: "API Integrations",
                description: "Connect your systems with payment gateways, SMS services, and more.",
                features: ["Payment processing", "SMS & WhatsApp", "Third-party connections"],
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white p-8! rounded-xl shadow-card hover:shadow-card-hover transition-all"
              >
                <service.icon className="h-12 w-12 text-brand-orange mb-4!" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-brand-blue mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-600">
                      <CheckCircle2 className="h-4 w-4 text-brand-orange mr-2 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section - Clean Flip Cards */}
      <section id="packages" className="py-20! bg-white">
        <div className="  mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-blue mb-4">Choose Your Package</h2>
            <p className="text-xl text-gray-600 font-light">
              Transparent pricing with no hidden fees. Hover to see full details.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <PackageCard key={index} pkg={pkg} index={index} />
            ))}
          </div>

          {/* Add-ons */}
          <div className="mt-16! bg-gray-50 rounded-xl p-8!">
            <h3 className="text-2xl font-bold text-brand-blue mb-6!">Additional Services</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "SMS Notifications", price: "₦100K", detail: "Setup + usage" },
                { name: "WhatsApp Integration", price: "₦150K", detail: "Business API" },
                { name: "Analytics Dashboard", price: "₦300K", detail: "Advanced reporting" },
                { name: "Monthly Maintenance", price: "15-20%", detail: "Of project cost/year" },
              ].map((addon, i) => (
                <div key={i} className="bg-white p-4! rounded-lg shadow-card">
                  <div className="font-medium text-brand-blue text-sm mb-1">{addon.name}</div>
                  <div className="text-brand-orange font-bold text-lg">{addon.price}</div>
                  <div className="text-xs text-gray-500">{addon.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20! bg-gray-50">
        <div className="  mx-auto px-4!">
          <div className="text-center mb-16!">
            <h2 className="text-4xl font-bold text-brand-blue mb-4!">How We Work</h2>
            <p className="text-xl text-gray-600 font-light">A proven process that delivers results</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "1", title: "Discovery", desc: "Understand your business and goals" },
              { num: "2", title: "Proposal", desc: "Detailed scope and transparent pricing" },
              { num: "3", title: "Build", desc: "Weekly demos and continuous feedback" },
              { num: "4", title: "Launch", desc: "Deploy, train, and ongoing support" },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center flex  flex-col items-center"
              >
                <div className="w-16 h-16 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-4! text-2xl font-bold">
                  {step.num}
                </div>
                <h3 className="font-bold text-brand-blue mb-2!">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20! bg-white">
        <div className=" mx-auto px-4!">
          <div className="text-center mb-16!">
            <h2 className="text-4xl font-bold text-brand-blue mb-4">Why Choose IDEA8LAB?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Rocket,
                title: "Fast Delivery",
                desc: "Modern tech stack means we deliver in half the time. Your MVP can be live in 4-6 weeks.",
              },
              {
                icon: Shield,
                title: "Enterprise Quality",
                desc: "6+ years building scalable systems. You get Fortune 500 quality at SME pricing.",
              },
              {
                icon: TrendingUp,
                title: "True Partnership",
                desc: "We don't just code—we understand your business. Strategic guidance included.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center flex flex-col items-center p-6!"
              >
                <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-brand-orange" />
                </div>
                <h3 className="font-bold text-brand-blue mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20! bg-gray-50">
        <div className="  mx-auto px-4!">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-brand-blue mb-6!">Ready to Build Something Amazing?</h2>
              <p className="text-gray-600 mb-8! leading-relaxed">
                Let&apos;s discuss your project. Free consultation, no obligations.
              </p>

              <div className="space-y-4!">
                {[
                  { icon: Mail, label: "Email", value: "hello@idea8lab.ng", href: "mailto:hello@idea8lab.ng" },
                  { icon: Phone, label: "Phone", value: "+234 801 234 5678", href: "tel:+2348012345678" },
                  { icon: MapPin, label: "Location", value: "Lagos, Nigeria", href: null },
                ].map((contact, i) => (
                  <div key={i} className="flex items-center">
                    <contact.icon className="h-5 w-5 text-brand-orange mr-3!" />
                    <div>
                      <div className="text-sm text-gray-500">{contact.label}</div>
                      {contact.href ? (
                        <a href={contact.href} className="text-brand-blue hover:text-brand-orange transition">
                          {contact.value}
                        </a>
                      ) : (
                        <div className="text-brand-blue">{contact.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-8! shadow-card">
              <h3 className="text-2xl font-bold text-brand-blue mb-6!">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { label: "Full Name", type: "text", name: "name" as const, placeholder: "John Doe" },
                  { label: "Email", type: "email", name: "email" as const, placeholder: "john@company.com" },
                  { label: "Phone", type: "tel", name: "phone" as const, placeholder: "+234 801 234 5678" },
                ].map((field, i) => (
                  <div key={i}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      required
                      value={formData[field.name] || ""}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      className="w-full px-4! py-3! border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent transition"
                      placeholder={field.placeholder}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2!">Tell us about your project</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4! py-3! border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent transition"
                    placeholder="I need an e-commerce website..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-blue text-white py-4! rounded-lg font-medium hover:bg-opacity-90 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-blue text-white py-12!">
        <div className=" mx-auto px-4!">
          <div className="grid md:grid-cols-4 gap-8 mb-8!">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-xl font-bold">
                  IDEA<span className="text-brand-orange">8</span>LAB
                </span>
              </div>
              <p className="text-sm text-blue-200">Professional software development for Nigerian SMEs.</p>
            </div>

            {[
              { title: "Services", links: ["Web Apps", "Mobile Apps", "Integrations"] },
              { title: "Company", links: ["How We Work", "Contact Us"] },
              { title: "Connect", links: ["LinkedIn", "Twitter", "Instagram"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-3">{col.title}</h4>
                <ul className="space-y-2! text-sm text-blue-200">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="hover:text-brand-orange transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-blue-800 pt-2! text-center text-sm text-blue-200">
            <p>&copy; 2025 IDEA8LAB. All rights reserved. Built with ❤️ in Lagos, Nigeria.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
