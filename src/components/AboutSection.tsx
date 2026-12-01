import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Tentang Saya
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />

            <div className="mt-6 rounded-2xl border border-[#4A1942]/10 bg-white px-5 py-4 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
              <ul className="divide-y divide-[#4A1942]/10 text-sm font-medium text-[#2D1B33]">
                <li className="py-2.5 first:pt-0.5 font-display font-semibold text-[#4A1942]">
                  Esport Leader
                </li>
                <li className="py-2.5 font-display font-semibold text-[#4A1942]">
                  Mahasiswa Bisnis Digital &amp; AI
                </li>
                <li className="py-2.5 last:pb-0.5 font-display font-semibold text-[#4A1942]">
                  Fokus: Bisnis &amp; Teknologi
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-2xl text-base leading-[1.75] text-[#2D1B33] sm:text-lg">
              Halo, aku Nino! Mahasiswa semester 1 Bisnis Digital &amp; AI
              Innovation di Politeknik Internasional Bali. Sejak SMA aku aktif
              di dunia esport sebagai leader tim Mobile Legends yang mewakili
              sekolah dan membawa pulang banyak gelar juara. Dari sana aku
              belajar memimpin tim, menjaga komunikasi, dan tetap tenang saat
              tekanan tinggi. Sekarang aku mendalami bisnis digital dan AI dengan
              target membangun bisnis sendiri di masa depan.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#4A1942]/10 bg-white px-4 py-3.5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
                <p className="text-xs font-medium text-[#2D1B33]/65">Kampus</p>
                <p className="mt-0.5 font-display text-base font-bold text-[#4A1942]">
                  PIB
                </p>
              </div>
              <div className="rounded-2xl border border-[#4A1942]/10 bg-white px-4 py-3.5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
                <p className="text-xs font-medium text-[#2D1B33]/65">Jurusan</p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#4A1942] sm:text-base">
                  Bisnis Digital &amp; AI Innovation
                </p>
              </div>
              <div className="rounded-2xl border border-[#4A1942]/10 bg-white px-4 py-3.5 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
                <p className="text-xs font-medium text-[#2D1B33]/65">Semester</p>
                <p className="mt-0.5 font-display text-base font-bold tabular-nums text-[#4A1942]">
                  1
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-[#4A1942]/10 pt-4">
              <p className="text-sm font-medium text-[#2D1B33]/70">
                Nama lengkap
              </p>
              <p className="mt-0.5 font-display text-lg font-semibold text-[#4A1942] sm:text-xl">
                Valentino Nyoman Reynaldi Permadi
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
