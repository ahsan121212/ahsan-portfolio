import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { meetingBookingUrl } from "@/data/booking";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Download,
  Globe2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export default function Hero() {
  const { personal, experiences } = portfolioData;
  const current = experiences.find((role) => role.duration.includes("Present"));
  return (
    <section className="hero-section relative overflow-hidden" aria-label="Introduction">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="ambient-wash ambient-wash-indigo" />
        <div className="ambient-wash ambient-wash-cyan" />
        <div className="ambient-rings" />
        <div className="ambient-grain" />
      </div>
      <div className="portfolio-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:gap-14 xl:gap-20">
          <div className="hero-intro min-w-0">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-theme-secondary">
              <span className="hero-signal h-2 w-2 rounded-full bg-blue-500 ring-4 ring-blue-500/10" />
              {personal.positioning}
            </div>
            <h1 className="hero-name mt-5 text-theme-ink">{personal.name}</h1>
            <h2 className="hero-headline mt-5 text-theme-ink">
              Connecting business opportunities with <span className="hero-accent">technology.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-theme-secondary sm:text-lg">
              {personal.introShort}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={meetingBookingUrl} target="_blank" rel="noopener noreferrer" className="primary-action">
                <CalendarDays className="h-[18px] w-[18px] shrink-0" aria-hidden /> Book a Meeting
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
              <a href="#experience" className="secondary-action">
                Explore my experience <ArrowDownRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
              </a>
              <a href={personal.cvFile} download="Muhammad-Ahsan-Business-Development-CV.pdf" className="secondary-action">
                <Download className="h-4 w-4" aria-hidden /> Download CV
              </a>
              <a href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn" className="hero-social">
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
            <a href="#contact" className="mt-6 inline-flex max-w-full items-center gap-2 text-sm leading-relaxed text-theme-muted hover:text-theme-accent transition-colors">
              {personal.statusIndicator} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
          </div>
          <figure className="hero-portrait mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0">
            <div className="portrait-orbit" aria-hidden="true"><span /><span /></div>
            <div className="relative overflow-hidden rounded-[1.35rem] aspect-[4/5] bg-theme-panel">
              <Image src={personal.profileImage} alt="Muhammad Ahsan Arshad" fill priority sizes="(max-width: 1024px) 360px, 390px" className="object-cover object-top" />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-4 text-sm">
              <span className="font-semibold text-theme-ink">Muhammad Ahsan Arshad</span>
              <span className="inline-flex items-center gap-1.5 text-theme-muted"><MapPin className="h-3.5 w-3.5" aria-hidden /> Lahore, PK</span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-summary mt-10 grid lg:grid-cols-3 lg:mt-14">
          {current && (
            <a href="#experience" className="hero-summary-item group">
              <span className="summary-label"><span className="h-2 w-2 rounded-full bg-theme-success" /> Current role</span>
              <span className="summary-main">{current.company}</span>
              <span className="summary-detail">{current.designation}</span>
              <ArrowUpRight className="summary-arrow" aria-hidden />
            </a>
          )}
          <a href="#industries" className="hero-summary-item group">
            <span className="summary-label"><Globe2 className="h-4 w-4 text-theme-accent" aria-hidden /> Market exposure</span>
            <span className="summary-main">US · Saudi Arabia · Global</span>
            <span className="summary-detail">International B2B and IT procurement</span>
            <ArrowUpRight className="summary-arrow" aria-hidden />
          </a>
          <a href="#education" className="hero-summary-item group">
            <span className="summary-label"><GraduationCap className="h-4 w-4 text-theme-accent" aria-hidden /> Technical foundation</span>
            <span className="summary-main">Software Engineering</span>
            <span className="summary-detail">Business insight with technical literacy</span>
            <ArrowUpRight className="summary-arrow" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
