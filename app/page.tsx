import { Suspense } from "react";
import PortfolioSkeleton, { ActivitySkeleton } from "@/components/PortfolioSkeleton";
import { getContent, getContributions, getFeaturedProjects, getPublishedProjects } from "@/lib/data";
import Link from "next/link";
import { GITHUB_USER, isHttps } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import Hero from "@/components/Hero";
import RichText from "@/components/RichText";
import GitHubActivity from "@/components/GitHubActivity";
import TechStack from "@/components/TechStack";
import ProjectsFilter from "@/components/ProjectsFilter";
import ContactForm from "@/components/ContactForm";
import BottomNav from "@/components/BottomNav";
import ExperienceTimeline from "@/components/ExperienceTimeline";

// Rebuilt at most every 5 minutes, and immediately after admin edits.
export const revalidate = 60;

export async function generateMetadata() {
  const { profile } = await getContent();
  const full = [profile.name, profile.name_accent].filter(Boolean).join(" ");
  return { title: `${full} — Portfolio`, description: profile.title };
}

export default function Home() {
  return (
    <Suspense fallback={<PortfolioSkeleton />}>
      <Portfolio />
    </Suspense>
  );
}

async function Activity({ profileUrl }: { profileUrl: string }) {
  const data = await getContributions(GITHUB_USER);
  return <GitHubActivity data={data} profileUrl={profileUrl} />;
}

const raad = {
  company: "Raad Technology",
  logo: "/raad-technology.jpg",
  location: "Borama, Somaliland",
  roles: [
    { title: "Chief Technology Officer (CTO)", months: 3 },
    { title: "Full-Stack Developer", months: 2 },
    { title: "Intern", months: 1 },
  ],
};

async function Portfolio() {
  const { profile, education, experience: entries, skills } = await getContent();
  const experience = entries.filter(item =>
    item.role?.trim().toLowerCase() !== "polling station chairman"
  );
  // Prefer managed entries if Raad is added through the dashboard later.
  const showRaad = !experience.some(item =>
    /^raad\s+technology$/i.test(item.company?.trim() ?? "")
  );
  const projects = await getFeaturedProjects();
  const allCount = (await getPublishedProjects()).length;


  return (
    <>
      {profile.photo_url && <PortfolioSkeleton initial />}
      <main id="main" className="portfolio-content">
        <section id="home"><Hero profile={profile} /></section>

        {profile.about && (
          <Reveal id="about" className="section">
            <h2 className="section__title">About Me</h2>
            <div className="about__text"><RichText text={profile.about} /></div>
          </Reveal>
        )}

        <Reveal className="section" aria-label="GitHub activity">
          <Suspense fallback={<ActivitySkeleton />}>
            <Activity profileUrl={isHttps(profile.github) ? profile.github : `https://github.com/${GITHUB_USER}`} />
          </Suspense>
        </Reveal>

        {education.length > 0 && (
          <Reveal id="education" className="section">
            <h2 className="section__title">Education</h2>
            <ExperienceTimeline education={education} experience={[]} />
          </Reveal>
        )}

        {(showRaad || experience.length > 0) && (
          <Reveal id="experience" className="section">
            <h2 className="section__title">Experience</h2>
            <ExperienceTimeline education={[]} experience={experience} group={showRaad ? raad : undefined} />
          </Reveal>
        )}

        <Reveal id="skills" className="section">
          <h2 className="section__title">Technologies I Master</h2>
          <TechStack skills={skills} />
        </Reveal>

        <Reveal id="projects" className="section">
          <h2 className="section__title">Featured Projects</h2>
          <ProjectsFilter projects={projects} />
          {allCount > projects.length && (
            <p style={{ marginTop: 16, textAlign: "center" }}>
              <Link href="/projects" className="btn btn--outline">View all {allCount} projects <span aria-hidden="true">→</span></Link>
            </p>
          )}
        </Reveal>

        <Reveal id="contact" className="section contact-section">
          <ContactForm linkedin={isHttps(profile.linkedin) ? profile.linkedin : ""} email={profile.public_email || ""} phone={profile.phone || ""} />
        </Reveal>

        <footer className="footer">© {new Date().getFullYear()} {[profile.name, profile.name_accent].filter(Boolean).join(" ")}</footer>
      </main>
      <BottomNav />
    </>
  );
}
