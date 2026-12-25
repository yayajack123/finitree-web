import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { CaretLeft, CaretRight, User } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

// Real client quotes from finitree.com (homepage "In their words").
// Numbers are facts from each project's case study (content/work/*.md), not performance claims.
const items = [
  {
    name: "Agung Rai Sujana",
    role: "Creative Director, Pokdarwis Kelan",
    logo: "kelan-beach",
    quote:
      "Finitree team are just amazing. We have had some personal websites and dashboards. The team always delivered on time. The best quality with endless iterations. Good job!",
    stats: [
      { k: "3", unit: "Deliverables", label: "Interface, front end and web admin" },
      { k: "2", unit: "Sectors", label: "Community and hospitality" },
    ],
  },
  {
    name: "Roby Sadi",
    role: "Owner, Moonroco",
    logo: "moonroco",
    quote:
      "The entire Finitree team is very talented and able to create stunning visuals, UI design and animations in a timely manner. We will definitely keep working together.",
    stats: [
      { k: "3", unit: "Deliverables", label: "Web design, front end and web admin" },
      { k: "2", unit: "Disciplines", label: "Photography and video portfolio" },
    ],
  },
  {
    name: "Rama Rai Wijaya",
    role: "Owner, Dewi Sri House",
    logo: "dewi-sri-house",
    quote:
      "Trust their process. They're very experienced and know what they're doing as designers. If you listen to them, they will help elevate your brand and achieve your goals.",
    stats: [
      { k: "2", unit: "Villas", label: "Bunga Villa and Taman Sari in one site" },
      { k: "3", unit: "Deliverables", label: "Web design, front end and web admin" },
    ],
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = items[i];
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const quote = useRef<HTMLQuoteElement>(null);
  const split = useRef<SplitText | null>(null);
  const busy = useRef(false);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Slide change: current quote lines exit upward through their masks, then the new
  // slide renders and its lines rise in (see layout effect). Meta and stats cross-fade.
  const change = (n: number) => {
    if (busy.current || n === i) return;
    if (reduced() || !split.current) return setI(n);
    busy.current = true;
    gsap.timeline({ onComplete: () => { split.current?.revert(); split.current = null; setI(n); } })
      .to(split.current.lines, { yPercent: -100, duration: 0.45, ease: "power2.in", stagger: 0.05 })
      .to(root.current!.querySelectorAll("[data-t-fade]"), { y: -12, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0);
  };
  const go = (d: number) => change((i + d + items.length) % items.length);

  useLayoutEffect(() => {
    if (reduced() || !quote.current) return;
    gsap.registerPlugin(SplitText);
    split.current = SplitText.create(quote.current, { type: "lines", mask: "lines" });
    const tl = gsap.timeline({ onComplete: () => { busy.current = false; } });
    tl.from(split.current.lines, { yPercent: 100, duration: 0.8, ease: "power3.out", stagger: 0.08 })
      .fromTo(root.current!.querySelectorAll("[data-t-fade]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.15);
    return () => { tl.kill(); };
  }, [i]);

  // Auto-advance every 5s; restarts after manual nav, pauses on hover/focus and for reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => change((i + 1) % items.length), 5000);
    return () => clearTimeout(id);
  }, [i, paused]);

  return (
    <div
      ref={root}
      className="relative isolate overflow-hidden rounded-[17.6px] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="streaks -z-10" aria-hidden="true"><i></i><i></i><i></i></div>
      <div className="flex min-h-[560px] flex-col p-8 md:p-16" aria-live="polite">
        <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:justify-between md:gap-6">
          <div data-t-fade className="flex items-center gap-5">
            <div className="grid aspect-square size-16 shrink-0 place-items-center rounded-[8px] bg-white/10">
              <User size={28} weight="light" className="text-white/60" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[20px] leading-7 font-medium">{t.name},</p>
              <p className="text-[18px] leading-7 text-white/60">{t.role}</p>
            </div>
          </div>
          <div data-t-fade className="flex h-12 shrink-0 items-center">
            <img src={`/images/clients/${t.logo}.png`} alt={t.role.split(", ")[1]} className="max-h-10 w-auto max-w-[140px] object-contain opacity-90 brightness-0 invert" />
          </div>
        </div>

        <blockquote key={i} ref={quote} className="mt-auto max-w-[44ch] pt-24 text-[24px] leading-[1.45] font-medium text-white/95 md:text-[30px]">
          “{t.quote}”
        </blockquote>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-white/15 pt-10">
          <dl data-t-fade className="flex flex-wrap gap-x-16 gap-y-6">
            {t.stats.map((s) => (
              <div key={s.label}>
                <dt className="flex items-baseline gap-2">
                  <span className="text-[56px] leading-none font-normal tracking-[-1.4px]">{s.k}</span>
                  <span className="text-[18px]">{s.unit}</span>
                </dt>
                <dd className="mt-2 text-[16px] leading-6 font-medium text-white/60">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center gap-2">
            <span className="mr-3 text-[14px] text-white/60">{i + 1} / {items.length}</span>
            <Button size="icon-lg" aria-label="Previous testimonial" onClick={() => go(-1)} className="size-12 rounded-[10px] bg-white/10 text-white hover:bg-white/20">
              <CaretLeft weight="fill" />
            </Button>
            <Button size="icon-lg" aria-label="Next testimonial" onClick={() => go(1)} className="size-12 rounded-[10px] bg-white/10 text-white hover:bg-white/20">
              <CaretRight weight="fill" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
