import { AppContent, BlogPost, ProjectItem, ProjectStatus } from '@/types';
import { formatPostDate } from './formatDate';
import { getProjectLinks } from './projectLinks';
import { SITE_URL, localePath, postPath, projectPath } from './routes';

// The site's llms.txt (https://llmstxt.org): who this is and where everything
// is, for AI assistants. Written by the build (scripts/prerender.mjs) from the
// same texts as the pages; build-time only, never shipped to the browser.

const url = (path: string) => SITE_URL + localePath(path, 'en');

/** One line of plain text: no markup, no line breaks, no non-breaking spaces. */
const plain = (text: string) => text.replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/\s+/g, ' ').trim();

/** `- [label](href): details`, leaving out the details that are missing. */
const link = (label: string, href: string, ...details: (string | false | undefined)[]) => {
  const text = details.filter(Boolean).join(' ');
  return `- [${plain(label)}](${href})${text ? `: ${text}` : ''}`;
};

/** The text of llms.txt. It is written in English only: pass the English content. */
export function llmsTxt({ profile, projects, blog, ui }: AppContent): string {
  const statusLabels: Record<ProjectStatus, string> = {
    production: ui.caseStudy.statusProduction,
    prototype: ui.caseStudy.statusPrototype,
    archived: ui.caseStudy.statusArchived,
    'in-development': ui.caseStudy.statusInDevelopment,
  };

  const projectLine = (project: ProjectItem) => {
    const { demoUrl, repoUrl } = getProjectLinks(project);
    return link(
      project.title,
      url(projectPath(project)),
      plain(project.description),
      project.status && `Status: ${statusLabels[project.status]}.`,
      repoUrl && `Code: ${repoUrl}.`,
      demoUrl && `Live demo: ${demoUrl}.`,
    );
  };

  const postLine = (post: BlogPost) => {
    const { iso } = formatPostDate(post.date, ui.locale);
    return link(post.title, url(postPath(post)), plain(post.excerpt), iso && `Published: ${iso}.`);
  };

  return `# ${profile.name}

> ${profile.title}, ${profile.location}. ${plain(ui.footerTagline)}

${plain(profile.summary)}

Every page is plain HTML and can be read without running JavaScript. Each one also exists in Spanish, at the same address under /es (for example, ${SITE_URL}${localePath('/projects', 'es')}).

## Projects

${projects.map(projectLine).join('\n')}

## Articles

${blog.map(postLine).join('\n')}

## About

${[
  link('Home', url('/'), plain(ui.metaDescription)),
  link('CV in English (PDF)', `${SITE_URL}/cv-en.pdf`),
  link('CV in Spanish (PDF)', `${SITE_URL}/cv-es.pdf`),
  link('Contact', url('/contact')),
].join('\n')}

## Optional

${[link('GitHub', profile.github), link('LinkedIn', profile.linkedin), link('X', profile.x)].join('\n')}
`;
}
