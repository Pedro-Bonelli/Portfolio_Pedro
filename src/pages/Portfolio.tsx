import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, Linkedin, Instagram } from "lucide-react";

import workIdentity from "@/assets/work-identity.jpg";
import workPackaging from "@/assets/work-packaging.jpg";
import workTypography from "@/assets/work-typography.jpg";
import workSystem from "@/assets/work-system.jpg";
import fotoHero from "@/assets/foto_hero.png";

const EMAIL = "contato@pedrobonelli.design";
const LINKEDIN = "https://www.linkedin.com/";
const INSTAGRAM = "https://www.instagram.com/";
const CV_URL = "/curriculo-pedro-bonelli.pdf";

type Category = "todos" | "design" | "tecnologia";

const filters: { id: Category; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "design", label: "Design" },
  { id: "tecnologia", label: "Tecnologia" },
];

type Project = {
  title: string;
  category: Exclude<Category, "todos">;
  summary: string;
  tags: string[];
  image?: string;
  scale: "wide" | "tall" | "standard";
};

const projects: Project[] = [
  {
    title: "Vale Paveíba",
    category: "design",
    summary: "Projeto de design visual desenvolvido com foco em identidade e aplicações gráficas.",
    tags: ["Identidade visual", "Gráfico"],
    image: workIdentity,
    scale: "wide",
  },
  {
    title: "Identidades visuais",
    category: "design",
    summary: "Conjunto de marcas e sistemas visuais criados para diferentes contextos.",
    tags: ["Marca", "Sistema visual"],
    image: workSystem,
    scale: "standard",
  },
  {
    title: "Embalagens",
    category: "design",
    summary: "Trabalhos de embalagem com preparação de arte final para impressão.",
    tags: ["Packaging", "Pré-impressão"],
    image: workPackaging,
    scale: "standard",
  },
  {
    title: "Social media",
    category: "design",
    summary: "Peças e posts para redes sociais, com consistência tipográfica e de composição.",
    tags: ["Social", "Layout"],
    image: workTypography,
    scale: "tall",
  },
  {
    title: "Sites e experiências digitais",
    category: "tecnologia",
    summary: "Interfaces e páginas web construídas unindo design e código.",
    tags: ["Web", "Front-end"],
    scale: "standard",
  },
  {
    title: "Projetos de programação",
    category: "tecnologia",
    summary: "Projetos pessoais e exercícios práticos desenvolvidos durante a formação.",
    tags: ["Python", "C"],
    scale: "standard",
  },
  {
    title: "Projetos acadêmicos",
    category: "tecnologia",
    summary: "Trabalhos ligados ao curso de Ciência e Tecnologia na UNIFESP.",
    tags: ["Acadêmico", "UNIFESP"],
    scale: "wide",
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
    <p className="font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
      <span className="text-primary">{index}</span> — {children}
    </p>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const span =
    p.scale === "wide" ? "md:col-span-7" : p.scale === "tall" ? "md:col-span-5" : "md:col-span-6";
  const media = p.scale === "tall" ? "aspect-[4/5]" : "aspect-[16/10]";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${span}`}
    >
      <div className={`relative overflow-hidden bg-secondary ${media}`}>
        {p.image ? (
          <img
            src={p.image}
            alt={`Projeto ${p.title}`}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[0.25] transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        ) : (
          <div className="tech-grid flex h-full w-full items-end p-6">
            <span className="font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {p.tags[0]}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-6 border-t border-white/10 pt-4">
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">{p.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        </div>
        <span className="font-mono-ui shrink-0 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {p.tags.join(" · ")}
        </span>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Category>("todos");
  const visible = useMemo(
    () => (active === "todos" ? projects : projects.filter((p) => p.category === active)),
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

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-32 sm:pt-40 md:pt-48 pb-0">
          <div aria-hidden className="tech-grid tech-grid-fade pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1240px]">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Editorial / Typographic Column */}
              <div className="pb-12 sm:pb-16 md:pb-20 lg:col-span-7 lg:pb-24">
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="font-mono-ui text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
                >
                  Ciência e Tecnologia · UNIFESP
                </motion.p>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[4.75rem]"
                >
                  <span className="font-normal text-muted-foreground">Olá, sou</span>{" "}
                  <span className="text-foreground">Pedro Bonelli.</span>
                </motion.h1>

                <motion.h2
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 text-xl font-medium tracking-[-0.025em] text-foreground/90 sm:text-2xl md:text-[1.65rem] leading-snug"
                >
                  Designer e desenvolvedor em formação.
                </motion.h2>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-8"
                >
                  <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Criando produtos digitais, experiências web e soluções visuais na interseção entre design e tecnologia.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => scrollTo("projetos")}
                      className="inline-flex h-11 items-center justify-center rounded-none bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Ver projetos
                      <ArrowDown className="ml-2 h-4 w-4" />
                    </button>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center justify-center rounded-none border border-white/20 bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      LinkedIn
                      <ArrowUpRight className="ml-2 h-4 w-4" />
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
                  <img
                    src={fotoHero}
                    alt="Pedro Bonelli"
                    className="block h-auto w-full object-contain pointer-events-none select-none"
                    loading="eager"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trajetória */}
        <section className="relative border-t border-white/10 bg-[#07090e] px-6 py-24 md:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-16 lg:gap-20">
              <Reveal>
                <SectionLabel index="01">Trajetória</SectionLabel>
              </Reveal>

              <div className="space-y-16 sm:space-y-20">
                <Reveal delay={0.08}>
                  <p className="max-w-3xl text-xl font-medium leading-[1.45] tracking-[-0.022em] text-foreground/95 sm:text-2xl md:text-[1.85rem] lg:text-[2rem]">
                    Minha trajetória começou no curso técnico em Multimídia, onde desenvolvi habilidades em design, comunicação e criação visual. Hoje, com a graduação em Computação, amplio esse repertório para unir criatividade e tecnologia no desenvolvimento de soluções digitais que atendam a necessidades reais.
                  </p>
                </Reveal>

                {/* Linha do tempo cronológica */}
                <Reveal delay={0.16}>
                  <div className="relative">
                    {/* Linha conectora horizontal (desktop e tablet) */}
                    <div
                      aria-hidden
                      className="hidden md:block absolute top-0 inset-x-0 h-px bg-white/10"
                    />

                    {/* Linha conectora vertical (mobile) */}
                    <div
                      aria-hidden
                      className="md:hidden absolute left-[3px] top-2 bottom-2 w-px bg-white/10"
                    />

                    <div className="grid gap-8 md:grid-cols-4 md:gap-6 lg:gap-8">
                      {milestones.map((m) => (
                        <div
                          key={m.title}
                          className="relative pl-7 md:pl-0 md:pt-6"
                        >
                          {/* Marcador com acento azul sutil */}
                          <span
                            aria-hidden
                            className="absolute left-0 top-1.5 h-2 w-2 bg-primary md:top-0 md:-translate-y-1/2"
                          />

                          {/* Ano (subordinado ao título) */}
                          <span className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80">
                            {m.year}
                          </span>

                          {/* Título do marco */}
                          <h3 className="mt-1 text-base font-semibold tracking-[-0.015em] text-foreground sm:text-lg">
                            {m.title}
                          </h3>

                          {/* Descrição de apoio */}
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {m.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="rule-top px-6 py-20 md:py-28">
          <div className="mx-auto max-w-[1240px]">
            <Reveal>
              <SectionLabel index="02">Projetos selecionados</SectionLabel>
            </Reveal>

            <div className="mt-6 flex flex-col gap-8 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
              <Reveal delay={0.05}>
                <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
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
                      className={`relative pb-2 font-mono-ui text-[11px] uppercase tracking-[0.18em] transition-colors ${
                        on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f.label}
                      {on && (
                        <motion.span
                          layoutId="filter-underline"
                          className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-primary"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <ProjectCard key={p.title} p={p} i={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Skills strip */}
        <section className="rule-top px-6 py-10">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <SectionLabel index="03">Ferramentas</SectionLabel>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {tools.map((t) => (
                <li
                  key={t}
                  className="font-mono-ui text-[12px] tracking-[0.04em] text-muted-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured case — Lumina */}
        <section className="rule-top px-6 py-20 md:py-28">
          <div className="mx-auto max-w-[1240px]">
            <Reveal>
              <SectionLabel index="04">Case em destaque</SectionLabel>
            </Reveal>
            <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-16">
              <Reveal delay={0.05} className="md:col-span-7">
                <div className="relative overflow-hidden bg-secondary">
                  <img
                    src={workIdentity}
                    alt="Case Lumina"
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover grayscale-[0.2] transition-transform duration-[900ms] hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.12} className="md:col-span-5">
                <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">Lumina</h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  Projeto em desenvolvimento como case principal do portfólio, reunindo design e
                  tecnologia em um mesmo processo.
                </p>
                <ul className="mt-8 space-y-0">
                  {["Problema", "Conceito", "Processo", "Decisões de design", "Resultado", "Aprendizados"].map(
                    (step, i) => (
                      <li
                        key={step}
                        className="flex items-baseline gap-4 border-t border-white/10 py-3 last:border-b"
                      >
                        <span className="font-mono-ui text-[11px] text-primary">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm">{step}</span>
                      </li>
                    ),
                  )}
                </ul>
                <p className="mt-6 font-mono-ui text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Case study em preparação
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Design × Tecnologia */}
        <section className="rule-top relative overflow-hidden px-6 py-24 md:py-32">
          <div aria-hidden className="tech-grid tech-grid-fade pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1240px]">
            <SectionLabel index="05">Design × Tecnologia</SectionLabel>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {[
                ["Pensamento visual", "Composição, tipografia e hierarquia aplicados a produtos digitais."],
                ["Programação", "Formação em computação para construir o que é desenhado."],
                ["Experiência do usuário", "Resolver problemas reais com clareza e intenção."],
              ].map(([title, body], i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="border-t border-white/10 pt-5">
                    <h3 className="text-2xl font-semibold tracking-[-0.025em]">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className="rule-top px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[220px_1fr] md:gap-20">
            <Reveal>
              <SectionLabel index="06">Sobre</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground">
                <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
                  Sou Pedro Bonelli, estudante de Ciência e Tecnologia na UNIFESP, com formação
                  técnica em Multimídia.
                </p>
                <p>
                  Trabalho com design gráfico, identidade visual e criação digital, e venho
                  desenvolvendo projetos de programação ao longo da graduação.
                </p>
                <p>
                  Estou em formação e aberto a novos projetos, clientes e experiências
                  profissionais — aprendendo de forma contínua em cada trabalho.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CodeArt */}
        <section className="rule-top px-6 py-16">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionLabel index="07">Iniciativa</SectionLabel>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">CodeArt</h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Estúdio/agência digital criado por mim para desenvolver projetos de design e web na
              prática.
            </p>
          </div>
        </section>

        {/* Currículo */}
        <section id="curriculo" className="rule-top px-6 py-16">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionLabel index="08">Currículo</SectionLabel>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Formação, experiências e ferramentas em um documento.
              </p>
            </div>
            <a
              href={CV_URL}
              download
              className="inline-flex h-11 w-fit items-center justify-center rounded-none border border-white/20 bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download className="mr-2 h-4 w-4" />
              Baixar currículo
            </a>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="rule-top px-6 py-24 md:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionLabel index="09">Contato</SectionLabel>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl md:text-7xl">
                Vamos criar algo?
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                Aberto a projetos, colaborações e oportunidades profissionais. Pode entrar em
                contato por qualquer um dos canais abaixo.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-white/10">
              {[
                { label: "LinkedIn", value: "Perfil profissional", href: LINKEDIN, icon: Linkedin, primary: true },
                { label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
                { label: "Instagram", value: "Trabalhos e processo", href: INSTAGRAM, icon: Instagram },
              ].map((l) => (
                <li key={l.label} className="border-b border-white/10">
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-5 py-6 transition-colors hover:bg-secondary/50"
                  >
                    <l.icon
                      className={`h-4 w-4 ${l.primary ? "text-primary" : "text-muted-foreground"}`}
                      aria-hidden
                    />
                    <span
                      className={`font-semibold tracking-[-0.02em] ${
                        l.primary ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {l.label}
                    </span>
                    <span className="hidden text-sm text-muted-foreground sm:inline">{l.value}</span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="rule-top px-6 py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 font-mono-ui text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pedro Bonelli</span>
          <span>Design · Tecnologia · UNIFESP</span>
        </div>
      </footer>
    </div>
  );
}
