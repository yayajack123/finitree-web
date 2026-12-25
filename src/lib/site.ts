import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const contact = {
  email: "finitree@gmail.com",
  phone: "+62 852 3680 7865",
  whatsapp: "https://wa.me/6285236807865?text=Hi%20Finitree!%20I%20would%20like%20to%20discuss%20a%20project.",
  instagram: "https://www.instagram.com/finitreetechnologies/",
  address: ["Jl. Raya Gadon No.5, Kerobokan Kaja", "Kuta Utara, Badung", "Bali 80361, Indonesia"],
  maps: "https://maps.app.goo.gl/PkHbGuBBfvQbiqi77",
};

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export const clients = ["dewi-sri-house", "dhioshopi", "inap", "kanaya", "kelan-beach", "kenak-medika", "kios-go", "lovree-invitation", "moonroco", "nami-bali", "pln-indonesia-power", "rayfish", "shyne-beauty-clinic", "swaha-coffee", "wr-tour-and-travel"];

export const ui = {
  brand: cn(buttonVariants(), "h-14 rounded-full px-6 text-[20px] leading-7 font-medium gap-2"),
  outlineDark: cn(buttonVariants({ variant: "ghost" }), "h-14 rounded-full border border-paper bg-transparent px-6 text-[20px] leading-7 font-medium text-white hover:bg-white/10 hover:text-white"),
  outline: cn(buttonVariants({ variant: "outline" }), "h-14 rounded-full border-ink/20 bg-transparent px-6 text-[20px] leading-7 font-medium hover:bg-white"),
  label: "text-[16px] leading-6 font-medium text-graphite",
  container: "mx-auto max-w-[1440px] px-6 md:px-12",
};
