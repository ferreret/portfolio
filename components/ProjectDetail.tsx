import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { AppContent, ProjectStatus } from '@/types';
import { ExternalLinkIcon, GitHubIcon } from './Icons';
import { BackLink } from './BackLink';
import { usePageMeta } from '@/hooks/usePageMeta';
import { NotFound } from './NotFound';
import { DetailFooter, DetailLink, nextItem } from './DetailFooter';
import { PageShell } from './ui/PageShell';
import { ProjectShot } from './ui/ProjectShot';
import { ProjectVideo } from './ui/ProjectVideo';
import { buttonClass } from './ui/button';
import { getProjectLinks } from '@/lib/projectLinks';
import { postPath, projectPath } from '@/lib/routes';
import { useLocalePath } from '@/hooks/useLanguage';

interface ProjectDetailProps {
  data: AppContent;
}

// Production is the accent, filled; a prototype the same green, outlined (an inset
// ring, so the badge keeps its size).
const statusStyles: Record<ProjectStatus, string> = {
  production: 'bg-accent-100 text-accent-800 dark:bg-accent-900/40 dark:text-accent-300',
  prototype: 'ring-1 ring-inset ring-accent-300 text-accent-800 dark:ring-accent-700 dark:text-accent-300',
  archived: 'bg-warm-200 text-warm-700 dark:bg-warm-800 dark:text-warm-300',
  'in-development': 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
};

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ data }) => {
  const { slug } = useParams<{ slug: string }>();
  const toLocale = useLocalePath();
  const project = data.projects.find(p => p.slug === slug);
  usePageMeta(project?.title, project?.description, { skip: !project, image: project?.shareImage });

  // URLs used the numeric id before slugs (/projects/5). nginx redirects those
  // five in production; this covers the dev server and in-app navigation.
  const legacy = project ? undefined : data.projects.find(p => p.id === slug);
  if (legacy) return <Navigate to={toLocale(projectPath(legacy))} replace />;

  if (!project) {
    return <NotFound data={data} />;
  }

  const cs = data.ui.caseStudy;
  const statusLabel = project.status
    ? ({
        production: cs.statusProduction,
        prototype: cs.statusPrototype,
        archived: cs.statusArchived,
        'in-development': cs.statusInDevelopment,
      } as Record<ProjectStatus, string>)[project.status]
    : null;

  const hasMeta = Boolean(project.status || project.role || project.timeline);
  const { demoUrl, repoUrl } = getProjectLinks(project);

  const relatedPost = project.relatedPostId ? data.blog.find(p => p.id === project.relatedPostId) : undefined;
  const next = nextItem(data.projects, project.id);
  const endLinks: DetailLink[] = [
    ...(relatedPost ? [{ to: postPath(relatedPost), eyebrow: data.ui.relatedPost, title: relatedPost.title }] : []),
    ...(next ? [{ to: projectPath(next), eyebrow: data.ui.nextProject, title: next.title }] : []),
  ];

  return (
    <PageShell width="narrow" surface="sheet">
      <BackLink to="/projects" label={data.ui.backToProjects} />

      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold tracking-wider uppercase text-accent-700 dark:text-accent-400">{tag}</span>
          ))}
        </div>
        <h1 className="font-serif serif-title text-3xl md:text-5xl font-semibold text-warm-900 dark:text-warm-50 mb-6 leading-tight">{project.title}</h1>
        <p className="text-lg text-warm-500 dark:text-warm-400 leading-relaxed">{project.description}</p>

        {(demoUrl || repoUrl) && (
          <div className="flex flex-wrap gap-3 mt-8">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonClass('primary', 'sm')}
              >
                {cs.liveDemo}
                <ExternalLinkIcon />
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonClass('secondary', 'sm')}
              >
                <GitHubIcon className="w-4 h-4" />
                {cs.viewCode}
              </a>
            )}
          </div>
        )}
      </header>

      {/* After the title, the summary and the demo link, which are what a visitor needs first. */}
      {project.imageUrl && <ProjectShot variant="page" src={project.imageUrl} alt={project.title} className="mb-10" />}

      {hasMeta && (
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {project.status && statusLabel && (
            <div>
              <dt className="text-xs uppercase tracking-wider text-warm-500 dark:text-warm-400 mb-1">{cs.statusLabel}</dt>
              <dd>
                <span className={`inline-block text-xs font-semibold px-2 py-1 rounded ${statusStyles[project.status]}`}>
                  {statusLabel}
                </span>
              </dd>
            </div>
          )}
          {project.role && (
            <div>
              <dt className="text-xs uppercase tracking-wider text-warm-500 dark:text-warm-400 mb-1">{cs.roleLabel}</dt>
              <dd className="text-sm text-warm-700 dark:text-warm-200">{project.role}</dd>
            </div>
          )}
          {project.timeline && (
            <div>
              <dt className="text-xs uppercase tracking-wider text-warm-500 dark:text-warm-400 mb-1">{cs.timelineLabel}</dt>
              <dd className="text-sm text-warm-700 dark:text-warm-200">{project.timeline}</dd>
            </div>
          )}
        </dl>
      )}

      {project.businessMetrics && project.businessMetrics.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-4">{cs.metricsTitle}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {project.businessMetrics.map(m => (
              <div key={m.label} className="rounded-xl border border-warm-200 dark:border-warm-800 bg-warm-50/50 dark:bg-warm-800/40 p-5">
                <div className="font-serif text-3xl font-semibold text-accent-600 dark:text-accent-400 mb-1">{m.value}</div>
                <div className="text-xs uppercase tracking-wider text-warm-500 dark:text-warm-400">{m.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.problem && (
        <section className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-3">{cs.problemTitle}</h2>
          <p className="text-lg text-warm-600 dark:text-warm-300 leading-relaxed whitespace-pre-line">{project.problem}</p>
        </section>
      )}

      {project.solution && (
        <section className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-3">{cs.solutionTitle}</h2>
          <p className="text-lg text-warm-600 dark:text-warm-300 leading-relaxed whitespace-pre-line">{project.solution}</p>
        </section>
      )}

      {/* Keyed by URL: another project, or this one in the other language, starts on the cover. */}
      {project.video && <ProjectVideo key={toLocale(projectPath(project))} video={project.video} labels={cs} />}

      {project.architectureDiagram && (
        <section className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-3">{cs.architectureTitle}</h2>
          <div className="rounded-xl overflow-hidden border border-warm-200 dark:border-warm-800">
            <img src={project.architectureDiagram} alt={`${cs.architectureTitle}: ${project.title}`} className="w-full h-auto" />
          </div>
        </section>
      )}

      {project.techStack && project.techStack.length > 0 && (
        <section className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-4">{cs.techStackTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.techStack.map(group => (
              <div key={group.category} className="rounded-lg border border-warm-200 dark:border-warm-800 p-4">
                <div className="text-xs uppercase tracking-wider text-warm-500 dark:text-warm-400 mb-2">{group.category}</div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(it => (
                    <span key={it} className="text-xs font-medium px-2 py-1 rounded bg-warm-100 dark:bg-warm-800 text-warm-700 dark:text-warm-200">{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.lessonsLearned && project.lessonsLearned.length > 0 && (
        <section className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-3">{cs.lessonsLearnedTitle}</h2>
          <ul className="list-disc pl-6 space-y-2 text-lg text-warm-600 dark:text-warm-300 leading-relaxed">
            {project.lessonsLearned.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </section>
      )}

      {project.content && (
        <div
          className="prose prose-warm dark:prose-invert prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold prose-a:text-accent-700 dark:prose-a:text-accent-400 prose-code:[overflow-wrap:anywhere] prose-custom"
          dangerouslySetInnerHTML={{ __html: project.content }}
        />
      )}

      <DetailFooter ui={data.ui} links={endLinks} />
    </PageShell>
  );
};
