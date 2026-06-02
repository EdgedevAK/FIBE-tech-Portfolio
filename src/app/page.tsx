"use client";

import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Brain,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  CreditCard,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Layers3,
  Menu,
  Moon,
  PackageCheck,
  Palette,
  Rocket,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Sun,
  Truck,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const companyName = "Fibe Technologies";

const services = [
  ["Custom Software", "Tailored systems for complex workflows, approvals, portals, and operations.", Code2],
  ["Mobile Apps", "Native-feeling Android and iOS apps for customers, teams, and vendors.", Rocket],
  ["Web Applications", "Secure, scalable web platforms with premium UX and fast iteration loops.", Layers3],
  ["ERP Systems", "Business ERP modules for finance, inventory, HR, sales, and reporting.", Database],
  ["Billing & Inventory", "Smart stock, invoice, GST-ready billing, barcode, and purchase flows.", PackageCheck],
  ["E-commerce", "Conversion-focused stores, marketplaces, catalogs, and payment integrations.", ShoppingBag],
  ["AI Automation", "AI agents, chat workflows, document automation, and operations copilots.", Brain],
  ["CRM & POS", "Sales pipelines, customer records, loyalty, POS terminals, and analytics.", CreditCard],
  ["UI/UX Design", "Product strategy, interfaces, design systems, prototypes, and user testing.", Palette],
  ["Cloud & SaaS", "Cloud architecture, SaaS products, APIs, DevOps, and managed deployment.", Cloud],
];

const industries = [
  ["Retail Shops", Store],
  ["Restaurants", Utensils],
  ["Healthcare", HeartPulse],
  ["Education", GraduationCap],
  ["Real Estate", Building2],
  ["Creators", Sparkles],
  ["Manufacturing", Factory],
  ["Startups", Rocket],
  ["E-commerce", ShoppingBag],
  ["Logistics", Truck],
];

const metrics = [
  ["100+", "Projects Delivered"],
  ["50+", "Happy Clients"],
  ["99%", "Client Satisfaction"],
  ["2x", "Faster Delivery"],
];

const process = ["Discovery", "Planning", "Design", "Development", "Testing", "Launch"];

const projects = [
  {
    title: "Retail Command Center",
    category: "Retail",
    stack: "Next.js, PostgreSQL, POS",
    impact: "Reduced stock leakage by 31%",
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
  },
  {
    title: "AI Booking Assistant",
    category: "Healthcare",
    stack: "Python, AI Tools, Supabase",
    impact: "Automated 72% of appointment requests",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
  },
  {
    title: "Creator Commerce Suite",
    category: "Creators",
    stack: "React, Node.js, AWS",
    impact: "Lifted checkout conversion by 44%",
    gradient: "from-rose-400 via-fuchsia-500 to-violet-600",
  },
  {
    title: "Logistics Control Tower",
    category: "Logistics",
    stack: "Flutter, Docker, AWS",
    impact: "Cut dispatch delays by 38%",
    gradient: "from-amber-300 via-orange-500 to-red-500",
  },
  {
    title: "Omnichannel E-commerce Engine",
    category: "E-commerce",
    stack: "Next.js, Stripe, PostgreSQL, Redis",
    impact: "Increased average order value by 19%",
    gradient: "from-pink-500 via-rose-500 to-red-600",
  },
  {
    title: "Smart Factory ERP",
    category: "Manufacturing",
    stack: "React, Python, Docker, PostgreSQL",
    impact: "Optimized shop floor efficiency by 27%",
    gradient: "from-blue-600 via-indigo-600 to-purple-700",
  },
  {
    title: "EdTech Learning Portal",
    category: "Education",
    stack: "Next.js, Node.js, PostgreSQL, AWS",
    impact: "Boosted course completion rates by 41%",
    gradient: "from-violet-500 via-purple-600 to-pink-600",
  },
  {
    title: "Property Analytics Dashboard",
    category: "Real Estate",
    stack: "Next.js, Mapbox, Tailwind, Supabase",
    impact: "Sped up property valuations by 5x",
    gradient: "from-teal-400 via-emerald-500 to-green-600",
  },
];

