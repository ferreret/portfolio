import React, { useEffect, useRef, useState } from 'react';
import { AppContent, ProjectVideoInfo } from '@/types';
import { useLanguage } from '@/hooks/useLanguage';
import { ExternalLinkIcon, PlayIcon } from '../Icons';

interface ProjectVideoProps {
  video: ProjectVideoInfo;
  labels: AppContent['ui']['caseStudy'];
}

// The cover and the player take the same box, so opening the video moves nothing.
// A ring, not a border: a border would eat into the 16:9 and leave black slivers.
const frame = 'block w-full aspect-video rounded-xl ring-1 ring-warm-200 dark:ring-warm-800';
const linkClass =
  'inline-flex items-center gap-2 min-h-11 text-sm font-medium text-accent-700 dark:text-accent-400 hover:underline';

/** A YouTube video behind its own cover: the page makes no request to YouTube
 *  (nor gets its cookies) until the visitor presses play. */
export const ProjectVideo: React.FC<ProjectVideoProps> = ({ video, labels }) => {
  const language = useLanguage();
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  // The button that had the focus is gone: hand it to the player.
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  const params = new URLSearchParams({ autoplay: '1', rel: '0', hl: language });
  if (video.captions) {
    params.set('cc_load_policy', '1');
    params.set('cc_lang_pref', video.captions);
  }

  return (
    <section className="mb-10">
      <h2 className="font-serif text-2xl font-semibold text-warm-900 dark:text-warm-50 mb-3">{video.title}</h2>
      <p className="text-lg text-warm-600 dark:text-warm-300 leading-relaxed whitespace-pre-line mb-6">{video.text}</p>

      {playing ? (
        // No referrerPolicy here: YouTube may refuse to play without a referrer.
        <iframe
          ref={player}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params}`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={`${frame} bg-warm-900`}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${labels.playVideo}: ${video.title}`}
          data-umami-event={video.playEvent}
          className={`${frame} group relative overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600 dark:focus-visible:outline-accent-400`}
        >
          <img src={video.poster} alt="" width={1280} height={720} loading="lazy" className="block w-full h-full object-cover" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid place-items-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-warm-900/90 text-white shadow-lg transition-colors group-hover:bg-accent-700">
              <PlayIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </span>
          </span>
        </button>
      )}

      <p className="mt-3 text-sm text-warm-500 dark:text-warm-400">{video.note}</p>
      <div className="flex flex-wrap gap-x-6">
        <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer" className={linkClass}>
          {labels.watchOnYouTube}
          <ExternalLinkIcon />
        </a>
        {video.link && (
          <a href={video.link.href} target="_blank" rel="noreferrer" className={linkClass}>
            {video.link.label}
            <ExternalLinkIcon />
          </a>
        )}
      </div>
    </section>
  );
};
