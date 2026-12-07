import { useState } from 'react';
import { ExternalLink, Play, Subtitles } from 'lucide-react';
import { LSP_VIDEOS, type LspVideoItem, type VideoCategory } from '../data/lspAndDeafCultureData';

interface LspVideoTheaterProps {
  activeYoutubeId: string;
  isPlaying: boolean;
  onSelectVideo: (youtubeId: string, autoPlay?: boolean) => void;
  onStartPlayback: () => void;
}

const VIDEO_FILTERS: { id: VideoCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los videos' },
  { id: 'leyes', label: 'Leyes y Derechos' },
  { id: 'conadis', label: 'Actualidad CONADIS' },
  { id: 'aprende', label: 'Aprende LSP' },
];

export function LspVideoTheater({
  activeYoutubeId,
  isPlaying,
  onSelectVideo,
  onStartPlayback,
}: LspVideoTheaterProps) {
  const [activeFilter, setActiveFilter] = useState<VideoCategory>('todos');

  const filteredVideos =
    activeFilter === 'todos'
      ? LSP_VIDEOS
      : LSP_VIDEOS.filter((v) => v.category === activeFilter);

  const currentVideo: LspVideoItem =
    LSP_VIDEOS.find((v) => v.youtubeId === activeYoutubeId) ?? LSP_VIDEOS[0];

  return (
    <section
      id="videoteca-lsp"
      aria-labelledby="videoteca-lsp-heading"
      className="bg-[#10141A] text-[#F5F7FA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/15 pb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-slate-400 mb-3">
              02 · Videoteca en Lengua de Señas Peruana
            </p>
            <h2
              id="videoteca-lsp-heading"
              className="font-editorial text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              Videos oficiales y educativos en Lengua de Señas Peruana
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar videos en Lengua de Señas Peruana"
            className="flex flex-wrap gap-1.5"
          >
            {VIDEO_FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-white text-[#10141A]'
                      : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Video Stage + Visual Key Points Panel */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch mb-14">
          {/* Video Stage (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative aspect-video w-full overflow-hidden bg-black border border-white/15">
              {isPlaying ? (
                <iframe
                  key={currentVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0&cc_load_policy=1&hl=es`}
                  title={currentVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="relative h-full w-full group">
                  <img
                    src={currentVideo.posterUrl}
                    alt={currentVideo.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Measured contrast scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

                  <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs text-slate-200 tracking-wide">
                      <span className="font-mono">{currentVideo.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{currentVideo.accessibilityNote}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
                      <div className="max-w-lg">
                        <p className="text-xs text-slate-300 mb-1.5">{currentVideo.author}</p>
                        <h3 className="font-editorial text-xl sm:text-2xl font-medium text-white leading-snug">
                          {currentVideo.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={onStartPlayback}
                        aria-label={`Reproducir video: ${currentVideo.title}`}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-5 py-3 text-sm font-semibold text-[#10141A] transition-colors hover:bg-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>Ver video en LSP</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Meta & Direct YouTube Link */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <div className="flex flex-wrap items-center gap-2">
                <Subtitles className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{currentVideo.accessibilityNote}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-400">{currentVideo.legalReference}</span>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${currentVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-200 underline underline-offset-4 hover:text-white whitespace-nowrap"
              >
                <span>Abrir en YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Synchronized Visual Reading Guide (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#171D26] border border-white/12 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span className="font-mono">Guía visual del video</span>
                <span>{currentVideo.duration}</span>
              </div>

              <h3 className="font-editorial text-2xl font-medium text-white leading-snug mb-3">
                {currentVideo.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-300 mb-6">
                {currentVideo.description}
              </p>

              <div className="border-t border-white/12 pt-5">
                <p className="font-mono text-xs text-slate-400 mb-3.5">
                  Puntos clave destacados
                </p>
                <ol className="space-y-3.5">
                  {currentVideo.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                      <span className="font-mono text-xs text-slate-400 tabular-nums pt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 border-t border-white/12 pt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Fuente: {currentVideo.author}</span>
              <span className="font-mono">{currentVideo.legalReference}</span>
            </div>
          </div>
        </div>

        {/* Selectable Catalog Grid */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-editorial text-xl font-medium text-white">
              Catálogo audiovisual en LSP
            </h3>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {filteredVideos.length} de {LSP_VIDEOS.length} videos
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => {
              const isSelected = video.youtubeId === currentVideo.youtubeId;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video.youtubeId, true)}
                  className={`group flex flex-col text-left transition-colors border p-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1D2736] border-white/50'
                      : 'bg-[#151A22] border-white/10 hover:bg-[#1B222D] hover:border-white/25'
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden mb-4 bg-black">
                    <img
                      src={video.posterUrl}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center bg-white/95 text-[#10141A] transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono">{video.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{video.author}</span>
                  </div>

                  <h4 className="font-editorial text-base font-medium text-white leading-snug mb-2">
                    {video.title}
                  </h4>

                  <p className="text-xs text-slate-400 mt-auto pt-2 border-t border-white/10 w-full">
                    {isSelected ? 'En reproducción en el visor principal' : video.accessibilityNote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
