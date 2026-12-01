import { GraduationCap } from 'lucide-react';
import { Reveal } from './Reveal';

const EDUCATION_LIST = [
  {
    institution: 'Politeknik Internasional Bali (PIB)',
    program: 'Bisnis Digital & AI Innovation',
    period: '2026 - Sekarang (Semester 1)',
    current: true,
  },
  {
    institution: 'SMAK Santo Yoseph Denpasar',
    program: 'Jurusan IPS',
    period: '2023 - 2026',
    current: false,
  },
];

export function EducationSection() {
  return (
    <section
      id="pendidikan"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Pendidikan
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l border-[#A855F7]/35 pl-7 sm:pl-9">
              {EDUCATION_LIST.map((item) => (
                <li key={item.institution} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[45px] ${
                      item.current
                        ? 'border-[#4A1942] bg-[#F4B942]'
                        : 'border-[#9D4EDD] bg-[#FAF5FF]'
                    }`}
                  />

                  <div className="rounded-2xl border border-[#4A1942]/10 bg-white p-5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)] sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/12 text-[#4A1942]">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#4A1942] sm:text-xl">
                            {item.institution}
                          </h3>
                          <p className="mt-1 text-base font-medium text-[#2D1B33]">
                            {item.program}
                          </p>
                          <p className="mt-1 text-sm font-medium tabular-nums text-[#9D4EDD]">
                            {item.period}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
