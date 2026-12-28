import Image from "next/image";
import { typeset, type StoryCard } from "@/types/content";
import { PlayIcon } from "./icons";
import { SectorIcon } from "./SectorIcon";

/**
 * One 3:2 visual for every story. A story with its own image shows it; a story without one
 * gets a plate in its sector's colour carrying its headline figure. `large` adds the
 * story's other figures.
 */
export function StoryArt({
  story,
  sizes = "(max-width: 720px) 100vw, 33vw",
  priority = false,
  large = false,
}: {
  story: StoryCard;
  sizes?: string;
  priority?: boolean;
  large?: boolean;
}) {
  if (story.heroImage) {
    return (
      <div className="story-art">
        {story.video && (
          <div className="play-badge">
            <PlayIcon /> Watch
          </div>
        )}
        <Image
          src={story.heroImage}
          alt={story.heroImageAlt ?? ""}
          width={1200}
          height={800}
          sizes={sizes}
          priority={priority}
        />
      </div>
    );
  }

  const [figure, ...more] = story.figures ?? [];

  return (
    <div className={`story-art plate plate-${story.sector ?? "journal"}`} aria-hidden="true">
      <SectorIcon sector={story.sector} className="plate-icon" />
      {figure && (
        <div>
          <div className="plate-value">{figure.value}</div>
          <div className="plate-label">{typeset(figure.label)}</div>
          {large && more.length > 0 && (
            <div className="plate-more">
              {more.slice(0, 3).map((f) => (
                <div key={f.label}>
                  <div className="plate-more-value">{f.value}</div>
                  <div className="plate-more-label">{f.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
