"use client";

import { SOCIAL_PLATFORMS } from "@/constants/socials";
import type { ProfileResponse } from "@portfolio/types";
import ExternalLink from "../shared/svgs/ExternalLink";
import Location from "../shared/svgs/Location";
import { CONTACT } from "./data";
import { useLocalTime } from "@/hooks/useLocalTime";
import { ContactCard } from "./ContactCard";
import { EmailCard } from "./EmailCard";

const ContactDetails = ({
  email,
  location,
  socials,
}: Pick<ProfileResponse, "email" | "location" | "socials">) => {
  const localTime = useLocalTime();

  return (
    <div className="flex flex-col gap-4">
      <EmailCard email={email} />

      <ContactCard icon={<Location className="w-5 h-5" />} label="Based in">
        <div className="font-semibold">{location}</div>
        <div className="mt-1 text-sm text-muted-foreground">
          {localTime ? `It's ${localTime} here · ` : ""}
          {CONTACT.timeZoneLabel} · Open to remote
        </div>
      </ContactCard>

      <div className="grid grid-cols-2 gap-4">
        {socials.map(({ id, platform, url }) => {
          const { name, Icon } = SOCIAL_PLATFORMS[platform];
          return (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary"
            >
              <span className="flex items-center gap-3 font-semibold">
                <Icon className="w-6 h-6 text-muted-foreground transition-colors duration-200 group-hover:text-primary" />
                {name}
              </span>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default ContactDetails;
