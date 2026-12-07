import { useEffect, useState } from 'react';
import { ArrowDownRight, Contrast, Play, Type } from 'lucide-react';
import { KEY_PERU_STATS, PERU_IMAGES } from './data/peruLegalData';
import { LSP_VIDEOS } from './data/lspAndDeafCultureData';
import { EditorialImage } from './components/EditorialImage';
import { LegalFrameworkSection } from './components/LegalFrameworkSection';
import { LspVideoTheater } from './components/LspVideoTheater';
import { DeafCultureSection } from './components/DeafCultureSection';
import { RightsAndGlossarySection } from './components/RightsAndGlossarySection';

export default function App() {
  const [activeVideoId, setActiveVideoId] = useState<string>(LSP_VIDEOS[0].youtubeId);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [largeText, setLargeText] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.documentElement.classList.toggle('text-scale-large', largeText);
  }, [largeText]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJumpToVideo = (youtubeId: string, autoPlay = true) => {
    setActiveVideoId(youtubeId);
    setIsVideoPlaying(autoPlay);
    const el = document.getElementById('videoteca-lsp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#111419]">
      {/* Skip link for keyboard & screen-reader accessibility */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#1B365D] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Ir al contenido principal
      </a>

      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-[#E2E5EA]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#"
            className="font-editorial text-xl font-semibold tracking-tight text-[#111419] whitespace-nowrap shrink-0"
          >
            Manos y Ley
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#marco-legal"
              className="hover:text-[#111419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Marco Legal
            </a>
            <a
              href="#videoteca-lsp"
              className="hover:text-[#111419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Videoteca LSP
            </a>
            <a
              href="#comunidad-sorda"
              className="hover:text-[#111419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Comunidad Sorda
            </a>
            <a
              href="#derechos"
              className="hover:text-[#111419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Derechos
            </a>
            <a
              href="#lengua-de-senas"
              className="hover:text-[#111419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Glosario LSP
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleJumpToVideo(LSP_VIDEOS[0].youtubeId, true)}
              className="inline-flex min-h-[40px] items-center gap-2 bg-[#1B365D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132847] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Ver en Señas</span>
            </button>
          </div>
        </div>

        {/* Hairline reading depth progress indicator */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[#1B365D] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main id="contenido-principal">
        {/* HERO SECTION */}
        <section className="pt-10 pb-16 lg:pt-16 lg:pb-20">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            {/* Institutional Operational & Visual Accessibility Ribbon */}
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E5EA] pb-4 text-xs text-[#525866]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[#111419] font-medium">República del Perú</span>
                <span aria-hidden="true">·</span>
                <span>Guía Jurídica y Cultural de la Comunidad Sorda</span>
                <span aria-hidden="true">·</span>
                <span>Ley N.° 29973 y Ley N.° 29535</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLargeText((prev) => !prev)}
                  aria-pressed={largeText}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    largeText
                      ? 'bg-[#1B365D] text-white'
                      : 'text-[#374151] hover:bg-[#ECEEF1]'
                  }`}
                >
                  <Type className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{largeText ? 'Texto grande activo' : 'Texto grande'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHighContrast((prev) => !prev)}
                  aria-pressed={highContrast}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    highContrast
                      ? 'bg-[#111419] text-white'
                      : 'text-[#374151] hover:bg-[#ECEEF1]'
                  }`}
                >
                  <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{highContrast ? 'Alto contraste activo' : 'Alto contraste'}</span>
                </button>
              </div>
            </div>

            {/* Balanced 2-Column Editorial Hero Split */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="font-mono text-xs text-[#9E1B2A] mb-4">
                    Observatorio de Accesibilidad y Lengua de Señas Peruana
                  </p>
                  <h1 className="font-editorial text-4xl font-medium tracking-tight text-[#111419] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] mb-6">
                    Derechos visibles para la comunidad sorda del Perú
                  </h1>
                  <p className="max-w-xl text-base sm:text-lg leading-[1.7] text-[#374151] mb-8">
                    Una guía completa sobre el marco legal peruano de las personas con
                    discapacidad, el reconocimiento oficial de la Lengua de Señas Peruana (LSP),
                    videos interpretados y todo lo esencial sobre la identidad y cultura de las
                    personas sordas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleJumpToVideo(LSP_VIDEOS[0].youtubeId, true)}
                    className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132847] whitespace-nowrap cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Explorar videos en LSP</span>
                  </button>
                  <a
                    href="#marco-legal"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#CBD2DC] bg-white px-5 py-3 text-sm font-medium text-[#111419] transition-colors hover:border-[#1B365D] hover:text-[#1B365D] whitespace-nowrap"
                  >
                    <span>Consultar leyes vigentes</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <EditorialImage
                  src={PERU_IMAGES.hero}
                  alt="Mujer sorda peruana comunicándose con claridad en Lengua de Señas Peruana en una biblioteca luminosa de Lima"
                  caption="Fig. 1 — La Lengua de Señas Peruana (LSP) es reconocida oficialmente en el Perú mediante la Ley N.° 29535 como lengua natural y patrimonio vivo de la comunidad sorda."
                  aspectClassName="aspect-[4/3]"
                  priority
                />
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Strip Below Hero */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-b border-[#E2E5EA] py-8 sm:grid-cols-2 lg:grid-cols-4">
              {KEY_PERU_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col justify-between">
                  <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B365D] tabular-nums mb-1.5">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-[#111419] leading-snug mb-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#525866]">{stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: Legal Framework */}
        <LegalFrameworkSection
          onSelectVideoById={(ytId) => handleJumpToVideo(ytId, true)}
        />

        {/* SECTION 02: LSP Video Theater */}
        <LspVideoTheater
          activeYoutubeId={activeVideoId}
          isPlaying={isVideoPlaying}
          onSelectVideo={(ytId, autoPlay = true) => {
            setActiveVideoId(ytId);
            setIsVideoPlaying(autoPlay);
          }}
          onStartPlayback={() => setIsVideoPlaying(true)}
        />

        {/* SECTION 03: Everything about Deaf People & Culture */}
        <DeafCultureSection />

        {/* SECTION 04 & 05: Everyday Rights, LSP Glossary & Official Directory */}
        <RightsAndGlossarySection />
      </main>

      {/* Quiet Institutional Editorial Footer */}
      <footer className="border-t border-[#E2E5EA] bg-white py-14 text-sm text-[#4B5563]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-10 border-b border-[#E2E5EA]">
            <div className="md:col-span-5">
              <p className="font-editorial text-xl font-semibold text-[#111419] mb-2">
                Manos y Ley
              </p>
              <p className="text-sm leading-relaxed text-[#525866] max-w-md">
                Portal informativo y educativo dedicado a difundir el marco legal de las personas
                con discapacidad en el Perú, la Lengua de Señas Peruana (LSP) y la cultura de la
                comunidad sorda.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-xs text-[#111419] mb-3">Normativa de referencia</p>
              <ul className="space-y-2 text-xs text-[#525866]">
                <li>Ley N.° 29973 — Ley General de la Persona con Discapacidad</li>
                <li>Ley N.° 29535 — Reconocimiento Oficial de la LSP</li>
                <li>D.S. N.° 006-2017-MIMP — Reglamento de la Ley N.° 29535</li>
                <li>Convención sobre los Derechos de las Personas con Discapacidad (ONU)</li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-xs text-[#111419] mb-3">Secciones</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#marco-legal" className="hover:text-[#111419] hover:underline">
                    Marco Legal del Perú
                  </a>
                </li>
                <li>
                  <a href="#videoteca-lsp" className="hover:text-[#111419] hover:underline">
                    Videoteca en LSP
                  </a>
                </li>
                <li>
                  <a href="#comunidad-sorda" className="hover:text-[#111419] hover:underline">
                    Cultura y Comunidad Sorda
                  </a>
                </li>
                <li>
                  <a href="#derechos" className="hover:text-[#111419] hover:underline">
                    Derechos Cotidianos
                  </a>
                </li>
                <li>
                  <a href="#lengua-de-senas" className="hover:text-[#111419] hover:underline">
                    Glosario Visual y Directorio
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
            <p>
              Contenido informativo basado en legislación vigente de la República del Perú y
              fuentes públicas del CONADIS e INEI.
            </p>
            <p className="font-mono">Lima, Perú · Accesibilidad e Inclusión</p>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
            <p className="font-mono text-xs text-[#111419] mb-3">Alumna: Gracce Muñoz Vilchez</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
