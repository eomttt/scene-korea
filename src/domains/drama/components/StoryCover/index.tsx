import type { DramaCardData } from "../../models/model-drama-card";
import { ImageCarousel } from "../ImageCarousel";

export function StoryCover({ route, priority = false }: { route: DramaCardData; priority?: boolean }) {
  if (route.images.length > 0 || route.officialClip) {
    return (
      <ImageCarousel
        images={route.images}
        officialClip={route.officialClip}
        priority={priority}
        variant="card"
      />
    );
  }
  return (
    <div className={`story-cover ${route.format === "Film" ? "cover-film" : ""}`} aria-label={`Itinerary: ${route.stopNames.join(" to ")}`}>
      <span className="cover-label">Follow the story</span>
      <ol>{route.stopNames.map((name, index) => <li key={name}><span>{String(index + 1).padStart(2, "0")}</span>{name}</li>)}</ol>
      <span className="cover-footer">A day inside {route.title}</span>
    </div>
  );
}
