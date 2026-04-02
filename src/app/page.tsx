import { portfolio } from "@/data/portfolio";
import { CoverSection } from "@/components/sections/CoverSection";
import { WelcomeSection } from "@/components/sections/WelcomeSection";
import { IndexSection } from "@/components/sections/IndexSection";
import { ChapterDivider } from "@/components/sections/ChapterDivider";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";

export default function Home() {
  return (
    <main className="min-h-screen">
      <CoverSection data={portfolio} />
      <WelcomeSection data={portfolio} />
      <IndexSection data={portfolio} />
      {portfolio.projects.map((project) => (
        <article key={project.id}>
          <ChapterDivider project={project} />
          <ProjectShowcase project={project} />
        </article>
      ))}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center text-xs tracking-[0.2em] text-[var(--color-muted-fg)] md:px-12">
        <p className="font-display font-semibold text-[var(--color-fg)]">
          {portfolio.designerName}
        </p>
        <p className="mt-2">{portfolio.tagline}</p>
        <p className="mt-8 opacity-60">© {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
