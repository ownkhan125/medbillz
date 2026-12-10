import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/*
  One person in the team stage: photo, name, role and a short bio.
  `link` and `linkLabel` are optional (LinkedIn profile).
  Put it inside <TeamStage />, which makes the person active while scrolling.
  Styles are in styles/people.css.

  Usage:
    <TeamMember photo="/images/team/hashim-nadeem.png" name="Hashim Nadeem" role="Co-Founder & President">
      Hashim runs client relationships at Medbillz.
    </TeamMember>
*/
export default function TeamMember({ photo, name, role, link, linkLabel, className, children }) {
  return (
    <article className={cn("team-person", className)} data-person>
      <div className="team-person-photo" data-build="fill">
        <Image
          src={photo}
          alt={`${name}, ${role} of MedBillz LLC`}
          fill
          sizes="(min-width: 1024px) 40vw, (min-width: 768px) 16rem, 8rem"
          className="object-cover object-top"
        />
      </div>
      <div className="team-person-head">
        <h3 className="team-person-name" data-build="text">
          {name}
        </h3>
        <p className="eyebrow team-person-role" data-build="fill">
          {role}
        </p>
      </div>
      <div className="team-person-more">
        <div className="team-person-more-inner">
          <p className="body-text" data-build="text">
            {children}
          </p>
          {link && (
            <Link href={link} className="team-person-link" target="_blank" rel="noopener noreferrer">
              {linkLabel}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
