import React from 'react';
import { LocaleLink as Link } from './ui/LocaleLink';
import { AppContent, CVProject } from '@/types';
import { cvContent } from '@/data/cv';
import { ArrowLeftIcon, DownloadIcon } from './Icons';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getProjectLinks } from '@/lib/projectLinks';
import { SITE_URL, localePath, projectPath } from '@/lib/routes';
import { buttonClass } from './ui/button';

interface CVViewProps {
  language: 'en' | 'es';
  data: AppContent;
}

/** One line per project or job: name, what it is, and its dates on the right. */
const EntryHeading: React.FC<{ name: string; detail: string; period: string }> = ({ name, detail, period }) => (
  <div className="flex items-baseline justify-between gap-3">
    <h3 className="text-[9.7pt] text-warm-600">
      <span className="font-semibold text-[11pt] text-warm-900">{name}</span> · {detail}
    </h3>
    <div className="text-[9pt] text-warm-500 tabular-nums whitespace-nowrap">{period}</div>
  </div>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="cv-bullets space-y-[2pt] text-[9.7pt] text-warm-700 leading-[1.4]">
    {items.map((item, i) => (
      <li key={i} className="flex gap-1">
        <span className="text-accent-600 shrink-0" aria-hidden="true">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const CVView: React.FC<CVViewProps> = ({ language, data }) => {
  // Print tool for the downloadable PDFs, not a public page.
  usePageMeta('CV', undefined, { noindex: true });
  const cv = cvContent[language];
  const { profile } = data;

  const handlePrint = () => window.print();

  // Absolute URLs: the links have to work from the PDF.
  const projectLinks = ({ slug }: CVProject) => {
    const project = data.projects.find(p => p.slug === slug);
    if (!project) throw new Error(`CV: no project with slug "${slug}"`);
    const { demoUrl, repoUrl } = getProjectLinks(project);
    return [
      { label: demoUrl ? cv.labels.demo : cv.labels.details, href: SITE_URL + localePath(projectPath(project), language) },
      ...(repoUrl ? [{ label: cv.labels.code, href: repoUrl }] : []),
    ];
  };

  const contactLinks = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: 'linkedin.com/in/ferreret', href: profile.linkedin },
    { label: 'github.com/ferreret', href: profile.github },
    { label: new URL(SITE_URL).host, href: SITE_URL },
  ];

  return (
    <div className="cv-screen bg-warm-100 dark:bg-warm-950 min-h-screen py-8 px-4 print:bg-white print:p-0 print:min-h-0">
      {/* Toolbar — hidden on print */}
      <div className="cv-toolbar max-w-[210mm] mx-auto mb-6 flex items-center justify-between print:hidden">
        <Link
          to="/"
          viewTransition
          className="inline-flex items-center gap-2 text-sm text-warm-600 dark:text-warm-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
        >
          <ArrowLeftIcon />
          {language === 'es' ? 'Volver al portfolio' : 'Back to portfolio'}
        </Link>
        <button
          onClick={handlePrint}
          className={buttonClass('primary', 'sm')}
        >
          <DownloadIcon />
          {language === 'es' ? 'Imprimir / Guardar como PDF' : 'Print / Save as PDF'}
        </button>
      </div>

      <article
        className="cv-document bg-white text-warm-900 max-w-[210mm] mx-auto px-[15mm] py-[14mm] shadow-xl shadow-warm-900/10 print:shadow-none print:mx-0 print:max-w-none print:py-[12mm]"
        lang={language}
      >
        {/* Header */}
        <header className="pb-3 mb-3 border-b border-warm-300">
          <h1 className="font-serif text-[26pt] font-semibold leading-none tracking-tight text-warm-900">
            {profile.name}
          </h1>
          <p className="font-serif italic text-accent-700 text-[12pt] mt-1">
            {profile.title}
          </p>
          <div className="mt-1.5 text-[8.1pt] text-warm-600">
            {profile.location}
            {contactLinks.map(({ label, href }) => (
              <React.Fragment key={href}>
                {' · '}
                <a href={href} className="whitespace-nowrap hover:text-accent-700">{label}</a>
              </React.Fragment>
            ))}
          </div>
        </header>

        {/* Summary */}
        <section className="cv-section">
          <div className="cv-summary text-[10pt] leading-[1.45] text-warm-700 space-y-1">
            {cv.summary.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="cv-section mt-4">
          <h2 className="cv-heading">{cv.labels.projects}</h2>
          <div className="space-y-2.5">
            {cv.projects.map(project => (
              <div key={project.slug} className="break-inside-avoid">
                <EntryHeading name={project.name} detail={project.subtitle} period={project.period} />
                <div className="mt-0.5">
                  <Bullets items={project.bullets} />
                </div>
                <p className="mt-1 text-[8.9pt] leading-[1.4] text-warm-500">
                  {project.tech}
                  {projectLinks(project).map(({ label, href }) => (
                    <React.Fragment key={href}>
                      {' · '}
                      {/* The colour sits outside the link: in print, links take the one around them. */}
                      <span className="font-medium text-accent-700">
                        <a href={href} className="hover:underline">{label}</a>
                      </span>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="cv-section mt-4 break-inside-avoid">
          <h2 className="cv-heading">{cv.labels.skills}</h2>
          <div className="space-y-[2pt] text-[9.7pt] text-warm-700 leading-[1.4]">
            {cv.skills.map((group, i) => (
              <div key={i}>
                <span className="font-semibold text-warm-900">{group.category}: </span>
                <span>{group.items}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience — opens page 2 of the PDF; the padding is that page's top margin */}
        <section className="cv-section mt-5 print:mt-0 print:pt-[12mm] print:break-before-page">
          <h2 className="cv-heading">{cv.labels.experience}</h2>
          <div className="space-y-4">
            {cv.experience.map((exp, idx) => (
              <div key={idx} className="cv-job break-inside-avoid">
                <EntryHeading name={exp.company} detail={exp.role} period={exp.period} />
                <div className="mt-1 space-y-2">
                  {exp.sections.map((section, sIdx) => (
                    <div key={sIdx}>
                      {section.title && (
                        <div className="text-[9.7pt] font-semibold text-accent-700 mb-1">
                          {section.title}
                        </div>
                      )}
                      <Bullets items={section.bullets} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education + Certifications side by side */}
        <div className="mt-6 grid grid-cols-2 gap-6">
          <section className="cv-section break-inside-avoid">
            <h2 className="cv-heading">{cv.labels.education}</h2>
            <div className="space-y-2 text-[9.7pt] text-warm-700 leading-[1.4]">
              {profile.education.map((edu, i) => (
                <div key={i}>
                  <div className="font-semibold text-warm-900">{edu.institution}</div>
                  <div>{edu.degree}</div>
                  <div className="text-[8.9pt] text-warm-500 tabular-nums">{edu.period}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-section break-inside-avoid">
            <h2 className="cv-heading">{cv.labels.certifications}</h2>
            <Bullets items={profile.certifications} />
          </section>
        </div>
      </article>
    </div>
  );
};
