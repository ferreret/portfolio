import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { AppContent } from '@/types';
import { BackLink } from './BackLink';
import { usePageMeta } from '@/hooks/usePageMeta';
import { NotFound } from './NotFound';
import { DetailFooter, DetailLink, nextItem } from './DetailFooter';
import { PageShell } from './ui/PageShell';
import { formatPostDate } from '@/lib/formatDate';
import { postPath, projectPath } from '@/lib/routes';
import { useLocalePath } from '@/hooks/useLanguage';

interface BlogPostDetailProps {
  data: AppContent;
}

export const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ data }) => {
  const { slug } = useParams<{ slug: string }>();
  const toLocale = useLocalePath();
  const post = data.blog.find(p => p.slug === slug);
  usePageMeta(post?.title, post?.excerpt, {
    skip: !post,
    image: post?.shareImage,
    published: post && formatPostDate(post.date, data.ui.locale).iso,
  });

  // Numeric ids were the URL before slugs (/blog/5); see ProjectDetail.
  const legacy = post ? undefined : data.blog.find(p => p.id === slug);
  if (legacy) return <Navigate to={toLocale(postPath(legacy))} replace />;

  if (!post) {
    return <NotFound data={data} />;
  }

  const date = formatPostDate(post.date, data.ui.locale);
  const relatedProject = post.relatedProjectId ? data.projects.find(p => p.id === post.relatedProjectId) : undefined;
  const next = nextItem(data.blog, post.id);
  const endLinks: DetailLink[] = [
    ...(relatedProject ? [{ to: projectPath(relatedProject), eyebrow: data.ui.relatedProject, title: relatedProject.title }] : []),
    ...(next ? [{ to: postPath(next), eyebrow: data.ui.nextPost, title: next.title }] : []),
  ];

  return (
    <PageShell width="narrow" surface="sheet">
      <BackLink to="/blog" label={data.ui.backToBlog} />

      <header className="mb-10">
        <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
          {post.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold tracking-wider uppercase text-accent-700 dark:text-accent-400">{tag}</span>
          ))}
        </div>
        <h1 className="font-serif serif-title text-3xl md:text-5xl font-semibold text-warm-900 dark:text-warm-50 mb-6 leading-tight">{post.title}</h1>
        <div className="flex items-center gap-4 text-warm-500 dark:text-warm-400 border-b border-warm-100 dark:border-warm-800 pb-8">
          <img src="/profile-120.webp" alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <div className="font-medium text-warm-900 dark:text-warm-50 text-sm">{data.profile.name}</div>
            <div className="text-xs tabular-nums"><time dateTime={date.iso}>{date.label}</time> &middot; {post.readTime}</div>
          </div>
        </div>
      </header>

      <div
        className="prose prose-warm dark:prose-invert prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold prose-a:text-accent-700 dark:prose-a:text-accent-400 prose-code:[overflow-wrap:anywhere] prose-custom"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <DetailFooter ui={data.ui} links={endLinks} />
    </PageShell>
  );
};
