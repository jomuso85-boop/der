import { useState } from 'react';
import { ChevronDown, Play, Scale } from 'lucide-react';
import { LEGAL_NORMS } from '../data/peruLegalData';

interface LegalFrameworkSectionProps {
  onSelectVideoById: (youtubeId: string) => void;
}

export function LegalFrameworkSection({ onSelectVideoById }: LegalFrameworkSectionProps) {
  const [selectedNormId, setSelectedNormId] = useState<string>(LEGAL_NORMS[0].id);
  const [expandedArticle, setExpandedArticle] = useState<string | null>(
    `${LEGAL_NORMS[0].id}-0`
  );

  const activeNorm = LEGAL_NORMS.find((n) => n.id === selectedNormId) ?? LEGAL_NORMS[0];

  const handleNormChange = (normId: string) => {
    setSelectedNormId(normId);
    setExpandedArticle(`${normId}-0`);
  };

  return (
    <section
      id="marco-legal"
      aria-labelledby="marco-legal-heading"
      className="border-t border-[#E2E5EA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#525866] mb-3">
              01 · Marco Normativo del Perú
            </p>
            <h2
              id="marco-legal-heading"
              className="font-editorial text-3xl font-medium tracking-tight text-[#111419] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              Leyes vigentes que protegen a las personas sordas y con discapacidad
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Selecciona una norma para consultar sus artículos clave, su explicación en lenguaje
            sencillo y las obligaciones exigibles a instituciones públicas y privadas en el Perú.
          </p>
        </div>

        {/* Interactive Norm Selector (Functional Tabs) */}
        <div
          role="tablist"
          aria-label="Normas del marco legal peruano"
          className="mb-12 flex flex-wrap gap-2 border-b border-[#E2E5EA] pb-4"
        >
          {LEGAL_NORMS.map((norm) => {
            const isActive = norm.id === activeNorm.id;
            return (
              <button
                key={norm.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleNormChange(norm.id)}
                className={`min-h-[42px] px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E7EBEF] hover:text-[#111419]'
                }`}
              >
                <span className="font-mono text-xs opacity-85 mr-2">{norm.code}</span>
                <span>{norm.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 70 / 30 Editorial Reading Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 70% Reading Column */}
          <div className="lg:col-span-8">
            <div className="mb-8 border-b border-[#E2E5EA] pb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                <span className="font-mono font-medium text-[#9E1B2A]">{activeNorm.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNorm.promulgationDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNorm.scope}</span>
              </div>

              <h3 className="font-editorial text-2xl font-medium text-[#111419] sm:text-3xl leading-snug mb-5">
                {activeNorm.officialTitle}
              </h3>

              <p className="drop-cap max-w-prose text-base leading-[1.8] text-[#272D36]">
                {activeNorm.leadParagraph}
              </p>
            </div>

            {/* Expandable Key Articles */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h4 className="font-editorial text-xl font-medium text-[#111419]">
                  Artículos fundamentales y lectura en lenguaje sencillo
                </h4>
                <span className="font-mono text-xs text-[#525866] tabular-nums">
                  {activeNorm.articles.length} disposiciones clave
                </span>
              </div>

              <div className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
                {activeNorm.articles.map((art, index) => {
                  const key = `${activeNorm.id}-${index}`;
                  const isOpen = expandedArticle === key;
                  return (
                    <div key={key} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedArticle(isOpen ? null : key)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#1B365D] cursor-pointer"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                          <span className="font-mono text-xs font-semibold text-[#1B365D] tabular-nums shrink-0 w-20">
                            {art.articleNumber}
                          </span>
                          <span className="text-base font-semibold text-[#111419]">
                            {art.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#525866] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1B365D]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="pb-6 pt-1 sm:pl-24 space-y-5">
                          <p className="text-sm leading-relaxed text-[#374151] max-w-prose">
                            {art.summary}
                          </p>

                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-[#E2E5EA] pt-4">
                            <div>
                              <p className="font-mono text-xs text-[#1B365D] font-medium mb-1.5">
                                En lenguaje sencillo
                              </p>
                              <p className="text-sm leading-relaxed text-[#1F2937]">
                                {art.plainLanguage}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-xs text-[#9E1B2A] font-medium mb-1.5">
                                Obligación exigible
                              </p>
                              <p className="text-sm leading-relaxed text-[#1F2937]">
                                {art.obligation}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 30% Archival Margin Sidebar */}
          <aside className="lg:col-span-4 lg:border-l lg:border-[#E2E5EA] lg:pl-8 space-y-8">
            {/* Accession Metadata Definition List */}
            <div>
              <p className="font-mono text-xs text-[#525866] mb-4">Ficha Jurídica</p>
              <dl className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA] text-sm">
                <div className="py-3">
                  <dt className="text-xs text-[#6B7280] mb-1">Identificación</dt>
                  <dd className="font-mono font-medium text-[#111419]">{activeNorm.code}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#6B7280] mb-1">Fecha / Vigencia</dt>
                  <dd className="text-[#111419]">{activeNorm.promulgationDate}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#6B7280] mb-1">Reglamento / Rango</dt>
                  <dd className="text-[#111419]">{activeNorm.regulation}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#6B7280] mb-1">Entidad rectora</dt>
                  <dd className="text-[#111419]">{activeNorm.rectorEntity}</dd>
                </div>
              </dl>
            </div>

            {/* Editorial Pull Quote (Top & bottom hairline, no thick left bar) */}
            <blockquote className="border-t border-b border-[#D6DBE2] py-6">
              <p className="font-editorial text-lg italic leading-relaxed text-[#1B365D]">
                «{activeNorm.impactQuote}»
              </p>
            </blockquote>

            {/* Direct Link to Related LSP Video */}
            <div className="bg-[#F3F4F6] p-6 border border-[#E2E5EA]">
              <div className="flex items-center gap-2 text-xs text-[#525866] mb-2">
                <Scale className="h-3.5 w-3.5 text-[#1B365D]" aria-hidden="true" />
                <span>Recurso audiovisual accesible</span>
              </div>
              <h4 className="font-editorial text-lg font-medium text-[#111419] mb-2">
                Ver esta norma en Lengua de Señas Peruana
              </h4>
              <p className="text-xs leading-relaxed text-[#4B5563] mb-4">
                Abre directamente el video interpretado en LSP con subtítulos en español para esta
                normativa.
              </p>
              <button
                type="button"
                onClick={() => onSelectVideoById(activeNorm.relatedVideoId)}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#1B365D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#132847] whitespace-nowrap cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Reproducir video en LSP</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
