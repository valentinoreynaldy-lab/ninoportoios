import { ArrowUpRight, Mail, MessageCircle, Video } from 'lucide-react';
import { Reveal } from './Reveal';

const CONTACT_LINKS = [
  {
    label: 'WhatsApp',
    value: '+62 882-4558-2962',
    href: 'https://wa.me/6288245582962',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'Valentinoper080@gmail.com',
    href: 'mailto:Valentinoper080@gmail.com',
    icon: Mail,
  },
  {
    label: 'TikTok',
    value: '@ninuninuuu72',
    href: 'https://www.tiktok.com/@ninuninuuu72',
    icon: Video,
  },
];

export function ContactSection() {
  return (
    <section
      id="kontak"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Kontak
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CONTACT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col justify-between gap-3 rounded-2xl bg-[#4A1942] p-5 text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#9D4EDD] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5FF]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#F4B942] transition-colors duration-200 group-hover:bg-white/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4B942]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white/75">
                      {item.label}
                    </p>
                    <p className="[overflow-wrap:anywhere] mt-0.5 font-display text-sm font-semibold leading-snug text-white">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#4A1942]/10 py-8">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p className="text-sm text-[#2D1B33]/75">
          &copy; 2026 Valentino Nyoman Reynaldi Permadi
        </p>
      </div>
    </footer>
  );
}
