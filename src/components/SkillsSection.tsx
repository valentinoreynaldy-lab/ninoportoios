import {
  Bot,
  Clock,
  FileSpreadsheet,
  Gamepad2,
  GitBranch,
  Globe,
  HeartHandshake,
  MessageSquare,
  Palette,
  Users,
} from 'lucide-react';
import { Reveal } from './Reveal';

const HARD_SKILLS = [
  { name: 'Canva', icon: Palette },
  { name: 'Microsoft Office', icon: FileSpreadsheet },
  { name: 'Prompt Engineering & AI Tools', icon: Bot },
  { name: 'Pembuatan Web dengan AI (Google AI Studio)', icon: Globe },
  { name: 'Dasar GitHub', icon: GitBranch },
  { name: 'Manajemen Tim Esport', icon: Gamepad2 },
];

const SOFT_SKILLS = [
  { name: 'Kepemimpinan Tim', icon: Users },
  { name: 'Komunikasi', icon: MessageSquare },
  { name: 'Manajemen Waktu', icon: Clock },
  { name: 'Pelayanan Pelanggan', icon: HeartHandshake },
];

export function SkillsSection() {
  return (
    <section
      id="skill"
      className="border-t border-[#4A1942]/10 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#4A1942] sm:text-4xl">
              Skill
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1 w-14 rounded-full bg-[#F4B942]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-[#4A1942]">
                Hard skill
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {HARD_SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#4A1942]/10 bg-white px-5 py-4 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/12 text-[#9D4EDD]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-semibold leading-snug text-[#2D1B33] sm:text-base">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[#4A1942]">
                Soft skill
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {SOFT_SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#4A1942]/10 bg-white px-5 py-4 shadow-[0_2px_12px_rgba(74,25,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A855F7]/40 hover:shadow-[0_8px_20px_rgba(74,25,66,0.08)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4B942]/20 text-[#4A1942]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-semibold leading-snug text-[#2D1B33] sm:text-base">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
