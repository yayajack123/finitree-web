import { useEffect, useState } from "react";
import { List } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { navLinks as links } from "@/lib/site";


export default function Nav({ light = false }: { light?: boolean }) {
  // Header sits over the dark hero; switches to ink-on-paper once scrolled past it.
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > (light ? 40 : window.innerHeight * 0.7));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "bg-paper/90 text-ink backdrop-blur" : light ? "text-ink" : "px-2 pt-2 text-white md:px-3 md:pt-3",
      )}
    >
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12">
        <a href="/" className="flex items-center gap-2 text-[22px] font-medium tracking-tight">
          <img src="/images/logo.svg" alt="" className="h-7 w-auto" />
          Finitree.
        </a>
        <ul className="hidden items-center gap-8 text-[18px] leading-7 font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/contact"
          className={cn(
            buttonVariants(),
            "hidden h-auto rounded-full px-5 py-2 text-[18px] leading-7 font-medium md:inline-flex",
          )}
        >
          Let's talk
        </a>
        <Sheet>
          <SheetTrigger aria-label="Open menu" className="md:hidden">
            <List size={28} />
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="rounded-[24px] border-0 bg-paper p-8 pb-10 shadow-xl data-[side=bottom]:inset-x-3 data-[side=bottom]:bottom-3 data-[side=bottom]:border-t-0 duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] data-[side=bottom]:data-open:slide-in-from-bottom-full data-[side=bottom]:data-closed:slide-out-to-bottom-full data-closed:duration-300"
          >
            <SheetTitle className="flex items-center gap-2 text-[22px] font-medium">
              <img src="/images/logo.svg" alt="" className="h-7 w-auto" />
              Finitree.
            </SheetTitle>
            <ul className="mt-8 flex flex-col gap-5 text-[24px] font-medium">
              {links.map((l) => (
                <li key={l.href}>
                  <SheetClose asChild>
                    <a href={l.href}>{l.label}</a>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <a href="/contact" className={cn(buttonVariants(), "mt-10 h-14 w-full rounded-full px-6 text-[20px] font-medium")}>
              Let's talk
            </a>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
