import { ChevronLeft, ChevronRight, ExternalLink, Loader2, Maximize2, Minimize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { VideoItem } from '../data/portfolioData';
import { MediaImage } from './MediaImage';

export interface ImageLightboxState {
  items: { src: string; caption: string; meta?: string }[];
  index: number;
}

interface MediaLightboxProps {
  video: VideoItem | null;
  imageLightbox: ImageLightboxState | null;
  onCloseVideo: () => void;
  onCloseImage: () => void;
  onChangeImageIndex: (nextIndex: number) => void;
}

export function MediaLightbox({
  video,
  imageLightbox,
  onCloseVideo,
  onCloseImage,
  onChangeImageIndex,
}: MediaLightboxProps) {
  const isOpen = Boolean(video || imageLightbox);
  const [useMobileStream, setUseMobileStream] = useState(false);
  const [useFallbackMp4, setUseFallbackMp4] = useState(false);
  const [theaterWide, setTheaterWide] = useState(false);
  const [buffering, setBuffering] = useState(false);

  useEffect(() => {
    setUseMobileStream(false);
    setUseFallbackMp4(false);
    setTheaterWide(false);
    setBuffering(Boolean(video && !video.bilibiliBvid));
  }, [video?.id, video?.bilibiliBvid]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (video) onCloseVideo();
        else if (imageLightbox) onCloseImage();
      } else if (imageLightbox && imageLightbox.items.length > 1) {
        if (e.key === 'ArrowRight') {
          onChangeImageIndex((imageLightbox.index + 1) % imageLightbox.items.length);
        } else if (e.key === 'ArrowLeft') {
          onChangeImageIndex(
            (imageLightbox.index - 1 + imageLightbox.items.length) %
              imageLightbox.items.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, video, imageLightbox, onCloseVideo, onCloseImage, onChangeImageIndex]);

  if (video) {
    const showBilibiliEmbed = Boolean(video.bilibiliBvid && !useFallbackMp4);
    const activeVideoSrc =
      useMobileStream && video.mobileSrc ? video.mobileSrc : video.src;
    const isLowResSource = !showBilibiliEmbed && video.nativeWidth <= 800;
    const modalWidthClass = showBilibiliEmbed
      ? 'max-w-5xl'
      : theaterWide
        ? 'max-w-5xl'
        : isLowResSource
          ? 'max-w-[780px]'
          : video.nativeWidth <= 1280
            ? 'max-w-4xl'
            : 'max-w-5xl';

    const bilibiliEmbedUrl = video.bilibiliBvid
      ? `https://player.bilibili.com/player.html?bvid=${video.bilibiliBvid}&page=1&high_quality=1&danmaku=0&autoplay=1`
      : '';

    return (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        onClick={onCloseVideo}
      >
        <div
          className={`w-full ${modalWidthClass} overflow-hidden rounded-2xl border border-[#27272A] bg-[#0B0B0E] shadow-2xl transition-[max-width] duration-300`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232329] px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{video.title}</p>
              <p className="text-xs text-[#A1A1AA] truncate">
                {video.brand} · {video.role} ·{' '}
                <span className="font-mono text-[#D4D4D8]">
                  {showBilibiliEmbed ? video.resolutionLabel : '备用直播源'}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {video.bilibiliBvid && (
                <button
                  type="button"
                  onClick={() => {
                    const nextFallback = !useFallbackMp4;
                    setUseFallbackMp4(nextFallback);
                    setBuffering(nextFallback);
                  }}
                  className="rounded-lg border border-[#27272A] px-2.5 py-1.5 text-xs text-[#D4D4D8] hover:border-[#52525B] hover:text-white cursor-pointer"
                >
                  {showBilibiliEmbed ? '切换备用源' : '切回 B站高清'}
                </button>
              )}

              {video.externalUrl && (
                <a
                  href={video.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-2.5 py-1.5 text-xs text-[#D4D4D8] hover:border-[#FF2E54] hover:text-white transition-colors"
                >
                  B站原页
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {isLowResSource && (
                <button
                  type="button"
                  onClick={() => setTheaterWide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-2.5 py-1.5 text-xs text-[#D4D4D8] hover:border-[#52525B] hover:text-white cursor-pointer"
                  title={theaterWide ? '切换原生比例减少拉伸模糊' : '放大至影院宽屏'}
                >
                  {theaterWide ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      原比例清晰
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      宽屏影院
                    </>
                  )}
                </button>
              )}

              {!showBilibiliEmbed && video.mobileSrc && (
                <button
                  type="button"
                  onClick={() => {
                    setBuffering(true);
                    setUseMobileStream((prev) => !prev);
                  }}
                  className="rounded-lg border border-[#27272A] px-2.5 py-1.5 font-mono text-xs text-[#D4D4D8] hover:border-[#52525B] hover:text-white cursor-pointer"
                >
                  {useMobileStream ? '切换高码率' : '省流版'}
                </button>
              )}

              <button
                type="button"
                onClick={onCloseVideo}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#27272A] text-[#D4D4D8] hover:text-white hover:border-[#52525B] cursor-pointer"
                aria-label="关闭视频播放"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative aspect-video w-full bg-black">
            {showBilibiliEmbed ? (
              <iframe
                key={bilibiliEmbedUrl}
                src={bilibiliEmbedUrl}
                title={video.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="no-referrer"
                className="h-full w-full border-0"
              />
            ) : (
              <>
                <video
                  key={activeVideoSrc}
                  src={activeVideoSrc}
                  poster={video.cover}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onWaiting={() => setBuffering(true)}
                  onCanPlay={() => setBuffering(false)}
                  onPlaying={() => setBuffering(false)}
                  className="h-full w-full object-contain"
                />
                {buffering && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
                    <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/75 px-3.5 py-2 text-xs text-white backdrop-blur-sm">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF2E54]" />
                      正在缓冲高码率片源…
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col gap-1.5 border-t border-[#232329] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#A1A1AA]">{video.summary}</p>
            {showBilibiliEmbed ? (
              <p className="font-mono text-[11px] text-[#71717A] shrink-0">
                B站高清直连 · 支持清晰度与全屏切换
              </p>
            ) : (
              video.isCompressedWebStream && (
                <p className="font-mono text-[11px] text-[#71717A] shrink-0">
                  已按源分辨率防拉伸播放
                </p>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (imageLightbox) {
    const current = imageLightbox.items[imageLightbox.index];
    const hasMultiple = imageLightbox.items.length > 1;

    return (
      <div
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={current.caption}
        onClick={onCloseImage}
      >
        <div
          className="relative flex max-h-[88vh] w-full max-w-6xl flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-3 flex w-full items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{current.caption}</p>
              {current.meta && (
                <p className="font-mono text-xs text-[#A1A1AA]">{current.meta}</p>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {hasMultiple && (
                <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {String(imageLightbox.index + 1).padStart(2, '0')} /{' '}
                  {String(imageLightbox.items.length).padStart(2, '0')}
                </span>
              )}
              <button
                type="button"
                onClick={onCloseImage}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#111114] text-white hover:border-[#52525B] cursor-pointer"
                aria-label="关闭预览"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-xl border border-[#232329] bg-[#0B0B0E]">
            <MediaImage
              src={current.src}
              alt={current.caption}
              eager
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeImageIndex(
                      (imageLightbox.index - 1 + imageLightbox.items.length) %
                        imageLightbox.items.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-[#FF2E54] hover:border-[#FF2E54] transition-colors cursor-pointer"
                  aria-label="上一张"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeImageIndex((imageLightbox.index + 1) % imageLightbox.items.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-[#FF2E54] hover:border-[#FF2E54] transition-colors cursor-pointer"
                  aria-label="下一张"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
