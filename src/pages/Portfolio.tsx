import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, Linkedin, Instagram } from "lucide-react";

import lumina from "@/assets/lumina_logo_v2.png";
import codeart from "@/assets/logo_codeart.png";
import grafenix from "@/assets/Logo_grafenix.jpg";
import paveiba from "@/assets/paveiba_logo.png";
import estimaAluguel from "@/assets/estima_aluguel.png";
import fotoHero from "@/assets/foto_hero.png";

const LINKEDIN = "https://www.linkedin.com/in/pedrobonelli/";
const INSTAGRAM = "https://www.instagram.com/bonelli.studio/";
const CV_URL = "./src/assets/curriculo-pedro.pdf";

type Category = "todos" | "design" | "tecnologia";

const filters: { id: Category; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "design", label: "Design" },
  { id: "tecnologia", label: "Tecnologia" },
];

type Project = {
  title: string;
  categories: Exclude<Category, "todos">[];
  summary: string;
  tags: string[];
  image?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "CodeArt",
    categories: ["design", "tecnologia"],
    summary: "Agência de design e desenvolvimento.",
    tags: ["Marca", "Sistema visual"],
    image: codeart,
    featured: true,
  },
  {
    title: "Lumina",
    categories: ["design", "tecnologia"],
    summary: "Projeto completo de branding e interface para a Lumina",
    tags: ["Design × Tecnologia"],
    image: lumina,
  },
  {
    title: "Vale Paveíba",
    categories: ["design"],
    summary: "Vale do Paveíba: identidade visual, concepção de MVPs, gestão do produto e operação da presença digital.",
    tags: ["Identidade visual", "Gráfico"],
    image: paveiba,
  },
  {
    title: "Grafenix",
    categories: ["design"],
    summary: "Projeto visual da Grafenix Design Studio: definição da identidade visual e elaboração de materiais digitais.",
    tags: ["Packaging", "Pré-impressão"],
    image: grafenix,
  },
  {
    title: "Estima Aluguel",
    categories: ["tecnologia"],
    summary: "Modelo de previsão de preço do aluguel.",
    tags: ["Web", "Front-end"],
    image: estimaAluguel,
  },
  {
    title: "Projetos acadêmicos",
    categories: ["tecnologia"],
    summary: "Trabalhos de programação e computação ligados ao curso de Ciência e Tecnologia na UNIFESP.",
    tags: ["Acadêmico", "UNIFESP"],
  },
];

const tools = [
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Figma",
  "Python",
  "C",
  "Git",
];

const milestones = [
  {
    year: "2024",
    title: "Técnico em Multimídia",
    description: "SENAI",
  },
  {
    year: "2024",
    title: "CodeArt",
    description: "Agência de design e desenvolvimento digital.",
  },
  {
    year: "2025",
    title: "SP Skills",
    description: "Design gráfico.",
  },
  {
    year: "2026",
    title: "Computação",
    description: "UNIFESP",
  },
];

const nav = [
  ["Projetos", "projetos"],
  ["Sobre", "sobre"],
  ["Currículo", "curriculo"],
  ["Contato", "contato"],
] as const;

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Comp>
  );
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono-ui text-[11px] uppercase tracking-[0.2em] text-[#AAB6CC]">
      <span className="text-[#2878FF]">{index}</span> — {children}
    </p>
  );
}

