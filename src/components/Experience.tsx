import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import {
  ArrowUpRight,
  Globe2,
  Check,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

export default function Experience() {
  const { experiences } = portfolioData;
  return (
    <section id="experience" className="portfolio-section bg-theme-section border-t border-theme-interaction/[0.07]">
      <div className="portfolio-container">
        <header className="section-heading">
          <div className="section-kicker">Career trajectory</div>
          <h2 className="section-title">Professional experience</h2>
          <p className="section-description">
            From market research and international prospecting to partner coordination and IT procurement opportunities.
          </p>
        </header>
        <nav aria-label="Jump to professional role" className="mb-9 flex flex-wrap gap-2.5">
          {experiences.map((role) => (
            <a key={role.id} href={`#career-${role.id}`} className="career-jump">
              {role.company} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ))}
        </nav>
        <div className="career-timeline">
          {experiences.map((exp) => {
            const isCurrent = exp.duration.includes("Present");
            return (
              <article data-reveal id={`career-${exp.id}`} key={exp.id} className="career-entry">
                <aside className="career-meta">
                  <span className={`career-dot ${isCurrent ? "career-dot-current" : ""}`} aria-hidden />
                  <div className="flex items-center gap-3 md:items-start md:flex-col">
                    <div className="company-logo">
                      <Image src={exp.logo} alt={`${exp.company} logo`} width={120} height={60} className="max-h-10 w-auto max-w-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-theme-ink lg:text-2xl">{exp.company}</h3>
                      <a href={exp.website} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-theme-muted hover:text-theme-accent">
                        Company website <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      </a>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-theme-muted md:flex-col">
                    <span className="inline-flex items-start gap-2">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-theme-accent" aria-hidden />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-start gap-2">
                      <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-theme-accent" aria-hidden />
                      {exp.marketFocus}
                    </span>
                  </div>
                </aside>
                <div className={`career-card ${isCurrent ? "career-current" : ""}`}>
                  {isCurrent && (
                    <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-theme-accent/25 bg-theme-blue-tint/25 px-3 py-1.5 text-xs font-semibold text-theme-accent">
                      <span className="h-2 w-2 rounded-full bg-theme-success" /> Current position
                    </div>
                  )}
                  <h4 className="career-role">{exp.designation}</h4>
                  <p className="mt-4 text-base leading-relaxed text-theme-secondary sm:text-[17px]">{exp.description}</p>

                  {exp.earlierRoles && exp.earlierRoles.length > 0 && (
                    <div className="mt-6 rounded-xl border border-theme-interaction/10 bg-theme-interaction/[0.025] p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-theme-success">
                        <TrendingUp className="h-4 w-4" aria-hidden /> Internal career progression
                      </div>
                      {exp.earlierRoles.map((role) => (
                        <div key={role.title} className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                          <span className="font-medium text-theme-ink">{role.title}</span>
                          <span className="text-theme-muted">{role.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 border-t border-theme-interaction/10 pt-6">
                    <h5 className="text-sm font-semibold text-theme-ink">Key responsibilities &amp; scope</h5>
                    <ul className="mt-4 grid gap-x-7 gap-y-3 sm:grid-cols-2">
                      {exp.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex items-start gap-2.5 text-sm leading-relaxed text-theme-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-theme-accent" aria-hidden />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-theme-interaction/10 pt-5">
                    <h5 className="mb-3 text-sm font-semibold text-theme-ink">Core skills</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span key={skill} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
