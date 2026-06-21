import { FaFacebookF, FaInstagram, FaTiktok, FaLinkedinIn } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import type { IconType } from "react-icons";
import { SOCIALS } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const ICONS: Record<string, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  linkedin: FaLinkedinIn,
  gmail: SiGmail,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.id];
        const isMail = s.url.startsWith("mailto:");
        return (
          <a
            key={s.id}
            href={s.url}
            aria-label={s.label}
            title={s.label}
            {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:text-foreground"
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="pointer-events-none absolute -top-9 scale-90 rounded-full border border-border bg-popover px-2.5 py-1 text-[11px] font-medium opacity-0 shadow-card transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
              {s.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
