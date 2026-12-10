import type { Heading } from "@/i18n/en";

const BASE = "clamp(3rem,13vw,7rem)";

/** Two-line section title: a loud first word with a small brush word, then the second line. */
export const PosterHeading = ({
  heading,
  className = "",
  secondFont = "poster",
}: {
  heading: Heading;
  className?: string;
  /** The billionaire section sets its second line in condensed caps. */
  secondFont?: "poster" | "display";
}) => (
  <h2 className={className}>
    <span className="block font-poster" style={{ fontSize: BASE }}>
      {heading.first}
      {heading.script && (
        <>
          {" "}
          <span className="font-script text-[0.5em] ml-1">{heading.script}</span>
        </>
      )}
    </span>
    <span
      className={`block ${secondFont === "poster" ? "font-poster" : "font-display leading-[0.92]"}`}
      style={{ fontSize: heading.secondSize ?? (secondFont === "poster" ? BASE : "clamp(3rem,13.5vw,7.5rem)") }}
    >
      {heading.second}
    </span>
  </h2>
);
