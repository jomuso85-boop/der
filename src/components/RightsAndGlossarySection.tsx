import { useState } from 'react';
import {
  INSTITUTIONAL_DIRECTORY,
  RIGHTS_DOMAINS,
} from '../data/peruLegalData';
import { LSP_GLOSSARY, type LspGlossaryTerm } from '../data/lspAndDeafCultureData';
import { EditorialImage } from './EditorialImage';

function HandMotionDiagram({ type }: { type: LspGlossaryTerm['diagramType'] }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      aria-hidden="true"
      className="h-12 w-16 text-[#1B365D]"
    >
      <rect x="0.5" y="0.5" width="79" height="55" stroke="currentColor" strokeOpacity="0.16" />
      {type === 'sweep' && (
        <>
          <line x1="16" y1="38" x2="64" y2="38" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 22 L54 22 M48 16 L54 22 L48 28" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="22" r="3" fill="currentColor" />
        </>
      )}
      {type === 'book' && (
        <>
          <rect x="42" y="12" width="18" height="32" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 18 L38 18 M24 18 L24 34" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M30 22 L30 34 M27 31 L30 34 L33 31" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </>
      )}
      {type === 'circle' && (
        <>
          <path d="M26 28 A12 12 0 1 1 50 28" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M54 28 A12 12 0 1 1 30 28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="40" cy="28" r="2.5" fill="currentColor" />
        </>
      )}
      {type === 'balance' && (
        <>
          <line x1="16" y1="28" x2="34" y2="28" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="46" y1="28" x2="64" y2="28" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M34 22 L40 28 L34 34 M46 22 L40 28 L46 34" stroke="#9E1B2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'open' && (
        <>
          <circle cx="26" cy="28" r="4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 28 L58 18 M34 28 L60 28 M34 28 L58 38" stroke="#9E1B2A" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {type === 'heart' && (
        <>
          <circle cx="32" cy="28" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 28 L60 28 M54 22 L60 28 L54 34" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'tap' && (
        <>
          <rect x="20" y="32" width="40" height="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 12 L40 27 M35 22 L40 27 L45 22" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'wave' && (
        <>
          <circle cx="22" cy="20" r="3" fill="currentColor" />
          <path d="M26 22 Q40 34 58 26" stroke="#9E1B2A" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M53 23 L59 26 L55 31" stroke="#9E1B2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export function RightsAndGlossarySection() {
  const [selectedRightId, setSelectedRightId] = useState<string>(RIGHTS_DOMAINS[0].id);
  const [selectedGlossaryId, setSelectedGlossaryId] = useState<string>(LSP_GLOSSARY[0].id);

  const activeRight =
    RIGHTS_DOMAINS.find((r) => r.id === selectedRightId) ?? RIGHTS_DOMAINS[0];
  const activeTerm =
    LSP_GLOSSARY.find((t) => t.id === selectedGlossaryId) ?? LSP_GLOSSARY[0];

  return (
    <>
      {/* SECTION 04: Everyday Rights in Peru */}
      <section
        id="derechos"
        aria-labelledby="derechos-heading"
        className="border-t border-[#E2E5EA] py-20 lg:py-28 bg-white"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#525866] mb-3">
                04 · Derechos en la Vida Cotidiana
              </p>
              <h2
                id="derechos-heading"
                className="font-editorial text-3xl font-medium tracking-tight text-[#111419] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
              >
                Cómo se aplican tus derechos en educación, salud, justicia y empleo
              </h2>
            </div>

            {/* Domain Filter Buttons */}
            <div
              role="tablist"
              aria-label="Ámbitos de derechos de las personas sordas en el Perú"
              className="flex flex-wrap gap-1.5"
            >
              {RIGHTS_DOMAINS.map((domain) => {
                const isSelected = domain.id === activeRight.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRightId(domain.id)}
                    className={`min-h-[42px] px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B365D] text-white'
                        : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E7EBEF] hover:text-[#111419]'
                    }`}
                  >
                    {domain.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Right 2-Column Editorial Detail */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <EditorialImage
                src={activeRight.imageUrl}
                alt={activeRight.imageCaption}
                caption={activeRight.imageCaption}
                aspectClassName="aspect-[4/3]"
                className="w-full"
              />

              <div className="mt-6 border-t border-[#E2E5EA] pt-5">
                <p className="font-mono text-xs text-[#9E1B2A] mb-1.5">
                  Qué hacer si vulneran este derecho
                </p>
                <p className="text-sm leading-relaxed text-[#272D36]">
                  {activeRight.actionIfViolated}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between lg:pl-6">
              <div>
                <p className="font-mono text-xs text-[#1B365D] mb-2">{activeRight.legalBasis}</p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#111419] leading-snug mb-4">
                  {activeRight.title}
                </h3>
                <p className="text-base leading-[1.75] text-[#272D36] mb-7 max-w-prose">
                  {activeRight.summary}
                </p>

                <div className="mb-8">
                  <p className="font-mono text-xs text-[#525866] mb-3.5">
                    Garantías reconocidas por la ley peruana
                  </p>
                  <ul className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
                    {activeRight.guarantees.map((guarantee, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3.5 py-3.5 text-sm leading-relaxed text-[#1F2937]"
                      >
                        <span className="font-mono text-xs text-[#1B365D] tabular-nums pt-0.5 shrink-0">
                          0{i + 1}.
                        </span>
                        <span>{guarantee}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#F6F7F9] border border-[#E2E5EA] p-6">
                <p className="font-mono text-xs text-[#1B365D] mb-1.5">
                  Ejemplo concreto de ajuste razonable
                </p>
                <p className="text-sm leading-relaxed text-[#1F2937]">
                  {activeRight.reasonableAdjustmentExample}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: Interactive LSP Legal Glossary & Official Peru Directory */}
      <section
        id="lengua-de-senas"
        aria-labelledby="glosario-lsp-heading"
        className="border-t border-[#E2E5EA] py-20 lg:py-28 bg-[#FAFAF9]"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#525866] mb-3">
                05 · Glosario Visual y Rutas de Atención
              </p>
              <h2
                id="glosario-lsp-heading"
                className="font-editorial text-3xl font-medium tracking-tight text-[#111419] sm:text-4xl"
              >
                Vocabulario jurídico y cotidiano en Lengua de Señas Peruana
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
              Selecciona cada concepto para revisar su configuración manual, trayectoria, expresión
              facial y referencia normativa en el Perú.
            </p>
          </div>

          {/* Interactive Glossary Explorer */}
          <div className="mb-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Term Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {LSP_GLOSSARY.map((item) => {
                const isSelected = item.id === activeTerm.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedGlossaryId(item.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between p-4 text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B365D] text-white border-[#1B365D]'
                        : 'bg-white text-[#111419] border-[#E2E5EA] hover:border-[#1B365D]/40 hover:bg-[#F3F5F8]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] mb-4 ${
                        isSelected ? 'text-slate-300' : 'text-[#6B7280]'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="font-editorial text-lg font-medium leading-tight">
                      {item.term}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Term Visual Breakdown */}
            <div className="lg:col-span-5 bg-white border border-[#E2E5EA] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E2E5EA] pb-5 mb-5">
                  <div>
                    <p className="font-mono text-xs text-[#9E1B2A] mb-1">
                      Glosa LSP · {activeTerm.category}
                    </p>
                    <h3 className="font-editorial text-2xl font-medium text-[#111419]">
                      {activeTerm.term}
                    </h3>
                    <p className="font-mono text-xs text-[#525866] mt-1">{activeTerm.gloss}</p>
                  </div>
                  <HandMotionDiagram type={activeTerm.diagramType} />
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-xs text-[#1B365D] mb-1">Configuración manual</dt>
                    <dd className="leading-relaxed text-[#272D36]">{activeTerm.handshape}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-[#1B365D] mb-1">Movimiento</dt>
                    <dd className="leading-relaxed text-[#272D36]">{activeTerm.movement}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-[#1B365D] mb-1">
                      Expresión facial (rasgo no manual)
                    </dt>
                    <dd className="leading-relaxed text-[#272D36]">{activeTerm.facialCue}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-[#E2E5EA] pt-4 text-xs text-[#4B5563]">
                <span className="font-mono font-medium text-[#111419]">Referencia: </span>
                {activeTerm.legalNote}
              </div>
            </div>
          </div>

          {/* Official Institutional Directory */}
          <div className="border-t border-[#E2E5EA] pt-16">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs text-[#525866] mb-2">
                  Directorio oficial de orientación y defensa en el Perú
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#111419]">
                  Dónde acudir para trámites, registro CONADIS o denuncias
                </h3>
              </div>
              <p className="font-mono text-xs text-[#525866] tabular-nums">
                Cobertura nacional · Servicios públicos gratuitos
              </p>
            </div>

            <div className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA] bg-white">
              {INSTITUTIONAL_DIRECTORY.map((entry) => (
                <div
                  key={entry.institution}
                  className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <h4 className="font-editorial text-lg font-medium text-[#111419]">
                      {entry.institution}
                    </h4>
                    <p className="text-xs text-[#525866] mt-1">{entry.role}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs font-medium text-[#1B365D] tabular-nums">
                      {entry.channel}
                    </p>
                    <p className="text-xs text-[#9E1B2A] mt-1.5 font-medium">
                      {entry.lspAvailability}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-sm leading-relaxed text-[#374151]">{entry.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
