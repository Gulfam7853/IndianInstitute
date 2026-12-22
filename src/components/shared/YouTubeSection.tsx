import * as React from 'react'
import { ExternalLink, Play } from 'lucide-react'
import { YouTubeMark } from '@/components/shared/SocialIcons'
import {
  YOUTUBE_VIDEOS,
  getYouTubeEmbedUrl,
  getYouTubeThumbUrl,
  getYouTubeWatchUrl,
  type YouTubeVideoItem,
} from '@/data/videos'
import { SITE_CONFIG } from '@/lib/siteConfig'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function YouTubeSection() {
  const [activeVideo, setActiveVideo] = React.useState<YouTubeVideoItem>(YOUTUBE_VIDEOS[0])
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [thumbFallback, setThumbFallback] = React.useState<Record<string, boolean>>({})

  const handleSelectVideo = (video: YouTubeVideoItem) => {
    setActiveVideo(video)
    setIsPlaying(true)
  }

  const getThumb = (video: YouTubeVideoItem) =>
    thumbFallback[video.id] ? video.fallbackThumb : getYouTubeThumbUrl(video.youtubeId)

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Video Learning"
            title="Learn With Our YouTube Channel"
            subtitle={`Watch educational updates, spoken English lessons, and student motivation videos from ${SITE_CONFIG.youtubeChannelName} (${SITE_CONFIG.youtubeHandle}).`}
          />
          <Button
            variant="primary"
            size="lg"
            asChild
            className="shrink-0 bg-[#dc2626] hover:bg-[#b91c1c]"
          >
            <a
              href={`${SITE_CONFIG.youtubeUrl}?sub_confirmation=1`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTubeMark className="h-5 w-5" />
              Subscribe on YouTube
            </a>
          </Button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Featured Embedded Player */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-primary shadow-[var(--shadow-elevated)]">
              <div className="relative aspect-video w-full bg-[#0b1e3f]">
                {isPlaying ? (
                  <iframe
                    key={activeVideo.youtubeId}
                    src={getYouTubeEmbedUrl(activeVideo.youtubeId)}
                    title={activeVideo.title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="group relative h-full w-full overflow-hidden text-left"
                    aria-label={`Play ${activeVideo.title}`}
                  >
                    <img
                      src={getThumb(activeVideo)}
                      alt={activeVideo.title}
                      onError={() =>
                        setThumbFallback((prev) => ({ ...prev, [activeVideo.id]: true }))
                      }
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-primary/10" />
                    <span className="absolute left-1/2 top-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#dc2626] text-white shadow-xl ring-4 ring-white/30 transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                    <span className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                      Click to load embedded player
                    </span>
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-3 bg-primary p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone="dark">{activeVideo.category}</Badge>
                    <span className="text-xs text-blue-200/80">{activeVideo.duration}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug">
                    {activeVideo.title}
                  </h3>
                </div>
                <Button variant="outlineLight" size="sm" asChild className="shrink-0">
                  <a
                    href={getYouTubeWatchUrl(activeVideo)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch on YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Video Playlist Cards */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex items-center justify-between px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Channel Playlist
              </p>
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline"
              >
                View All Videos
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="space-y-3 overflow-y-auto lg:max-h-[420px] lg:pr-1">
              {YOUTUBE_VIDEOS.map((video) => {
                const selected = video.id === activeVideo.id
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleSelectVideo(video)}
                    className={`group flex w-full items-center gap-3.5 rounded-xl border p-2.5 text-left transition-all duration-200 ${
                      selected
                        ? 'border-secondary bg-blue-50/70 shadow-sm'
                        : 'border-slate-200 bg-[#F5F7FB] hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="relative h-18 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                      <img
                        src={getThumb(video)}
                        alt={video.title}
                        loading="lazy"
                        onError={() =>
                          setThumbFallback((prev) => ({ ...prev, [video.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/40">
                        <Play className="h-5 w-5 fill-white text-white" />
                      </span>
                      <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        {video.duration}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-secondary">
                        {video.category}
                      </p>
                      <h4 className="mt-0.5 line-clamp-2 font-display text-sm font-bold leading-snug text-primary">
                        {video.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        {video.publishedLabel}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
