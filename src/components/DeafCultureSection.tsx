import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PERU_IMAGES } from '../data/peruLegalData';
import { COMMUNICATION_GUIDE, DEAF_MYTHS } from '../data/lspAndDeafCultureData';
import { EditorialImage } from './EditorialImage';

export function DeafCultureSection() {
  const [selectedMythId, setSelectedMythId] = useState<string>(DEAF_MYTHS[0].id);
  const activeMyth = DEAF_MYTHS.find((m) => m.id === selectedMythId) ?? DEAF_MYTHS[0];

  return (
    <section
      id="comunidad-sorda"
      aria-labelledby="comunidad-sorda-heading"
      className="border-t border-[#E2E5EA] py-20 lg:py-28 bg-[#FAFAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Intro */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#525866] mb-3">
              03 · Identidad, Historia y Cultura Visual
            </p>
            <h2
              id="comunidad-sorda-heading"
              className="font-editorial text-3xl font-medium tracking-tight text-[#111419] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              Todo sobre las personas sordas y su riqueza cultural en el Perú
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Más allá del diagnóstico médico, las personas sordas conforman una comunidad
              lingüística y cultural vibrante con historia propia, valores visuales, humor, arte
              escénico y una lengua nacional viva: la Lengua de Señas Peruana.
            </p>
          </div>
        </div>

        {/* Full-Width Documentary Photo Feature */}
        <div className="mb-16">
          <EditorialImage
            src={PERU_IMAGES.community}
            alt="Personas sordas peruanas de distintas generaciones conversando en Lengua de Señas Peruana en un patio cultural de Lima"
            caption="Fig. 2 — Encuentro intergeneracional de la comunidad sorda peruana. Las asociaciones sordas —como la Asociación de Sordos del Perú (ASP), fundada en 1948— han sido el corazón de la transmisión cultural y la defensa de derechos."
            aspectClassName="aspect-[16/9]"
          />
        </div>

        {/* Editorial 2-Column Narrative + Fine Art Visual */}
        <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="font-mono text-xs text-[#9E1B2A] mb-2">
                Enfoque sociocultural y de derechos humanos
              </p>
              <h3 className="font-editorial text-2xl font-medium text-[#111419] mb-4">
                ¿Por qué se habla de «Comunidad Sorda» y cultura visual?
              </h3>
              <p className="drop-cap max-w-prose text-base leading-[1.8] text-[#272D36] mb-4">
                Durante décadas predominó una mirada exclusivamente clínica que veía a la persona
                sorda solo desde «lo que falta». El enfoque sociocultural —respaldado por la
                Convención de la ONU y la legislación peruana— reconoce que las personas sordas
                experimentan el mundo de forma plenamente visual y conforman una minoría lingüística
                unida por la Lengua de Señas Peruana (LSP).
              </p>
              <p className="max-w-prose text-base leading-[1.8] text-[#272D36]">
                Dentro de esta cultura existe la tradición de la <strong>seña personal</strong>{' '}
                (apodo visual único otorgado por la propia comunidad sorda a cada persona según un
                rasgo físico o de personalidad), el aplauso visual agitando ambas manos en alto, la
                poesía y narración visual en señas, y la solidaridad comunitaria a través de
                asociaciones en Lima, Arequipa, Cusco, Piura, Trujillo, Iquitos y Huancayo.
              </p>
            </div>

            {/* 5 Linguistic Parameters of LSP */}
            <div className="border-t border-[#E2E5EA] pt-8">
              <p className="font-mono text-xs text-[#1B365D] mb-2">
                Anatomía de la Lengua de Señas Peruana (LSP)
              </p>
              <h3 className="font-editorial text-2xl font-medium text-[#111419] mb-5">
                Los cinco parámetros que construyen cada seña
              </h3>
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="border-t border-[#E2E5EA] pt-3.5">
                  <dt className="text-sm font-semibold text-[#111419] mb-1">
                    1. Configuración manual
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#4B5563]">
                    La forma exacta que adoptan los dedos y la palma de una o ambas manos. Un cambio
                    mínimo modifica por completo el significado.
                  </dd>
                </div>
                <div className="border-t border-[#E2E5EA] pt-3.5">
                  <dt className="text-sm font-semibold text-[#111419] mb-1">
                    2. Ubicación en el espacio
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#4B5563]">
                    El lugar del cuerpo o del espacio neutro frente al torso donde se articula la
                    seña (frente, mentón, pecho o espacio lateral).
                  </dd>
                </div>
                <div className="border-t border-[#E2E5EA] pt-3.5">
                  <dt className="text-sm font-semibold text-[#111419] mb-1">
                    3. Movimiento y trayectoria
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#4B5563]">
                    Dirección, ritmo, repetición o contacto que determina verbos, tiempo (pasado
                    hacia atrás, futuro hacia adelante) e intensidad.
                  </dd>
                </div>
                <div className="border-t border-[#E2E5EA] pt-3.5">
                  <dt className="text-sm font-semibold text-[#111419] mb-1">
                    4. Orientación de la palma y rasgos no manuales
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#4B5563]">
                    La dirección de la palma junto con cejas, mirada, boca e inclinación corporal:
                    cumplen la función gramatical de la entonación en las lenguas orales.
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <EditorialImage
              src={PERU_IMAGES.handsArt}
              alt="Fotografía artística de manos expresivas realizando un gesto de lengua de señas sobre fondo oscuro"
              caption="Fig. 3 — Las manos, el espacio y el rostro conforman una gramática visual completa y autónoma."
              aspectClassName="aspect-[4/3]"
            />

            <div className="bg-[#F3F4F6] border border-[#E2E5EA] p-6">
              <p className="font-mono text-xs text-[#525866] mb-2">
                Diversidad dentro de la comunidad
              </p>
              <h4 className="font-editorial text-xl font-medium text-[#111419] mb-3">
                No existe una sola forma de ser persona sorda
              </h4>
              <ul className="space-y-3 text-sm leading-relaxed text-[#374151]">
                <li className="border-t border-[#E2E5EA] pt-3">
                  <strong className="text-[#111419]">Sordas usuarias de LSP:</strong> Se comunican
                  principalmente en Lengua de Señas Peruana y participan activamente en la cultura
                  sorda.
                </li>
                <li className="border-t border-[#E2E5EA] pt-3">
                  <strong className="text-[#111419]">Personas con hipoacusia:</strong> Poseen resto
                  auditivo parcial; algunas utilizan audífonos, lectura labial, subtítulos o LSP.
                </li>
                <li className="border-t border-[#E2E5EA] pt-3">
                  <strong className="text-[#111419]">Sordas bilingües y usuarias de implante:</strong>{' '}
                  Combinan la lengua de señas con el español escrito u oral según el contexto.
                </li>
                <li className="border-t border-[#E2E5EA] pt-3">
                  <strong className="text-[#111419]">Personas sordociegas:</strong> Combinan
                  discapacidad auditiva y visual, comunicándose mediante LSP táctil y guías
                  intérpretes.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Myths vs Realities Explorer */}
        <div className="mb-20 border-t border-[#E2E5EA] pt-16">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs text-[#525866] mb-2">
              Desmontando prejuicios frecuentes
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#111419]">
              Mitos y realidades sobre las personas sordas
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Myth selector list */}
            <div className="lg:col-span-5 divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
              {DEAF_MYTHS.map((item, idx) => {
                const isSelected = item.id === activeMyth.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMythId(item.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-4 py-4 px-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B365D] text-white'
                        : 'hover:bg-[#F3F4F6] text-[#111419]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums pt-0.5 shrink-0 ${
                          isSelected ? 'text-slate-300' : 'text-[#6B7280]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium leading-snug">{item.myth}</span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-white' : 'text-[#9CA3AF]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Reality Detail Panel */}
            <div className="lg:col-span-7 bg-white border border-[#E2E5EA] p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#9E1B2A] mb-2">Mito frecuente</p>
                <p className="font-editorial text-lg italic text-[#525866] mb-6 pb-6 border-b border-[#E2E5EA]">
                  {activeMyth.myth}
                </p>

                <p className="font-mono text-xs text-[#1B365D] mb-2">Realidad verificada</p>
                <h4 className="font-editorial text-2xl font-medium text-[#111419] leading-snug mb-4">
                  {activeMyth.realityTitle}
                </h4>
                <p className="text-base leading-[1.75] text-[#272D36] max-w-prose">
                  {activeMyth.realityBody}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E2E5EA] pt-5">
                <p className="font-mono text-xs text-[#525866] mb-1">Dato clave en el Perú</p>
                <p className="text-sm font-medium text-[#111419]">{activeMyth.keyFact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Respectful Communication Etiquette */}
        <div className="border-t border-[#E2E5EA] pt-16">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-[#525866] mb-2">
                Guía práctica para ciudadanos oyentes y servidores públicos
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#111419]">
                Cómo comunicarte con respeto y eficacia con una persona sorda
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#4B5563]">
              No necesitas dominar la LSP por completo para brindar un trato digno y accesible:
              estos cuatro principios eliminan la mayoría de barreras cotidianas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNICATION_GUIDE.map((rule) => (
              <article
                key={rule.number}
                className="border-t border-[#111419]/20 pt-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#1B365D] tabular-nums block mb-2.5">
                    {rule.number}
                  </span>
                  <h4 className="font-editorial text-lg font-medium text-[#111419] leading-snug mb-3">
                    {rule.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#374151] mb-5">{rule.detail}</p>
                </div>

                <div className="border-t border-[#E2E5EA] pt-3 mt-auto">
                  <p className="font-mono text-[11px] text-[#9E1B2A] mb-1">Evita</p>
                  <p className="text-xs leading-relaxed text-[#525866]">{rule.avoid}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
