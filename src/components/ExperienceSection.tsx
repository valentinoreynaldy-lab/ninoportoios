import { Trophy } from 'lucide-react';
import { Reveal } from './Reveal';

const ACHIEVEMENTS = [
  {
    year: '2025',
    title: 'Juara 1 Piala Gubernur (Tingkat Provinsi)',
    detail: 'Esport Mobile Legends, mewakili SMAK Santo Yoseph Denpasar',
    organizer: null,
    isFirstPlace: true,
  },
  {
    year: '2024',
    title: 'Juara 3 Nasional, Turnamen RRQ MABAR',
    organizer: 'Diselenggarakan oleh RRQ',
    detail: 'Esport Mobile Legends',
    isFirstPlace: false,
  },
  {
    year: '2024',
    title: 'Juara 3 Nasional, Universitas Terbuka',
    organizer: null,
    detail: 'Esport Mobile Legends',
    isFirstPlace: false,
  },
  {
    year: '2024',
    title: 'Juara 1 Piala Pelajar se-Bali',
    organizer: null,
    detail: 'Esport Mobile Legends',
    isFirstPlace: true,
  },
  {
    year: '2024',
    title: 'Juara 1 Porjar',
    organizer: null,
    detail: 'Esport Mobile Legends',
    isFirstPlace: true,
  },
  {
    year: '2024',
    title: 'Juara 1 Piala Walikota Cup',
    organizer: null,
    detail: 'Esport Mobile Legends',
    isFirstPlace: true,
  },
];

export function ExperienceSection() {
  return (
    <section
      id="pengalaman"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Pengalaman &amp; Prestasi
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-5 border-l border-[#A855F7]/35 pl-7 sm:pl-9">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[37px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#9D4EDD] bg-[#FAF5FF] sm:-left-[45px]"
                  />

                  <div className="rounded-2xl border border-[#4A1942]/10 bg-white p-5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)] sm:p-6">
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          item.isFirstPlace
                            ? 'bg-[#F4B942]/20 text-[#9D4EDD]'
                            : 'bg-[#A855F7]/12 text-[#9D4EDD]'
                        }`}
                      >
                        <Trophy
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-[#4A1942] sm:text-xl">
                          {item.title}
                        </h3>
                        {item.organizer && (
                          <p className="mt-1 text-base font-medium text-[#2D1B33]">
                            {item.organizer}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-[#2D1B33]/85 sm:text-base">
                          {item.detail}
                        </p>
                        <p className="mt-1 text-sm font-medium tabular-nums text-[#9D4EDD]">
                          {item.year}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}

              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#4A1942] bg-[#F4B942] sm:-left-[45px]"
                />

                <div className="rounded-2xl border border-[#F4B942]/70 bg-[#F4B942]/15 p-5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)] sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4B942]/35 text-[#4A1942]">
                      <Trophy
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#4A1942] sm:text-xl">
                        Esport Leader Mobile Legends
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#2D1B33] sm:text-base">
                        Memimpin tim sekolah SMAK Santo Yoseph Denpasar dengan
                        total 7x Juara 1 Tingkat Provinsi dan 2x Juara 3
                        Nasional.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </ol>

            <p className="mt-5 pl-7 text-sm text-[#2D1B33]/65 sm:pl-9">
              Dan beberapa gelar juara lainnya.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
