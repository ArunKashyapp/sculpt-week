import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type { ExerciseVideo } from '../types';

interface YouTubeClipCardProps {
  video: ExerciseVideo;
}

/**
 * Lite YouTube embed: renders a zero-lag thumbnail + Play button and only mounts
 * the privacy-enhanced youtube-nocookie iframe when tapped. Perfect for mobile data & gym Wi-Fi.
 */
export const YouTubeClipCard: React.FC<YouTubeClipCardProps> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
  const thumbUrl = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <div className="yt-card">
      {playing ? (
        <div className="yt-frame-wrap">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0&playsinline=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="yt-iframe"
          />
        </div>
      ) : (
        <button
          type="button"
          className="yt-thumb-btn"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${video.title} by ${video.channel}`}
        >
          <img src={thumbUrl} alt={video.title} className="yt-thumb" loading="lazy" />
          <div className="yt-thumb-scrim">
            <span className="yt-play-circle">
              <Play size={22} fill="currentColor" />
            </span>
          </div>
          <span className="yt-channel-badge">{video.channel}</span>
        </button>
      )}

      <div className="yt-meta">
        <div className="yt-title-block">
          <div className="yt-title">{video.title}</div>
          <div className="yt-channel">{video.channel}{video.note ? ` · ${video.note}` : ''}</div>
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="yt-ext-btn"
          aria-label="Open on YouTube"
        >
          <ExternalLink size={14} /> YouTube
        </a>
      </div>
    </div>
  );
};
