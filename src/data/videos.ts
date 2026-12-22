export interface YouTubeVideoItem {
  id: string
  youtubeId: string
  title: string
  duration: string
  category: string
  publishedLabel: string
  fallbackThumb: string
  isShort?: boolean
}

/**
 * Verified public videos from the official IndianInstitue YouTube channel:
 * https://www.youtube.com/@indianinstituteclasses2238
 */
export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'yt-english',
    youtubeId: 'lL3t_Tn0Jp0',
    title: 'English bolna sikhe',
    duration: '5:24',
    category: 'Spoken English',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/course-professional-skills.jpg',
  },
  {
    id: 'yt-pcs',
    youtubeId: '_xEZNquevbQ',
    title: 'P.C.S officer interview in village (Nagla thakur)',
    duration: '1:01',
    category: 'Student Inspiration',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/gallery-seminar-event.jpg',
  },
  {
    id: 'yt-ias-speech',
    youtubeId: 'gEsKp8p9Lgg',
    title: 'IAS officer 2017 batch speech',
    duration: '13:27',
    category: 'Motivation',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/about-classroom.jpg',
  },
  {
    id: 'yt-motivation',
    youtubeId: 'TbXFDvpLOhU',
    title: 'IAS officer Tina Dabi best speech',
    duration: '10:50',
    category: 'Career Guidance',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/gallery-students-group.jpg',
  },
  {
    id: 'yt-topper',
    youtubeId: '2MYbTo5Np2Y',
    title: 'Motivational interview for UPSC Topper',
    duration: '10:45',
    category: 'Career Guidance',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/hero-campus-lab.jpg',
  },
  {
    id: 'yt-short',
    youtubeId: 'sTixCJBv5fo',
    title: 'Indian Institutes Motivation Video',
    duration: 'Short',
    category: 'YouTube Short',
    publishedLabel: 'Indian Institute classes',
    fallbackThumb: '/images/gallery-computer-lab.jpg',
    isShort: true,
  },
]

export function getYouTubeThumbUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
}

export function getYouTubeWatchUrl(video: YouTubeVideoItem): string {
  return video.isShort
    ? `https://www.youtube.com/shorts/${video.youtubeId}`
    : `https://www.youtube.com/watch?v=${video.youtubeId}`
}

export function getYouTubeEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`
}
