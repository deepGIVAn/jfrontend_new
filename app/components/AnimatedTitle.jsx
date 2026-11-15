import { useEffect, useState } from "react";
import clsx from "clsx";
import { headingShadowSecondStyle } from "../lib/utils";

// Static title: no scroll or entrance animation. Same markup and look as before.
const AnimatedTitle = ({ title, containerClass }) => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const cleanTitle = title.replace(/<br\s*\/?>/gi, " ");

  return (
    <div className={clsx("animated-title", containerClass)}>
      <h2 className={hydrated ? "sr-only" : "heading-class"}>
        {cleanTitle}
      </h2>

      {hydrated && (
        <div aria-hidden="true">
          {title.split("<br />").map((line, index) => (
            <div
              key={`animated_${index}`}
              style={{ ...headingShadowSecondStyle, textShadow: "0px -5px 33px rgba(255, 255, 255, 0.4)" }}
              className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-[7px] heading-class"
            >
              {line.split(" ").map((word, idx) => (
                <span
                  key={`${word}_${idx}`}
                  className="heading-class"
                  dangerouslySetInnerHTML={{ __html: word }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimatedTitle;
