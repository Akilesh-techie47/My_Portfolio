import { portfolio } from "@/data/portfolio";
import {
  AboutContent,
  SkillsContent,
  ProjectsContent,
  AchievementsContent,
  TimelineContent,
  ContactContent,
} from "@/components/SectionContent";

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-autumn">{eyebrow}</p>
      <h2 className="mt-2 mb-8 text-3xl font-bold tracking-tight text-forest sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

export function ClassicPortfolio({ onSwitch }: { onSwitch: () => void }) {
  return (
    <div className="paper-grid min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-line bg-sand/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest">AD /</span>
          <nav className="hidden gap-6 text-sm text-ink-mist md:flex">
            {["about", "skills", "projects", "timeline", "achievements", "contact"].map((s) => (
              <a key={s} href={`#${s}`} className="capitalize transition-colors hover:text-autumn">
                {s}
              </a>
            ))}
          </nav>
          <button
            onClick={onSwitch}
            className="rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-forest-leaf"
          >
            Enter 3D Drive Mode
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        <section className="py-20">
          <div className="flex flex-col gap-12 sm:flex-row sm:items-start sm:gap-8">
            {/* Text Content */}
            <div className="flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-autumn">
                {portfolio.location}
              </p>
              <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight text-forest sm:text-7xl">
                {portfolio.name}
              </h1>
              <p className="mt-4 text-xl font-medium text-forest-leaf">{portfolio.role}</p>
              <p className="mt-6 max-w-2xl text-ink-mist">{portfolio.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className="rounded-full bg-autumn px-5 py-2.5 text-sm font-semibold text-destructive-foreground transition-opacity hover:opacity-90"
                >
                  Get in touch
                </a>
                <button
                  onClick={onSwitch}
                  className="rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-moss/60"
                >
                  Drive the 3D world
                </button>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex flex-shrink-0 justify-center sm:justify-end">
              <div className="relative h-48 w-48 overflow-hidden rounded-lg border-2 border-line shadow-lg">
                <img
                  src="/profile.jpg"
                  alt={portfolio.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="Who I am" title="About">
          <AboutContent />
        </Section>
        <Section id="skills" eyebrow="Toolkit" title="Skills">
          <SkillsContent />
        </Section>
        <Section id="projects" eyebrow="Selected work" title="Projects">
          <ProjectsContent />
        </Section>
        <Section id="timeline" eyebrow="Path so far" title="Experience & Education">
          <TimelineContent />
        </Section>
        <Section id="achievements" eyebrow="Recognition" title="Achievements">
          <AchievementsContent />
        </Section>
        <Section id="contact" eyebrow="Say hello" title="Contact">
          <ContactContent />
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-ink-mist">
        © {new Date().getFullYear()} {portfolio.name}
      </footer>
    </div>
  );
}
