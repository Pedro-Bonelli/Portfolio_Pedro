import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Linkedin, Instagram, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

import workIdentity from "@/assets/work-identity.jpg";
import workPackaging from "@/assets/work-packaging.jpg";
import workTypography from "@/assets/work-typography.jpg";
import workSystem from "@/assets/work-system.jpg";

const CONTACT_EMAIL = "contato@pedrobonelli.design";

const floatingCards = [
  { label: "Visual Identity", note: "Marks, systems, applications", pos: "md:top-4 md:left-0", delay: 0 },
  { label: "Packaging & Pre-press", note: "Dielines, CMYK, Pantone", pos: "md:top-10 md:right-0", delay: 0.1 },
  { label: "Typography", note: "Type selection & hierarchy", pos: "md:bottom-6 md:left-8", delay: 0.2 },
  { label: "Brand Systems", note: "Guidelines & governance", pos: "md:bottom-0 md:right-10", delay: 0.3 },
];

const expertise = [
  {
    title: "Visual identity",
    body: "Construction of marks, grids and logo variations, with defined clear space, minimum sizes and application rules across print and digital media.",
  },
  {
    title: "Typography",
    body: "Type selection, pairing and hierarchy. Definition of scales, tracking and optical adjustments for editorial, signage and packaging contexts.",
  },
  {
    title: "Packaging & dielines",
    body: "Structural layout over supplied or built dielines, with bleed, safety margins, folds and glue areas verified before release.",
  },
  {
    title: "Colour management",
    body: "Work in CMYK and Pantone references, with ink limits, overprint and spot colour separations aligned to the printing process.",
  },
  {
    title: "Pre-press preparation",
    body: "Final artwork closing: resolution checks, embedded profiles, fonts outlined, marks and proofs prepared for production.",
  },
  {
    title: "Design systems",
    body: "Documentation of visual standards — colour, type, layout and imagery — so teams and suppliers reproduce the identity consistently.",
  },
];

const projects = [
  {
    image: workIdentity,
    title: "Monogram identity programme",
    kind: "Visual identity",
    year: "2025",
    body: "A restrained monogram system with embossed stationery, defined construction grid and a reduced palette for consistent reproduction.",
  },
  {
    image: workPackaging,
    title: "Essentials packaging line",
    kind: "Packaging & pre-press",
    year: "2025",
    body: "Carton range developed over structural dielines, with typographic hierarchy for regulatory copy and separations prepared for offset.",
  },
  {
    image: workTypography,
    title: "Editorial type specimen",
    kind: "Typography",
    year: "2024",
    body: "Type scale and specimen spreads documenting display, headline and body settings, with optical sizing notes for print.",
  },
  {
    image: workSystem,
    title: "Brand guidelines volume",
    kind: "Brand systems",
    year: "2024",
    body: "Guidelines covering grid, colour references, logo construction and permitted variations, prepared for internal and supplier use.",
  },
];

const links = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  { label: "LinkedIn", value: "/in/pedrobonelli", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Behance / Instagram", value: "@pedrobonelli.design", href: "https://www.instagram.com/", icon: Instagram },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Portfolio() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject || "Project inquiry",
    )}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email client to send the inquiry.");
  };

  return (
    <div className="portfolio min-h-screen antialiased">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm font-semibold tracking-[-0.01em]"
          >
            Pedro Henrique Bonelli Silva
          </button>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {[
              ["Expertise", "expertise"],
              ["Projects", "projects"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-foreground transition-colors">
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-36 pb-24 md:pt-44 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, hsl(var(--primary) / 0.12), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full glass-panel px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground"
          >
            Multimedia Designer &amp; Visual Identity
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-8 text-balance-tight text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl md:text-7xl"
          >
            Crafting timeless visual identities and design systems.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Specialized in graphic design, visual identity creation, typography, and pre-press
            packaging preparation. Delivering clean, functional, and impactful design solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-10"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("projects")}
              className="rounded-full px-7 h-12 text-sm font-medium"
            >
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          {/* Floating discipline cards */}
          <div className="relative mt-16 md:mt-24 md:h-64">
            <div className="grid grid-cols-2 gap-3 md:block">
              {floatingCards.map((c) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + c.delay }}
                  className={`glass-panel rounded-2xl px-4 py-4 text-left md:absolute md:w-56 ${c.pos}`}
                >
                  <p className="text-sm font-semibold tracking-[-0.01em]">{c.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="border-t hairline px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">About</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                Design delivered to production standard.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Pedro Henrique Bonelli Silva is a multimedia designer working across visual identity,
                editorial and packaging. The practice covers the full path from concept to final
                artwork — form, typography and colour resolved with the printing process in mind.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {expertise.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="glass-panel rounded-2xl p-6"
                >
                  <h3 className="text-base font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t hairline px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Selected projects</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
            Identity, packaging and editorial work.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group glass-panel overflow-hidden rounded-3xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1200}
                    height={912}
                    className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    <span>{p.kind}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-3 flex items-center gap-2 text-xl font-semibold tracking-[-0.02em]">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t hairline px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
              Available for design commissions.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              For project inquiries, briefs or collaboration, please use the form or the channels
              listed below. Responses are usually sent within two business days.
            </p>

            <div className="mt-8 space-y-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 transition-colors hover:bg-accent"
                >
                  <l.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm">{l.value}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs text-muted-foreground">Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 bg-transparent"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="mt-1.5 bg-transparent"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Subject</label>
              <Input
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Visual identity, packaging, editorial…"
                className="mt-1.5 bg-transparent"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Message</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Scope, deliverables and timeline."
                rows={6}
                className="mt-1.5 bg-transparent"
              />
            </div>
            <Button type="submit" className="w-full rounded-full h-11">
              <Send className="mr-2 h-4 w-4" />
              Send inquiry
            </Button>
          </form>
        </div>
      </section>

      <footer className="border-t hairline px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pedro Henrique Bonelli Silva</span>
          <span>Multimedia design · Visual identity · Pre-press</span>
        </div>
      </footer>
    </div>
  );
}
