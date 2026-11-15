import Masterclasspage from "../pages/Masterclasspage";
import { buildServiceSchema } from "../utils/schema";

export const meta = () => {
  const title = "Corporate Training in AI & Branding | Dr. Jerome Joseph";
  const description = "Empower your workforce with Dr. Jerome Joseph’s corporate training in AI, branding, sales and culture transformation.";
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: "Corporate training AI, Branding workshop Singapore, Sales transformation, Culture transformation training" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://jeromejoseph.com/images/og-image.png" },
    { property: "og:url", content: "https://jeromejoseph.com/corporate-training" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://jeromejoseph.com/images/og-image.png" },
  ];
};

export default function CorporateTraining() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema({
          name: "Corporate Training and Masterclasses by Dr Jerome Joseph",
          serviceType: "Corporate Training",
          description: "Corporate training and masterclasses in AI, branding, sales and culture transformation for leaders and teams.",
          url: "https://jeromejoseph.com/corporate-training",
        })) }}
      />
      <Masterclasspage />
    </>
  );
}
