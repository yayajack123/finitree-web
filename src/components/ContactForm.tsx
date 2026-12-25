import { useState, type FormEvent } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";

const services = ["UI/UX Design", "Website", "Mobile App", "Custom Software", "IT Consulting", "Not sure yet"];
const field =
  "w-full border-0 border-b border-ash bg-transparent px-0 py-3 text-[18px] text-ink outline-none placeholder:text-[#838384] focus:border-ink transition-colors";
const lbl = "block text-[20px] leading-7 font-medium";

// No backend yet: the form composes the brief and opens WhatsApp with it prefilled.
export default function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Hi Finitree! I'd like to discuss a project.",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("company") && `Company: ${f.get("company")}`,
      picked.length && `Interested in: ${picked.join(", ")}`,
      `Project: ${f.get("message")}`,
      f.get("source") && `Heard about us via: ${f.get("source")}`,
    ].filter(Boolean);
    const base = contact.whatsapp.split("?")[0];
    window.open(`${base}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-9 rounded-[17.6px] bg-white p-8 md:p-12">
      <div>
        <label htmlFor="name" className={lbl}>Your name</label>
        <input id="name" name="name" required autoComplete="name" placeholder="First and last name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={lbl}>Work email</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
      </div>
      <div>
        <label htmlFor="company" className={lbl}>Company <span className="text-graphite">(optional)</span></label>
        <input id="company" name="company" autoComplete="organization" placeholder="Company or organisation" className={field} />
      </div>
      <fieldset>
        <legend className={lbl}>What can we help with?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {services.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={picked.includes(s)}
              onClick={() => toggle(s)}
              className={cn(
                "h-10 rounded-full border px-4 text-[15px] font-medium transition-colors",
                picked.includes(s) ? "border-brand bg-brand text-white" : "border-ink/15 hover:bg-paper",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className={lbl}>Tell us about your project</label>
        <textarea id="message" name="message" required rows={4} placeholder="What are you building, what's slowing you down, and when do you need it?" className={cn(field, "resize-y")} />
      </div>
      <div>
        <label htmlFor="source" className={lbl}>How did you hear about us? <span className="text-graphite">(optional)</span></label>
        <input id="source" name="source" placeholder="Google, Instagram, a recommendation…" className={field} />
      </div>
      <Button type="submit" className="h-14 w-full gap-2 rounded-full px-8 text-[20px] font-medium sm:w-auto sm:self-start">
        <WhatsappLogo size={22} /> Send via WhatsApp
      </Button>
      <p className="text-[14px] leading-5 text-graphite">
        Prefer email? Write to{" "}
        <a href={`mailto:${contact.email}`} className="text-ink underline underline-offset-2">{contact.email}</a>. We use your details only to reply.
      </p>
    </form>
  );
}
