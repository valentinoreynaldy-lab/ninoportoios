import { Cpu, RefreshCw, ScanLine, ShoppingBag, Trash2 } from 'lucide-react';
import { Reveal } from './Reveal';

export function ProjectsSection() {
  return (
    <section
      id="proyek"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Proyek
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Card 1: LoopStyle */}
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#4A1942]/10 bg-white shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
              <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#A855F7] via-[#9D4EDD] to-[#4A1942] p-5">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F4B942]/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-white/10"
                />
                <div className="relative flex items-center gap-3 transition-transform duration-200 group-hover:scale-105">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4B942] text-[#4A1942] shadow-sm">
                    <RefreshCw className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div>
                  <span className="inline-block rounded-lg bg-[#F4B942]/25 px-2.5 py-1 font-display text-xs font-semibold text-[#4A1942]">
                    Konsep | Rencana Tugas UAS
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#4A1942]">
                  LoopStyle
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#2D1B33]/85 sm:text-base">
                  Website thrifting untuk jual beli barang bekas layak pakai.
                  Masalah: barang bekas yang masih bagus sering terbuang dan
                  sulit dijual. Fitur rencana: katalog barang, upload barang,
                  chat penjual-pembeli.
                </p>
                <p className="mt-4 border-t border-[#4A1942]/10 pt-3 text-xs font-semibold text-[#9D4EDD] sm:text-sm">
                  Status: Dalam perencanaan
                </p>
              </div>
            </article>

            {/* Card 2: Smart Trash Bin */}
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#4A1942]/10 bg-white shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]">
              <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#4A1942] via-[#7B2CBF] to-[#A855F7] p-5">
                <div
                  aria-hidden="true"
                  className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#F4B942]/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[#A855F7]/30"
                />
                <div className="relative flex items-center gap-3 transition-transform duration-200 group-hover:scale-105">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Trash2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4B942] text-[#4A1942]">
                      <ScanLine className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white">
                      <Cpu className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div>
                  <span className="inline-block rounded-lg bg-[#F4B942]/25 px-2.5 py-1 font-display text-xs font-semibold text-[#4A1942]">
                    Konsep | Rencana Tugas UAS
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#4A1942]">
                  Smart Trash Bin
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#2D1B33]/85 sm:text-base">
                  Tong sampah pintar berbasis AI untuk lingkungan kampus.
                  Masalah: sampah organik dan anorganik sering tercampur. Fitur
                  rencana: kamera, scanner AI, tangan robot pemilah, laporan
                  otomatis.
                </p>
                <p className="mt-4 border-t border-[#4A1942]/10 pt-3 text-xs font-semibold text-[#9D4EDD] sm:text-sm">
                  Status: Dalam perencanaan
                </p>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
