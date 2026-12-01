import Keynotespage from "../pages/Keynotespage";
import { generateKeynoteServiceSchema } from "../utils/schema";

export const meta = () => {
  const title = "Global Keynote Speaker on AI & Branding | Dr. Jerome Joseph";
  const description = "Book Dr Jerome Joseph, Hall of Fame keynote speaker based in Singapore. Keynotes on AI, personal branding, leadership and sales for your next event.";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: "Motivational keynotes, Business keynote sessions, Digital keynote presentations, Marketing keynote speaker, Top keynote speaker in Singapore, Business speaker Singapore, Singapore event speaker, Professional keynote speaker Singapore, Leadership training workshops, Entrepreneur speaker sessions, Personal branding masterclass, Corporate speaking engagements, Digital strategy workshops, Branding and storytelling keynotes, Business transformation talks, Growth marketing keynote"
    },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/keynotes" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};


export default function Keynotes() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateKeynoteServiceSchema()) }}
      />
      <Keynotespage />
    </>
  )
}
