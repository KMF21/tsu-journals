import { Mail } from "lucide-react";
import Image from "next/image";

import { initials } from "@/lib/format";
import { urlFor } from "@/sanity/lib/image";
import type { BoardMemberData } from "@/sanity/lib/types";

function OrcidIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#A6CE39" />
      <path fill="#fff" d="M8.2 17.4H6.8V7.6h1.4v9.8Zm-.7-11.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm3.2 1.4h3.7c3.5 0 5 2.5 5 4.9 0 2.6-2 4.9-5 4.9h-3.7V7.6Zm1.4 8.5h2.2c3.2 0 3.9-2.4 3.9-3.6 0-2-1.3-3.6-3.9-3.6h-2.2v7.2Z" />
    </svg>
  );
}

export function EditorCard({
  member,
  featured = false,
  className = "",
}: {
  member: BoardMemberData;
  featured?: boolean;
  className?: string;
}) {
  const fullName = [member.honorific, member.name].filter(Boolean).join(" ");
  return (
    <div
      className={`flex gap-4 rounded-(--radius-card) bg-white p-5 shadow-(--shadow-soft) ${
        featured ? "border-t-4 border-accent md:p-7" : ""
      } ${className}`}
    >
      <span
        className={`relative shrink-0 overflow-hidden rounded-full bg-accent-tint ${featured ? "size-24" : "size-16"}`}
      >
        {member.photo ? (
          <Image
            src={urlFor(member.photo).width(200).height(200).fit("crop").url()}
            alt={fullName}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <span className="flex size-full items-center justify-center font-heading font-bold text-accent">
            {initials(member.name ?? "")}
          </span>
        )}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wider text-accent uppercase">{member.role}</p>
        <p className={`mt-1 font-heading font-semibold text-ink ${featured ? "text-xl" : ""}`}>{fullName}</p>
        {member.affiliation ? <p className="mt-1 text-sm">{member.affiliation}</p> : null}
        {member.country && !member.affiliation?.toLowerCase().includes(member.country.toLowerCase()) ? (
          <p className="text-sm text-muted">{member.country}</p>
        ) : null}
        {featured && member.bio ? <p className="mt-3 text-sm leading-relaxed">{member.bio}</p> : null}
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
          {member.orcid ? (
            <a
              href={`https://orcid.org/${member.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
            >
              <OrcidIcon /> ORCID
            </a>
          ) : null}
          {member.email ? (
            <a href={`mailto:${member.email}`} className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
              <Mail className="size-4" aria-hidden /> Email
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