function ProjectCard({ p, i, isBento }: { p: Project; i: number; isBento: boolean }) {
  const categoryLabel = p.tags.includes("Acadêmico")
    ? "Acadêmico"
    : p.categories.length > 1
      ? "Design · Tecnologia"
      : p.categories[0] === "design"
        ? "Design"
        : "Tecnologia";

  const featured = Boolean(p.featured && isBento);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col overflow-hidden border transition-all duration-300 ${featured
        ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 border-[#2878FF]/30 bg-[#0E1B33] hover:border-[#2878FF]/60 hover:bg-[#122240]"
        : "border-[#E5ECF8]/10 bg-[#0B1425] hover:border-[#2878FF]/45 hover:bg-[#101C30]"
        }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-[#080D18] ${featured ? "flex-1 min-h-[240px] sm:min-h-[300px] lg:min-h-0" : "aspect-[16/10]"
          }`}
      >
        {p.image ? (
          <>
            <img
              src={p.image}
              alt={`Projeto ${p.title}`}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[0.18] transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${featured ? "from-[#0E1B33]/85" : "from-[#0B1425]/85"
                }`}
            />
          </>
        ) : (
          <div className="tech-grid relative flex h-full w-full items-end p-5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(40,120,255,0.14),transparent_65%)]"
            />
            <svg
              aria-hidden
              viewBox="0 0 120 120"
              fill="none"
              className="pointer-events-none absolute right-3 top-3 h-16 w-16 text-[#8DBAFF]/15 transition-colors duration-300 group-hover:text-[#2878FF]/35"
            >
              <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="1" />
              <path d="M60 8V112M8 60H112" stroke="currentColor" strokeWidth="0.75" />
            </svg>
            <span className="relative font-mono-ui text-[10px] uppercase tracking-[0.2em] text-[#8DBAFF]/80">
              {p.tags[0]}
            </span>
          </div>
        )}
      </div>

      <div className={`flex flex-col ${featured ? "p-6 sm:p-7" : "flex-1 p-5"}`}>
        <span className="inline-flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[0.18em] text-[#8DBAFF]/85">
          <span className="h-1.5 w-1.5 bg-[#2878FF]" aria-hidden />
          {categoryLabel}
        </span>
        <h3
          className={`mt-2 font-semibold tracking-[-0.02em] text-[#E5ECF8] transition-colors duration-300 group-hover:text-[#8DBAFF] ${featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
        >
          {p.title}
        </h3>
        <p
          className={`mt-1.5 text-sm leading-relaxed text-[#AAB6CC] ${featured ? "max-w-lg line-clamp-3" : "line-clamp-2"
            }`}
        >
          {p.summary}
        </p>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Category>("todos");

  const visible = useMemo(
    () => (active === "todos" ? projects : projects.filter((p) => p.categories.includes(active))),
    [active],
  );

  return (
    <div className="portfolio min-h-screen antialiased">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm font-semibold tracking-tight"
          >
            Pedro Bonelli
          </button>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {nav.map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </button>
            ))}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-80"
            >
              LinkedIn
            </a>
          </nav>
          <button
            onClick={() => scrollTo("contato")}
            className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-foreground md:hidden"
          >
            Contato
          </button>
        </div>
      </header>

      <main className="relative bg-[#080D18]">
        {/* 01 · Hero */}
        <section className="relative overflow-hidden px-6 pt-32 sm:pt-40 md:pt-48 pb-0">
          <div aria-hidden className="tech-grid tech-grid-fade pointer-events-none absolute inset-0" />
          {/* Ambient navy-blue radial lighting fading cleanly before bottom */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_72%_34%,rgba(40,120,255,0.14),rgba(11,20,37,0.48)_44%,transparent_72%)]"
          />
          {/* Subtle geometric background linework */}
          <svg
            aria-hidden
            viewBox="0 0 1200 720"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="920" cy="360" r="290" stroke="#8DBAFF" strokeWidth="1" />
            <circle cx="920" cy="360" r="210" stroke="#2878FF" strokeWidth="0.75" strokeDasharray="4 6" />
            <path d="M120 0L460 720" stroke="#8DBAFF" strokeWidth="0.75" />
          </svg>
          {/* Smooth bottom fade into continuous base color */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#080D18]"
          />

          <div className="relative mx-auto max-w-[1240px]">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Editorial / Typographic Column */}
              <div className="pb-12 sm:pb-16 md:pb-20 lg:col-span-7 lg:pb-24">
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2.5 font-mono-ui text-[11px] uppercase tracking-[0.22em] text-[#8DBAFF]/85"
                >
                </motion.p>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[4.75rem]"
                >
                  <span className="font-normal text-[#AAB6CC]">Olá, sou</span>{" "}
                  <span className="text-[#E5ECF8]">
                    Pedro Bonelli<span className="text-[#2878FF]">.</span>
                  </span>
                </motion.h1>

                <motion.h2
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 text-xl font-medium tracking-[-0.025em] text-[#E5ECF8]/90 sm:text-2xl md:text-[1.65rem] leading-snug"
                >
                  Designer e desenvolvedor{" "}
                  <span className="text-[#8DBAFF]">em formação.</span>
                </motion.h2>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-7 sm:mt-8"
                >
                  <p className="max-w-xl text-base leading-relaxed text-[#AAB6CC] sm:text-lg">
                    Criando produtos digitais, experiências web e soluções visuais na interseção entre design e tecnologia.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => scrollTo("projetos")}
                      className="inline-flex h-11 items-center justify-center rounded-none bg-[#2878FF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#2878FF]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2878FF]"
                    >
                      Ver projetos
                      <ArrowDown className="ml-2 h-4 w-4" />
                    </button>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center justify-center rounded-none border border-[#8DBAFF]/25 bg-transparent px-6 text-sm font-medium text-[#E5ECF8] transition-colors hover:border-[#2878FF]/60 hover:bg-[#101C30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2878FF]"
                    >
                      LinkedIn
                      <ArrowUpRight className="ml-2 h-4 w-4 text-[#8DBAFF]" />
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Portrait Column */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-end justify-center self-end lg:col-span-5 lg:justify-end"
              >
                <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[450px]">
                  {/* Soft blue studio lighting behind portrait (contained above bottom edge) */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-6 inset-x-0 bottom-12 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(40,120,255,0.24)_0%,rgba(11,20,37,0.36)_46%,transparent_72%)] blur-2xl"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-[48%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8DBAFF]/12"
                  />
                  <img
                    src={fotoHero}
                    alt="Pedro Bonelli"
                    className="relative block h-auto w-full object-contain pointer-events-none select-none"
                    loading="eager"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02 · Sobre mim (Trajetória, Formação, Pilares & Ferramentas integrados) */}
        <section
          id="sobre"
          className="relative bg-gradient-to-b from-[#080D18] via-[#0B1425]/85 to-[#080D18] px-6 py-24 md:py-32"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_42%_at_18%_38%,rgba(40,120,255,0.08),transparent_70%)]"
          />
          <svg
            aria-hidden
            viewBox="0 0 1200 540"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
            preserveAspectRatio="xMidYMid slice"
          >
            <path d="M0 440C300 360 540 140 1200 200" stroke="#8DBAFF" strokeWidth="1" />
            <circle cx="1050" cy="110" r="150" stroke="#2878FF" strokeWidth="0.75" />
          </svg>

          <div className="relative mx-auto max-w-[1240px] space-y-20 md:space-y-24">
            {/* Apresentação & Trajetória */}
            <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-16 lg:gap-20">
              <Reveal>
                <SectionLabel index="01">Sobre mim</SectionLabel>
              </Reveal>

              <div className="space-y-14 sm:space-y-16">
                <Reveal delay={0.06}>
                  <div className="max-w-3xl space-y-5">
                    <p className="text-xl font-medium leading-[1.45] tracking-[-0.022em] text-[#E5ECF8] sm:text-2xl md:text-[1.75rem]">
                      Sou Pedro Bonelli, estudante de Ciência e Tecnologia na UNIFESP, com formação técnica em Multimídia pelo SENAI.
                    </p>
                    <p className="text-base leading-relaxed text-[#AAB6CC] sm:text-lg">
                      Minha trajetória começou no design gráfico, identidade visual e criação digital, e hoje se expande com a computação para desenvolver produtos e experiências web que unem criatividade e tecnologia. Também criei a <span className="text-[#E5ECF8]">CodeArt</span>, iniciativa para colocar projetos de design e desenvolvimento em prática.
                    </p>
                  </div>
                </Reveal>

                {/* Linha do tempo cronológica */}
                <Reveal delay={0.12}>
                  <div className="relative">
                    <div
                      aria-hidden
                      className="hidden md:block absolute top-0 inset-x-0 h-px bg-gradient-to-r from-[#2878FF]/45 via-[#8DBAFF]/20 to-transparent"
                    />
                    <div
                      aria-hidden
                      className="md:hidden absolute left-[3px] top-2 bottom-2 w-px bg-gradient-to-b from-[#2878FF]/45 via-[#8DBAFF]/20 to-transparent"
                    />

                    <div className="grid gap-8 md:grid-cols-4 md:gap-6 lg:gap-8">
                      {milestones.map((m) => (
                        <div key={m.title} className="relative pl-7 md:pl-0 md:pt-6">
                          <span
                            aria-hidden
                            className="absolute left-0 top-1.5 h-2 w-2 bg-[#2878FF] ring-4 ring-[#2878FF]/15 md:top-0 md:-translate-y-1/2"
                          />
                          <span className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-[#8DBAFF]/85">
                            {m.year}
                          </span>
                          <h3 className="mt-1 text-base font-semibold tracking-[-0.015em] text-[#E5ECF8] sm:text-lg">
                            {m.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#AAB6CC] sm:text-sm">
                            {m.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Pilares: Design × Tecnologia */}
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["Pensamento visual", "Composição, tipografia e hierarquia aplicados a produtos digitais."],
                ["Programação", "Formação em computação para construir o que é desenhado."],
                ["Experiência do usuário", "Resolver problemas reais com clareza e intenção."],
              ].map(([title, body], i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div className="h-full bg-[#101C30]/55 p-6 transition-colors duration-300 hover:bg-[#101C30]">
                    <span className="font-mono-ui text-[11px] text-[#2878FF]">
                      0{i + 1}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#E5ECF8]">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#AAB6CC]">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Ferramentas & Currículo integrados */}
            <div
              id="curriculo"
              className="flex flex-col gap-8 pt-2 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="space-y-3">
                <p className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-[#8DBAFF]/80">
                  Ferramentas & Tecnologias
                </p>
                <ul className="flex flex-wrap items-center gap-2.5">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="bg-[#101C30]/75 px-3 py-1.5 font-mono-ui text-[12px] tracking-[0.03em] text-[#AAB6CC]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={CV_URL}
                download
                className="inline-flex h-11 w-fit shrink-0 items-center justify-center rounded-none border border-[#8DBAFF]/25 bg-[#101C30]/60 px-6 text-sm font-medium text-[#E5ECF8] transition-colors hover:border-[#2878FF] hover:bg-[#2878FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2878FF]"
              >
                <Download className="mr-2 h-4 w-4" />
                Baixar currículo
              </a>
            </div>
          </div>
        </section>

        {/* 03 · Projetos */}
        <section id="projetos" className="relative overflow-hidden bg-[#080D18] px-6 py-24 md:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_78%_18%,rgba(40,120,255,0.08),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-[1240px]">
            <Reveal>
              <SectionLabel index="02">Projetos</SectionLabel>
            </Reveal>

            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal delay={0.05}>
                <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] text-[#E5ECF8] sm:text-5xl">
                  Trabalhos de design e projetos de tecnologia.
                </h2>
              </Reveal>

              <div role="tablist" aria-label="Filtrar projetos" className="flex items-center gap-6">
                {filters.map((f) => {
                  const on = active === f.id;
                  return (
                    <button
                      key={f.id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(f.id)}
                      className={`relative pb-2 font-mono-ui text-[11px] uppercase tracking-[0.18em] transition-colors ${on ? "text-[#E5ECF8]" : "text-[#AAB6CC] hover:text-[#E5ECF8]"
                        }`}
                    >
                      {f.label}
                      {on && (
                        <motion.span
                          layoutId="filter-underline"
                          className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#2878FF]"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(270px,auto)]"
            >
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <ProjectCard key={p.title} p={p} i={i} isBento={active === "todos"} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 04 · Contato */}
        <section
          id="contato"
          className="relative overflow-hidden bg-gradient-to-b from-[#080D18] to-[#0B1425] px-6 py-24 md:py-32"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_0%,rgba(40,120,255,0.1),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-[1240px]">
            <SectionLabel index="03">Contato</SectionLabel>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-[#E5ECF8] sm:text-6xl md:text-7xl">
                Vamos criar algo?
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AAB6CC]">
                Aberto a projetos, colaborações e oportunidades profissionais. Pode entrar em contato por qualquer um dos canais abaixo.
              </p>
            </Reveal>

            <ul className="mt-12 space-y-2">
              {[
                { label: "LinkedIn", value: "Perfil profissional", href: LINKEDIN, icon: Linkedin, primary: true },
                { label: "Instagram", value: "Trabalhos e processo", href: INSTAGRAM, icon: Instagram },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-5 bg-[#0B1425]/60 px-5 py-5 transition-colors hover:bg-[#101C30]"
                  >
                    <l.icon
                      className={`h-4 w-4 ${l.primary ? "text-[#2878FF]" : "text-[#AAB6CC] group-hover:text-[#8DBAFF]"}`}
                      aria-hidden
                    />
                    <span
                      className={`font-semibold tracking-[-0.02em] text-[#E5ECF8] ${l.primary ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                        }`}
                    >
                      {l.label}
                    </span>
                    <span className="hidden text-sm text-[#AAB6CC] sm:inline">{l.value}</span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-[#AAB6CC] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#8DBAFF]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1425] px-6 py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#AAB6CC]/80 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pedro Bonelli</span>
          <span>Design · Tecnologia</span>
        </div>
      </footer>
    </div>
  );
}
