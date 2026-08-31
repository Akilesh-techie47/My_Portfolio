import { portfolio, type ZoneId } from "@/data/portfolio";
import { Mail, Github, Linkedin, MessageCircle, ExternalLink } from "lucide-react";

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.2em] text-autumn";

export function AboutContent() {
  return (
    <div className="space-y-4">
      {portfolio.about.map((p) => (
        <p key={p} className="text-ink-mist">
          {p}
        </p>
      ))}
      <div className="grid gap-3 sm:grid-cols-2">
        {portfolio.stats.map((s) => (
          <div key={s} className="organic-card border border-line bg-moss/50 p-4 text-sm font-semibold text-forest">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {Object.entries(portfolio.skills).map(([group, items]) => (
        <div key={group} className="organic-card border border-line bg-card p-5">
          <p className={eyebrow}>{group}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-mist">
            {items.map((i) => (
              <li key={i} className="flex gap-2">
                <span className="text-gold">▸</span>
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProjectsContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {portfolio.projects.map((p) => (
        <article
          key={p.title}
          className={`organic-card border border-line bg-card p-5 transition-all hover:border-autumn hover:bg-card/80 ${
            p.link ? "cursor-pointer" : ""
          }`}
        >
          {p.link ? (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:no-underline"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-forest">{p.title}</h3>
                <ExternalLink className="size-4 shrink-0 text-autumn" />
              </div>
              <p className="mt-2 text-sm text-ink-mist">{p.desc}</p>
            </a>
          ) : (
            <>
              <h3 className="font-semibold text-forest">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-mist">{p.desc}</p>
            </>
          )}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-canopy px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-mist"
              >
                {t}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

export function AchievementsContent() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {portfolio.achievements.map((a) => (
        <li
          key={a.title}
          className="organic-card flex items-center gap-3 border border-line bg-card p-4 text-sm font-medium text-forest"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold/25 text-gold">★</span>
          {a.title}
        </li>
      ))}
    </ul>
  );
}

export function TimelineContent() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className={eyebrow}>Experience</p>
        <div className="mt-4 space-y-5 border-l border-line pl-5">
          {portfolio.experience.map((e) => (
            <div key={e.title} className="relative">
              <span className="absolute -left-[27px] top-2 size-2.5 rounded-full bg-autumn" />
              <p className="font-mono text-[11px] text-ink-mist">{e.date}</p>
              <h4 className="font-semibold text-forest">{e.title}</h4>
              <p className="text-sm text-forest-leaf">{e.org}</p>
              <p className="mt-1 text-sm text-ink-mist">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className={eyebrow}>Education</p>
        <div className="mt-4 space-y-5 border-l border-line pl-5">
          {portfolio.education.map((e) => (
            <div key={e.title} className="relative">
              <span className="absolute -left-[27px] top-2 size-2.5 rounded-full bg-gold" />
              <p className="font-mono text-[11px] text-ink-mist">{e.date}</p>
              <h4 className="font-semibold text-forest">{e.title}</h4>
              <p className="text-sm text-forest-leaf">{e.org}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactContent() {
  const { email, linkedin, github, whatsapp } = portfolio.contact;
  const links = [
    { icon: Mail, label: email, href: `mailto:${email}` },
    { icon: Linkedin, label: "LinkedIn", href: linkedin },
    { icon: Github, label: "GitHub", href: github },
    { icon: MessageCircle, label: "WhatsApp", href: whatsapp },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {links.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="organic-card flex items-center gap-3 border border-line bg-card p-4 text-sm font-medium text-forest transition-colors hover:bg-moss/60"
        >
          <Icon className="size-4 text-autumn" />
          <span className="truncate">{label}</span>
        </a>
      ))}
    </div>
  );
}

export function PlazaContent() {
  return (
    <div className="space-y-3">
      <p className="text-ink-mist">{portfolio.tagline}</p>
      <p className="font-mono text-xs uppercase tracking-widest text-forest-leaf">
        Drive to any marked zone to open its section.
      </p>
    </div>
  );
}

export function ZoneSection({ id }: { id: ZoneId }) {
  switch (id) {
    case "about":
      return <AboutContent />;
    case "skills":
      return <SkillsContent />;
    case "projects":
      return <ProjectsContent />;
    case "achievements":
      return <AchievementsContent />;
    case "timeline":
      return <TimelineContent />;
    case "contact":
      return <ContactContent />;
    default:
      return <PlazaContent />;
  }
}
