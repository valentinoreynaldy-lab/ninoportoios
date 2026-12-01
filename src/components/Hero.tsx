import { ArrowRight, Mail, MessageCircle, Video } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="beranda"
      className="relative overflow-x-clip pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 flex flex-col items-start text-left lg:order-1 lg:col-span-6"
        >
          <p className="font-display text-lg font-semibold text-[#9D4EDD] sm:text-xl">
            Halo, aku Nino
          </p>

          <h1 className="mt-2.5 font-display text-4xl font-extrabold tracking-tight text-[#4A1942] text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            Valentino Reynaldi
          </h1>

          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-[#2D1B33] sm:text-lg">
            Mahasiswa Bisnis Digital &amp; AI Innovation, Politeknik Internasional Bali
          </p>

          <p className="mt-2.5 max-w-lg text-base italic text-[#2D1B33]/80 sm:text-lg">
            &ldquo;Santai saat bercanda, serius saat bekerja.&rdquo;
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#kontak"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#4A1942] px-7 py-3 font-display text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9D4EDD] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5FF] whitespace-nowrap shrink-0"
            >
              Hubungi Saya
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#proyek"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#4A1942]/30 bg-transparent px-7 py-3 font-display text-sm font-semibold text-[#4A1942] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A1942] hover:bg-[#4A1942]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5FF] whitespace-nowrap shrink-0"
            >
              Lihat Proyek
            </a>
          </div>

          {/* Achievement highlights row */}
          <div className="mt-7 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex flex-col justify-center rounded-2xl border border-[#4A1942]/10 bg-white px-4 py-3 shadow-xs">
              <p className="font-display text-xl font-extrabold tabular-nums text-[#9D4EDD]">
                7x
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold text-[#4A1942] sm:text-sm">
                Juara 1 Tingkat Provinsi
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-[#4A1942]/10 bg-white px-4 py-3 shadow-xs">
              <p className="font-display text-xl font-extrabold tabular-nums text-[#9D4EDD]">
                2x
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold text-[#4A1942] sm:text-sm">
                Juara 3 Nasional
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-[#F4B942]/60 bg-[#F4B942]/15 px-4 py-3 shadow-xs">
              <p className="font-display text-sm font-extrabold leading-snug text-[#4A1942] sm:text-base">
                Esport Leader
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#2D1B33]/85">
                Mobile Legends
              </p>
            </div>
          </div>

          {/* Small social media icon links */}
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://wa.me/6288245582962"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4A1942]/15 bg-white text-[#4A1942] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9D4EDD] hover:bg-[#4A1942] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.tiktok.com/@ninuninuuu72"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4A1942]/15 bg-white text-[#4A1942] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9D4EDD] hover:bg-[#4A1942] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <Video className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href="mailto:Valentinoper080@gmail.com"
              aria-label="Email"
              title="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4A1942]/15 bg-white text-[#4A1942] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9D4EDD] hover:bg-[#4A1942] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6"
        >
          <div className="relative mx-auto flex w-full max-w-[360px] items-end justify-center sm:max-w-[430px] lg:max-w-[470px]">
            {/* Subtle secondary gold organic accent */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-3 h-24 w-24 text-[#F4B942]/35 sm:h-28 sm:w-28"
            >
              <path
                fill="currentColor"
                d="M42.7,-64.5C55.4,-55.8,65.7,-43.4,72.1,-29.2C78.4,-15.1,80.9,0.9,76.8,15.3C72.7,29.8,62.1,42.7,49.4,53.3C36.8,63.9,22.1,72.3,5.8,75.4C-10.5,78.5,-28.3,76.3,-42.3,67.3C-56.2,58.3,-66.3,42.4,-71.3,25.5C-76.3,8.7,-76.2,-9.2,-69.8,-24.6C-63.4,-40,-50.6,-52.9,-36.4,-61.1C-22.1,-69.3,-6.5,-72.9,7.6,-71.6C21.7,-70.3,30.1,-73.2,42.7,-64.5Z"
                transform="translate(100 100)"
              />
            </svg>

            {/* Primary organic bright purple blob */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="pointer-events-none h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(157,78,221,0.18)]"
            >
              <defs>
                <linearGradient id="ninoBlobGradient" x1="12%" y1="8%" x2="88%" y2="92%">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#9D4EDD" />
                </linearGradient>
              </defs>
              <path
                fill="url(#ninoBlobGradient)"
                d="M417.5,297.5Q391,345,355.5,388.5Q320,432,260,449Q200,466,143.5,436.5Q87,407,58,349Q29,291,34,225.5Q39,160,82,110.5Q125,61,191,42.5Q257,24,319.5,51.5Q382,79,424,134.5Q466,190,455,245Q444,300,417.5,297.5Z"
              />
            </svg>

            {/* Transparent portrait placed directly over the blob with zero frame or extra background */}
            <img
              src="/assets/nino-portrait.png"
              alt="Valentino Reynaldi (Nino)"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[106%] w-auto max-w-none -translate-x-1/2 select-none object-contain object-bottom drop-shadow-[0_12px_24px_rgba(74,25,66,0.18)] [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