const testimonials = [
  {
    name: "Aarav Mehta",
    company: "UrbanCart Retail",
    review: "They turned our scattered billing, inventory, and online orders into one clean operating system. It felt enterprise-grade from week one.",
    photo: "AM",
  },
  {
    name: "Priya Shah",
    company: "Studio Loom",
    review: "The product design quality was exceptional. Our creator storefront now looks premium and actually converts.",
    photo: "PS",
  },
  {
    name: "Kabir Rao",
    company: "MedFlow Clinics",
    review: "Their AI automation saved our front desk hours every day without making the customer experience feel robotic.",
    photo: "KR",
  },
];

const tech = ["React", "Next.js", "Flutter", "Node.js", "Python", "Supabase", "PostgreSQL", "AWS", "Docker", "AI Tools"];

const faqs = [
  ["How quickly can we start?", "Most projects begin with a discovery call within 24 hours, followed by a practical scope, timeline, and fixed milestone plan."],
  ["Do you work with small shops and startups?", "Yes. We design the roadmap around your business stage, so you can launch a useful first version and grow from there."],
  ["Can you modernize existing software?", "Absolutely. We audit legacy tools, stabilize what matters, and rebuild modules without disrupting daily operations."],
  ["Do you provide post-launch support?", "Yes. We offer maintenance, cloud monitoring, security updates, improvements, and ongoing product growth support."],
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function CountUp({ value }: { value: string }) {
  const [count, setCount] = useState("0");

  useEffect(() => {
    const numeric = Number.parseInt(value, 10);
    let frame = 0;
    const total = 70;
    const timer = window.setInterval(() => {
      frame += 1;
      const next = Math.round((numeric * frame) / total);
      setCount(`${next}${value.replace(String(numeric), "")}`);
      if (frame >= total) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 90]);
  const categories = useMemo(() => ["All", ...new Set(projects.map((project) => project.category))], []);
  const filteredProjects = activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory);

  useMotionValueEvent(scrollY, "change", (latest) => setShowTop(latest > 700));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fb] text-slate-950 transition-colors dark:bg-[#05070d] dark:text-white">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500"
        style={{ scaleX: scrollYProgress }}
      />

      <nav className="fixed inset-x-0 top-4 z-40 mx-auto w-[min(1120px,calc(100%-24px))] rounded-full border border-white/55 bg-white/70 px-4 py-3 shadow-[0_20px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/8">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Zap size={18} />
            </span>
            <span>{companyName}</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
            {["Services", "Industries", "Process", "Portfolio", "FAQ"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-slate-950 dark:hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Toggle theme"
              onClick={() => setDark((value) => !value)}
              className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="hidden rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-600 dark:bg-white dark:text-slate-950 sm:inline-flex">
              Book Free Consultation
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white lg:hidden dark:border-white/10 dark:bg-white/10"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="grid gap-2 px-2 pb-2 pt-4">
                {["Services", "Industries", "Process", "Portfolio", "FAQ"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/10">
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="top" className="relative flex items-center px-5 pb-4 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:min-h-[780px] lg:px-10 lg:pb-8 lg:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_78%_12%,rgba(217,70,239,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.7),rgba(247,248,251,1))] dark:bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.18),transparent_32%),radial-gradient(circle_at_78%_12%,rgba(217,70,239,0.15),transparent_30%),linear-gradient(180deg,rgba(5,7,13,0.2),rgba(5,7,13,1))]" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/50 bg-white/65 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:border-cyan-300/20 dark:bg-white/8 dark:text-cyan-50">
              <BadgeCheck size={16} className="text-cyan-500" />
              Trusted by shops, startups, creators, and growing teams
            </div>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 dark:text-white sm:text-5xl xl:text-6xl">
              Custom Software, Apps & Digital Solutions Built for Growth
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:mt-7 sm:text-xl sm:leading-8">
              We help businesses, creators, shops and startups automate operations, increase revenue and build powerful digital products.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 font-semibold text-white shadow-xl shadow-blue-500/15 transition hover:-translate-y-1 hover:bg-blue-600 dark:bg-white dark:text-slate-950">
                Book Free Consultation <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </a>
              <a href="#portfolio" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-7 py-4 font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-1 hover:border-slate-300 dark:border-white/10 dark:bg-white/8 dark:text-white">
                View Our Work
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-slate-600 dark:text-slate-300 sm:mt-10 sm:gap-5">
              {["No-obligation strategy call", "Milestone-based delivery", "Launch-ready engineering"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div style={{ y: heroY }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative hidden lg:block">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/35 via-blue-500/20 to-fuchsia-500/35 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/75 p-4 shadow-[0_30px_120px_rgba(15,23,42,0.25)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/8">
              <div className="rounded-[1.5rem] border border-slate-200/70 bg-slate-950 p-4 text-white dark:border-white/10">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-slate-400">Growth OS</p>
                    <h2 className="text-xl font-semibold">Live Operations</h2>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-300">Online</div>
                </div>
                <div className="grid gap-4 py-4 sm:grid-cols-3">
                  {["Revenue", "Orders", "Automation"].map((item, index) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <p className="text-xs text-slate-400">{item}</p>
                      <p className="mt-2 text-2xl font-semibold">{index === 0 ? "INR 18.4L" : index === 1 ? "1,284" : "86%"}</p>
                    </div>
                  ))}
                </div>
                <div className="h-52 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(34,211,238,0.12),rgba(255,255,255,0.03))] p-5">
                  <div className="flex h-full items-end gap-3">
                    {[35, 52, 44, 68, 58, 78, 64, 88, 74, 96].map((height, index) => (
                      <motion.div
                        key={index}
                        initial={{ height: 20 }}
                        animate={{ height }}
                        transition={{ duration: 1.2, delay: index * 0.06, repeat: Infinity, repeatType: "mirror", repeatDelay: 1.4 }}
                        className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600 via-cyan-400 to-white"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-5 top-16 hidden rounded-2xl border border-white/60 bg-white/80 p-4 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80 sm:block">
              <p className="text-xs text-slate-500 dark:text-slate-400">AI saved</p>
              <p className="text-xl font-semibold">42 hrs/week</p>
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 4.5, repeat: Infinity }} className="absolute -right-3 bottom-12 rounded-2xl border border-white/60 bg-white/80 p-4 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80">
              <p className="text-xs text-slate-500 dark:text-slate-400">Launch speed</p>
              <p className="text-xl font-semibold">6 weeks</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <SectionHeader id="services" eyebrow="Services" title="Premium digital systems for every stage of growth" />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-5 lg:px-10">
        {services.map(([title, desc, Icon], index) => (
          <motion.article
            key={title as string}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.03 }}
            className="group rounded-2xl border border-white/70 bg-white/65 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-300 hover:shadow-2xl hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-slate-950 text-white transition group-hover:bg-blue-600 dark:bg-white dark:text-slate-950">
              <Icon size={21} />
            </div>
            <h3 className="text-lg font-semibold">{title as string}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{desc as string}</p>
          </motion.article>
        ))}
      </section>

      <SectionHeader id="industries" eyebrow="Industries" title="Built around the way your business actually runs" />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 md:grid-cols-5 lg:px-10">
        {industries.map(([title, Icon]) => (
          <div key={title as string} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-blue-300 dark:border-white/10 dark:bg-white/[0.06]">
            <span className="grid size-12 place-items-center rounded-2xl bg-cyan-50 text-cyan-600 group-hover:bg-slate-950 group-hover:text-white dark:bg-white/10 dark:text-cyan-300">
              <Icon size={22} />
            </span>
            <span className="font-semibold">{title as string}</span>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-28 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
        {metrics.map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white/75 p-7 text-center shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
            <p className="text-4xl font-semibold tracking-normal text-slate-950 dark:text-white">
              <CountUp value={value} />
            </p>
            <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-300">{label}</p>
          </div>
        ))}
      </section>

      <SectionHeader id="process" eyebrow="Process" title="A precise delivery system from idea to launch" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="relative grid gap-4 md:grid-cols-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-400 md:block" />
          {process.map((step, index) => (
            <div key={step} className="relative rounded-2xl border border-slate-200 bg-white/75 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
              <span className="mb-6 grid size-12 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
                {index + 1}
              </span>
              <h3 className="font-semibold">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {index === 0 ? "Clarify goals" : index === 5 ? "Ship and support" : "Move with focus"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <SectionHeader id="portfolio" eyebrow="Portfolio" title="Product-grade work that moves business numbers" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                activeCategory === category
                  ? "border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950"
                  : "border-slate-200 bg-white/70 text-slate-600 hover:border-blue-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <motion.article layout key={project.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white/75 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
              <div className={cn("h-56 rounded-2xl bg-gradient-to-br p-5", project.gradient)}>
                <div className="h-full rounded-xl border border-white/35 bg-white/20 p-4 text-white backdrop-blur">
                  <div className="flex justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{project.category}</span>
                    <BarChart3 />
                  </div>
                  <div className="mt-16 h-16 rounded-xl bg-white/25" />
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <span className="h-8 rounded-lg bg-white/25" />
                    <span className="h-8 rounded-lg bg-white/25" />
                    <span className="h-8 rounded-lg bg-white/25" />
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{project.stack}</p>
                <p className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">{project.impact}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <SectionHeader id="testimonials" eyebrow="Testimonials" title="Clients choose us when the product has to feel serious" />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white/75 p-7 shadow-xl shadow-slate-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
          <AnimatePresence mode="wait">
            <motion.div key={testimonialIndex} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
              <div className="mb-5 flex gap-1 text-amber-400">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
              <p className="text-2xl leading-10 text-slate-800 dark:text-slate-100">&ldquo;{testimonials[testimonialIndex].review}&rdquo;</p>
              <div className="mt-7 flex items-center gap-4">
                <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 font-semibold text-white">{testimonials[testimonialIndex].photo}</div>
                <div>
                  <p className="font-semibold">{testimonials[testimonialIndex].name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-300">{testimonials[testimonialIndex].company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <SectionHeader id="technology" eyebrow="Technology" title="Modern stack, clean architecture, reliable delivery" />
      <section className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-5 sm:px-8 lg:px-10">
        {tech.map((item, index) => (
          <motion.div
            key={item}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.15 }}
            className="rounded-full border border-slate-200 bg-white/75 px-5 py-3 text-sm font-semibold shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.06]"
          >
            {item}
          </motion.div>
        ))}
      </section>

      <SectionHeader id="faq" eyebrow="FAQ" title="Clear answers before the first call" />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        {faqs.map(([question, answer], index) => (
          <div key={question} className="mb-3 overflow-hidden rounded-2xl border border-slate-200 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
            <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
              {question}
              {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            <AnimatePresence>
              {openFaq === index && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-5 pb-5 text-slate-600 dark:text-slate-300">
                  {answer}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-28 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-blue-500/20 sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(217,70,239,0.22),transparent_32%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold text-cyan-300">Final CTA</p>
              <h2 className="text-4xl font-semibold tracking-normal sm:text-5xl">Ready to Build Something Amazing?</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Bring your idea, workflow, or business problem. We will map the fastest path to a product that looks premium and works hard.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href="mailto:hello@fibetechnologies.example" className="rounded-full bg-white px-7 py-4 text-center font-semibold text-slate-950 transition hover:-translate-y-1">Schedule a Call</a>
              <a href="mailto:hello@fibetechnologies.example?subject=Free%20Quote" className="rounded-full border border-white/20 px-7 py-4 text-center font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10">Get Free Quote</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/60 px-5 py-12 backdrop-blur dark:border-white/10 dark:bg-white/[0.03] sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3 font-semibold"><span className="grid size-9 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950"><Zap size={18} /></span>{companyName}</div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">Premium software, apps, automations, and SaaS products for modern businesses.</p>
          </div>
          {[
            ["Services", "Software Development", "Mobile Apps", "ERP Systems", "AI Automation"],
            ["Company", "Process", "Portfolio", "Testimonials", "FAQ"],
            ["Contact", "hello@fibetechnologies.example", "+91 90000 00000", "LinkedIn  X  Instagram"],
          ].map(([heading, ...links]) => (
            <div key={heading}>
              <h3 className="mb-4 font-semibold">{heading}</h3>
              <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                {links.map((link) => <span key={link}>{link}</span>)}
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-sm text-slate-500">Copyright 2026 {companyName}. All rights reserved.</p>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-slate-950 text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}

function SectionHeader({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <section id={id} className="mx-auto max-w-4xl px-5 pb-10 pt-4 text-center sm:px-8 sm:pt-20 lg:px-10">
      <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-cyan-300">
        {eyebrow}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-balance text-3xl font-semibold leading-tight tracking-normal text-slate-950 dark:text-white sm:text-5xl">
        {title}
      </motion.h2>
    </section>
  );
}
