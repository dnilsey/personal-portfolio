import type { SocialResponse } from "@portfolio/types";
import { SOCIAL_PLATFORMS } from "@/constants/socials";
import { classNames } from "@/lib/classnames";

export default function SocialLinks({
  socials,
  className,
}: {
  socials: SocialResponse[];
  className?: string;
}) {
  if (socials.length === 0) return null;

  return (
    <div className={classNames("flex items-center gap-4", className)}>
      {socials.map(({ id, platform, url }) => {
        const { name, Icon } = SOCIAL_PLATFORMS[platform];
        return (
          <a
            key={id}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <Icon className="w-7 h-7" />
          </a>
        );
      })}
    </div>
  );
}
